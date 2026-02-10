import * as THREE from 'three';

export class Raycaster {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();
    this.intersectables = [];
    this.currentHovered = null;
    
    this.onClickCallback = null;
    this.onHoverCallback = null;
    
    this.bindEvents();
  }

  bindEvents() {
    this.domElement.addEventListener('click', (e) => this.onClick(e));
    this.domElement.addEventListener('mousemove', (e) => this.onMouseMove(e));
  }

  setIntersectables(objects) {
    this.intersectables = objects;
  }

  updateMouse(event) {
    // Calculate mouse position in normalized device coordinates (-1 to +1)
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }

  getIntersects() {
    this.raycaster.setFromCamera(this.mouse, this.camera);
    return this.raycaster.intersectObjects(this.intersectables, false);
  }

  onClick(event) {
    // Don't trigger if we were dragging
    if (document.body.classList.contains('dragging')) return;
    
    this.updateMouse(event);
    const intersects = this.getIntersects();

    if (intersects.length > 0) {
      const object = intersects[0].object;
      if (this.onClickCallback) {
        this.onClickCallback(object, intersects[0]);
      }
    }
  }

  onMouseMove(event) {
    this.updateMouse(event);
    const intersects = this.getIntersects();

    if (intersects.length > 0) {
      const object = intersects[0].object;
      
      // Update cursor
      this.domElement.style.cursor = 'pointer';
      
      // Trigger hover callback if object changed
      if (this.currentHovered !== object) {
        if (this.onHoverCallback) {
          this.onHoverCallback(object, this.currentHovered);
        }
        this.currentHovered = object;
      }
    } else {
      // Reset cursor
      this.domElement.style.cursor = 'grab';
      
      // Clear hover
      if (this.currentHovered) {
        if (this.onHoverCallback) {
          this.onHoverCallback(null, this.currentHovered);
        }
        this.currentHovered = null;
      }
    }
  }

  onObjectClick(callback) {
    this.onClickCallback = callback;
  }

  onObjectHover(callback) {
    this.onHoverCallback = callback;
  }

  dispose() {
    this.intersectables = [];
    this.currentHovered = null;
  }
}
