import * as THREE from 'three';

export interface PickResult {
  componentId: string;
  markerId?: string;
  object: THREE.Object3D;
}

export class InteractionManager {
  private readonly raycaster = new THREE.Raycaster();
  private readonly pointer = new THREE.Vector2();
  private readonly camera: THREE.PerspectiveCamera;
  private readonly domElement: HTMLElement;
  private readonly pickRoots: () => THREE.Object3D[];

  private pointerDownPos = { x: 0, y: 0 };
  private lastHoverCheck = 0;
  private currentHoverKey: string | null = null;

  public onSelect?: (result: PickResult | null) => void;
  public onHover?: (result: PickResult | null) => void;

  constructor(
    camera: THREE.PerspectiveCamera,
    domElement: HTMLElement,
    pickRoots: () => THREE.Object3D[]
  ) {
    this.camera = camera;
    this.domElement = domElement;
    this.pickRoots = pickRoots;

    this.domElement.addEventListener('pointerdown', this.handlePointerDown);
    this.domElement.addEventListener('pointerup', this.handlePointerUp);
    this.domElement.addEventListener('pointermove', this.handlePointerMove);
    this.domElement.addEventListener('pointerleave', this.handlePointerLeave);
  }

  private updateNdc(clientX: number, clientY: number): void {
    const rect = this.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  private resolveComponentOwner(obj: THREE.Object3D | null): PickResult | null {
    let cur: THREE.Object3D | null = obj;
    let markerId: string | undefined;
    while (cur) {
      if (!cur.visible) return null;
      if (!markerId && typeof cur.userData?.markerId === 'string') {
        markerId = cur.userData.markerId;
      }
      const cid = cur.userData?.componentId as string | undefined;
      if (cid) {
        return { componentId: cid, markerId, object: cur };
      }
      cur = cur.parent;
    }
    return null;
  }

  private isHierarchyVisible(obj: THREE.Object3D): boolean {
    let cur: THREE.Object3D | null = obj;
    while (cur) {
      if (!cur.visible) return false;
      cur = cur.parent;
    }
    return true;
  }

  private raycastPick(clientX: number, clientY: number): PickResult | null {
    this.updateNdc(clientX, clientY);
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.pickRoots(), true);
    for (const hit of hits) {
      if (!this.isHierarchyVisible(hit.object)) continue;
      const owner = this.resolveComponentOwner(hit.object);
      if (owner) return owner;
    }
    return null;
  }

  private handlePointerDown = (e: PointerEvent): void => {
    this.pointerDownPos = { x: e.clientX, y: e.clientY };
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (e.button !== 0) return;
    const dx = e.clientX - this.pointerDownPos.x;
    const dy = e.clientY - this.pointerDownPos.y;
    if (dx * dx + dy * dy > 25) return;

    const hit = this.raycastPick(e.clientX, e.clientY);
    this.onSelect?.(hit);
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const now = performance.now();
    if (now - this.lastHoverCheck < 45) return;
    this.lastHoverCheck = now;

    const hit = this.raycastPick(e.clientX, e.clientY);
    const nextKey = hit ? `${hit.componentId}:${hit.markerId ?? ''}` : null;
    if (nextKey !== this.currentHoverKey) {
      this.currentHoverKey = nextKey;
      this.domElement.style.cursor = nextKey ? 'pointer' : 'grab';
      this.onHover?.(hit);
    }
  };

  private handlePointerLeave = (): void => {
    if (this.currentHoverKey !== null) {
      this.currentHoverKey = null;
      this.domElement.style.cursor = 'grab';
      this.onHover?.(null);
    }
  };

  public dispose(): void {
    this.domElement.removeEventListener('pointerdown', this.handlePointerDown);
    this.domElement.removeEventListener('pointerup', this.handlePointerUp);
    this.domElement.removeEventListener('pointermove', this.handlePointerMove);
    this.domElement.removeEventListener('pointerleave', this.handlePointerLeave);
  }
}
