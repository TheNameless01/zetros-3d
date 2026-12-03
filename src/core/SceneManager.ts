import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type FrameTickCallback = (dt: number, elapsed: number) => boolean;

function detectSoftwareGl(renderer: THREE.WebGLRenderer): boolean {
  try {
    const gl = renderer.getContext();
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    if (debugExt) {
      const name = String(gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL) || '');
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(name);
    }
  } catch {
    // Ignore context query errors and default to hardware assumptions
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

  constructor(container: HTMLElement) {
    this.container = container;
    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0c1015');
    this.scene.fog = new THREE.Fog('#0c1015', 22, 54);

    // Probe renderer capabilities safely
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
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';

    container.appendChild(this.renderer.domElement);

    // Offline procedural studio environment for metallic & glass PBR materials
    this.pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    const roomEnv = new RoomEnvironment();
    this.envTarget = this.pmremGenerator.fromScene(roomEnv, 0.04);
    roomEnv.dispose();
    this.scene.environment = this.envTarget.texture;
    this.scene.environmentIntensity = 0.65;

    this.setupLighting();
    this.setupWorkshopFloor();
    this.bindEvents();
  }

  private setupLighting(): void {
    const hemi = new THREE.HemisphereLight(0xb2c8e8, 0x161c24, 0.85);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 2.5);
    keyLight.position.set(9.5, 13.5, 9.0);
    keyLight.castShadow = !this.isSoftwareGl;
    if (keyLight.castShadow) {
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 36;
      keyLight.shadow.camera.left = -7.5;
      keyLight.shadow.camera.right = 7.5;
      keyLight.shadow.camera.top = 7.5;
      keyLight.shadow.camera.bottom = -7.5;
      keyLight.shadow.bias = -0.0004;
      keyLight.shadow.normalBias = 0.025;
    }
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x76a2dc, 1.15);
    rimLight.position.set(-10.0, 6.5, -10.5);
    this.scene.add(rimLight);

    // Subtle underside fill light so propshafts, diffs, and S-cams remain readable in Underside view
    const underFill = new THREE.DirectionalLight(0x9fb2c8, 0.42);
    underFill.position.set(1.5, -4.0, 1.0);
    this.scene.add(underFill);
  }

  private setupWorkshopFloor(): void {
    const floorGeo = new THREE.CircleGeometry(32, 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x11161e,
      roughness: 0.92,
      metalness: 0.08,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.y = -0.003;
    floor.receiveShadow = !this.isSoftwareGl;
    floor.name = 'workshop-floor';
    this.scene.add(floor);
    this.disposableResources.push(floorGeo, floorMat);

    const grid = new THREE.GridHelper(32, 32, 0x2f3c4e, 0x1a222d);
    grid.position.y = 0.001;
    const gridMat = grid.material as THREE.Material | THREE.Material[];
    if (Array.isArray(gridMat)) {
      gridMat.forEach((m) => {
        m.transparent = true;
        m.opacity = 0.65;
      });
    } else {
      gridMat.transparent = true;
      gridMat.opacity = 0.65;
    }
    grid.name = 'workshop-grid';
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

    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.elapsed += dt;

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
