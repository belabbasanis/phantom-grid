import * as THREE from 'three';
import { CONFIG, isMobile } from '../config.js';

export class InvertedSphere {
  constructor() {
    this.createSphere();
  }

  createSphere() {
    // Choose segments based on device
    const segments = isMobile() ? CONFIG.sphere.segmentsMobile : CONFIG.sphere.segments;

    // Create sphere geometry
    this.geometry = new THREE.SphereGeometry(
      CONFIG.sphere.radius,
      segments.horizontal,
      segments.vertical
    );

    // Invert normals by flipping geometry inside-out
    this.geometry.scale(-1, 1, 1);

    // Create material with bright wireframe grid for visibility (like a basketball)
    this.material = new THREE.MeshBasicMaterial({
      color: 0x00ff00,  // Bright green grid lines
      wireframe: true,
      wireframeLinewidth: 2,
      side: THREE.FrontSide,
      opacity: 0.5,
      transparent: true
    });

    // Create mesh
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'InvertedSphere';
  }

  getMesh() {
    return this.mesh;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
