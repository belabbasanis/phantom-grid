import { CONFIG } from '../config.js';

export class CameraControls {
  constructor(camera, domElement) {
    this.camera = camera;
    this.domElement = domElement;
    
    this.isDragging = false;
    this.previousMouse = { x: 0, y: 0 };
    this.rotation = { x: 0, y: 0 };
    this.targetRotation = { x: 0, y: 0 };
    this.velocity = { x: 0, y: 0 };
    
    this.dampingFactor = CONFIG.controls.damping;
    this.rotationSpeed = CONFIG.controls.rotationSpeed;
    this.inertia = CONFIG.controls.inertia;
    
    this.enabled = true;
    
    this.bindEvents();
  }

  bindEvents() {
    // Mouse events
    this.domElement.addEventListener('mousedown', (e) => this.onMouseDown(e));
    this.domElement.addEventListener('mousemove', (e) => this.onMouseMove(e));
    this.domElement.addEventListener('mouseup', () => this.onMouseUp());
    this.domElement.addEventListener('mouseleave', () => this.onMouseUp());

    // Touch events
    this.domElement.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: false });
    this.domElement.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: false });
    this.domElement.addEventListener('touchend', () => this.onTouchEnd());
    this.domElement.addEventListener('touchcancel', () => this.onTouchEnd());
  }

  onMouseDown(event) {
    if (!this.enabled) return;
    
    this.isDragging = true;
    this.previousMouse.x = event.clientX;
    this.previousMouse.y = event.clientY;
    this.velocity.x = 0;
    this.velocity.y = 0;
    
    document.body.classList.add('dragging');
  }

  onMouseMove(event) {
    if (!this.enabled || !this.isDragging) return;

    const deltaX = event.clientX - this.previousMouse.x;
    const deltaY = event.clientY - this.previousMouse.y;

    this.velocity.x = deltaX * this.rotationSpeed;
    this.velocity.y = deltaY * this.rotationSpeed;

    this.targetRotation.y += deltaX * this.rotationSpeed;
    this.targetRotation.x += deltaY * this.rotationSpeed;

    // Clamp vertical rotation to prevent disorientation
    this.targetRotation.x = Math.max(
      -Math.PI / 2 + 0.1,
      Math.min(Math.PI / 2 - 0.1, this.targetRotation.x)
    );

    this.previousMouse.x = event.clientX;
    this.previousMouse.y = event.clientY;
  }

  onMouseUp() {
    if (!this.enabled) return;
    
    this.isDragging = false;
    document.body.classList.remove('dragging');
  }

  onTouchStart(event) {
    if (!this.enabled || event.touches.length !== 1) return;
    
    event.preventDefault();
    
    this.isDragging = true;
    this.previousMouse.x = event.touches[0].clientX;
    this.previousMouse.y = event.touches[0].clientY;
    this.velocity.x = 0;
    this.velocity.y = 0;
  }

  onTouchMove(event) {
    if (!this.enabled || !this.isDragging || event.touches.length !== 1) return;
    
    event.preventDefault();

    const deltaX = event.touches[0].clientX - this.previousMouse.x;
    const deltaY = event.touches[0].clientY - this.previousMouse.y;

    this.velocity.x = deltaX * this.rotationSpeed;
    this.velocity.y = deltaY * this.rotationSpeed;

    this.targetRotation.y += deltaX * this.rotationSpeed;
    this.targetRotation.x += deltaY * this.rotationSpeed;

    // Clamp vertical rotation
    this.targetRotation.x = Math.max(
      -Math.PI / 2 + 0.1,
      Math.min(Math.PI / 2 - 0.1, this.targetRotation.x)
    );

    this.previousMouse.x = event.touches[0].clientX;
    this.previousMouse.y = event.touches[0].clientY;
  }

  onTouchEnd() {
    if (!this.enabled) return;
    
    this.isDragging = false;
  }

  update() {
    if (!this.enabled) return;

    // Apply inertia when not dragging
    if (!this.isDragging) {
      this.velocity.x *= this.inertia;
      this.velocity.y *= this.inertia;
      
      this.targetRotation.y += this.velocity.x;
      this.targetRotation.x += this.velocity.y;

      // Clamp vertical rotation
      this.targetRotation.x = Math.max(
        -Math.PI / 2 + 0.1,
        Math.min(Math.PI / 2 - 0.1, this.targetRotation.x)
      );
    }

    // Smooth damping interpolation
    this.rotation.x += (this.targetRotation.x - this.rotation.x) * this.dampingFactor;
    this.rotation.y += (this.targetRotation.y - this.rotation.y) * this.dampingFactor;

    // Apply to camera
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.rotation.y;
    this.camera.rotation.x = this.rotation.x;
  }

  reset(animated = true) {
    if (animated) {
      this.targetRotation.x = 0;
      this.targetRotation.y = 0;
      this.velocity.x = 0;
      this.velocity.y = 0;
    } else {
      this.rotation.x = 0;
      this.rotation.y = 0;
      this.targetRotation.x = 0;
      this.targetRotation.y = 0;
      this.velocity.x = 0;
      this.velocity.y = 0;
      this.camera.rotation.x = 0;
      this.camera.rotation.y = 0;
    }
  }

  enable() {
    this.enabled = true;
  }

  disable() {
    this.enabled = false;
    this.isDragging = false;
  }

  dispose() {
    // Remove event listeners if needed
    // For now, they'll be cleaned up when the page unloads
  }
}
