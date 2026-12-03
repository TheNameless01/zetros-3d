import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type FrameTickCallback = (dt: number, elapsed: number) => boolean;

export interface RenderDiagnostics {
  fps: number;
  frameTimeMs: number;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  isSoftwareGl: boolean;
}

function detectSoftwareGl(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugExt) {
      const name = String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || '');
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(name);
    }
  } catch {
    // Ignore context query errors
  }
  return false;
}

export class SceneManager {
  public readonly scene: THREE.Scene;
  public readonly renderer: THREE.WebGLRenderer;
  public readonly isSoftwareGl: boolean;
  public readonly container: HTMLElement;

  private readonly pmremGenerator: THREE.PMREMGenerator;
  private readonly envTarget: THREE.WebGLRenderTarget;
  private readonly tickCallbacks = new Set<FrameTickCallback>();
  private readonly disposableResources: Array<{ dispose: () => void }> = [];

  private activeCamera: THREE.PerspectiveCamera | null = null;
  private rafId: number | null = null;
  private needsRender = false;
  private disposed = false;
  private lastTime = 0;
  private elapsed = 0;
  private contextLost = false;
  private resizeObserver: ResizeObserver | null = null;

  // Performance telemetry
  private frameCounter = 0;
  private fpsAccum = 0;
  private lastFps = 60;
  private lastFrameMs = 16.6;

  constructor(container: HTMLElement) {
    this.container = container;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#F4F3EF');
    this.scene.fog = new THREE.Fog('#F4F3EF', 26, 62);

    const tempRenderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.isSoftwareGl = detectSoftwareGl(tempRenderer);
    tempRenderer.dispose();

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.localClippingEnabled = true;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';

    container.appendChild(this.renderer.domElement);

    // Offline procedural studio environment for metallic, painted, and glass PBR materials
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envTarget = this.pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.68;

    this.setupLighting();
    this.setupTechnicalFloor();
    this.bindEvents();
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0xffffff, 0xc8ccd4, 0.92);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.35);
    keyLight.position.set(10.5, 14.5, 9.5);
    keyLight.castShadow = !this.isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 38;
      keyLight.shadow.camera.left = -8.0;
      keyLight.shadow.camera.right = 8.0;
      keyLight.shadow.camera.top = 8.0;
      keyLight.shadow.camera.bottom = -8.0;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.025;
    }
    this.scene.add(keyLight);

    // Cool fill/rim light to carve metallic undercarriage & frame contours on light canvas
    const rimLight = new THREE.DirectionalLight(0xc8daf0, 0.95);
    rimLight.position.set(-10.5, 6.0, -10.0);
    this.scene.add(rimLight);

    // Underside bounce fill for clear reading of S-cams, diffs, and propshafts
    const underFill = new THREE.DirectionalLight(0xeef2f7, 0.55);
    underFill.position.set(1.5, -4.5, 1.0);
    this.scene.add(underFill);
  }

  private setupTechnicalFloor(): void {
    // Subtle studio shadow receiver matching #F4F3EF
    const shadowGeo = new THREE.CircleGeometry(28, 64);
    shadowGeo.rotateX(-Math.PI / 2);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.position.y = -0.002;
    shadowPlane.receiveShadow = !this.isSoftwareGl;
    shadowPlane.name = 'studio-shadow-floor';
    this.scene.add(shadowPlane);
    this.disposableResources.push(shadowGeo, shadowMat);

    // Fine metric engineering gridlines (1 m major / 0.5 m feel)
    const grid = new THREE.GridHelper(32, 32, 0xb8bcc4, 0xdcdddf);
    grid.position.y = 0.001;
    const gridMat = grid.material as THREE.Material | THREE.Material[];
    const tuneGridMat = (m: THREE.Material) => {
      m.transparent = true;
      m.opacity = 0.65;
    };
    if (Array.isArray(gridMat)) {
      gridMat.forEach(tuneGridMat);
    } else {
      tuneGridMat(gridMat);
    }
    grid.name = 'technical-grid';
    this.scene.add(grid);
    this.disposableResources.push(grid.geometry);
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => this.disposableResources.push(m));
    } else {
      this.disposableResources.push(gridMat);
    }
  }

  private bindEvents(): void {
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLost, false);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestored, false);
  }

  private onContextLost = (e: Event): void => {
    e.preventDefault();
    this.contextLost = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  };

  private onContextRestored = (): void => {
    this.contextLost = false;
    this.requestRender();
  };

  public handleResize(): void {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    if (this.activeCamera) {
      this.activeCamera.aspect = width / height;
      this.activeCamera.updateProjectionMatrix();
    }
    this.renderer.setSize(width, height);
    this.requestRender();
  }

  public setCamera(camera: THREE.PerspectiveCamera): void {
    this.activeCamera = camera;
    this.handleResize();
  }

  public precompileShaders(): void {
    if (!this.activeCamera || this.isSoftwareGl || this.contextLost) return;
    this.renderer.compile(this.scene, this.activeCamera);
  }

  public addTickCallback(cb: FrameTickCallback): () => void {
    this.tickCallbacks.add(cb);
    return () => {
      this.tickCallbacks.delete(cb);
    };
  }

  public requestRender(): void {
    if (this.disposed || this.contextLost) return;
    this.needsRender = true;
    if (this.rafId === null) {
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }
  }

  private tick = (now: number): void => {
    this.rafId = null;
    if (this.disposed || this.contextLost || !this.activeCamera) return;

    const rawDt = Math.max((now - this.lastTime) / 1000, 0.001);
    const dt = Math.min(rawDt, 0.05);
    this.lastTime = now;
    this.elapsed += dt;

    this.frameCounter += 1;
    this.fpsAccum += rawDt;
    if (this.fpsAccum >= 0.45) {
      this.lastFps = Math.round(this.frameCounter / this.fpsAccum);
      this.lastFrameMs = Number(((this.fpsAccum / this.frameCounter) * 1000).toFixed(1));
      this.frameCounter = 0;
      this.fpsAccum = 0;
    }

    let keepAnimating = false;
    for (const cb of this.tickCallbacks) {
      if (cb(dt, this.elapsed)) {
        keepAnimating = true;
      }
    }

    if (this.needsRender || keepAnimating) {
      this.needsRender = false;
      this.renderer.render(this.scene, this.activeCamera);
    }

    if (keepAnimating || this.needsRender) {
      this.rafId = requestAnimationFrame(this.tick);
    }
  };

  public getDiagnostics(): RenderDiagnostics {
    const info = this.renderer.info;
    return {
      fps: this.lastFps,
      frameTimeMs: this.lastFrameMs,
      drawCalls: info.render.calls,
      triangles: info.render.triangles,
      geometries: info.memory.geometries,
      textures: info.memory.textures,
      isSoftwareGl: this.isSoftwareGl,
    };
  }

  public dispose(): void {
    this.disposed = true;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObserver?.disconnect();
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLost);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.onContextRestored);

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
        obj.geometry?.dispose();
        const mat = obj.material;
        if (Array.isArray(mat)) {
          mat.forEach((m) => m.dispose());
        } else {
          mat?.dispose();
        }
      }
    });

    for (const res of this.disposableResources) {
      res.dispose();
    }
    this.envTarget.dispose();
    this.pmremGenerator.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
