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

    // Create material - white wireframe grid visible
    this.material = new THREE.MeshBasicMaterial({
      color: 0xffffff,  // White grid lines
      wireframe: true,
      wireframeLinewidth: 1,
      side: THREE.FrontSide,
      opacity: 0.3,  // Visible with subtle transparency
      transparent: true
    });

    // Create mesh
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'InvertedSphere';

    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'InvertedSphere.js:35',message:'Sphere wireframe setup',data:{sphereRadius:CONFIG.sphere.radius,horizontalSegments:segments.horizontal,verticalSegments:segments.vertical,wireframeOpacity:this.material.opacity},timestamp:Date.now(),runId:'post-fix-grid-align',hypothesisId:'D'})}).catch(()=>{});
    // #endregion
  }

  getMesh() {
    return this.mesh;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
