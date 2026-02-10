import * as THREE from 'three';
import { CONFIG } from '../config.js';
import { getBillboardRotation } from './positioning.js';

export class ProjectCard {
  constructor(project, position, category) {
    this.project = project;
    this.position = position;
    this.category = category;
    this.isHovered = false;
    this.originalScale = 1;
    this.targetScale = 1;
    this.currentScale = 1;
    
    this.createCard();
  }

  createCard() {
    // Create plane geometry for the card
    const geometry = new THREE.PlaneGeometry(
      CONFIG.content.card.width,
      CONFIG.content.card.height
    );

    // Create material - transparent to show grid behind
    this.material = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
      alphaTest: 0.1  // Discard fully transparent pixels
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    
    // Position card on sphere surface
    this.mesh.position.set(
      this.position.x,
      this.position.y,
      this.position.z
    );

    // Orient card tangent to sphere surface - this creates perspective distortion
    // Card faces outward from center (0,0,0) toward its position
    this.mesh.lookAt(0, 0, 0);
    // Flip 180° so front faces the camera at origin
    this.mesh.rotateY(Math.PI);

    // Store reference to project data
    this.mesh.userData = {
      type: 'projectCard',
      project: this.project,
      card: this
    };

    // Add name for debugging
    this.mesh.name = `Card_${this.project.id}`;
  }

  setTexture(texture) {
    this.material.map = texture;
    this.material.emissive = 0x000000; // Remove emissive since texture has text
    this.material.needsUpdate = true;
  }

  updateBillboard(cameraPosition) {
    const rotation = getBillboardRotation(this.position, cameraPosition);
    this.mesh.rotation.set(rotation.x, rotation.y, rotation.z);
  }

  setHovered(hovered) {
    this.isHovered = hovered;
    this.targetScale = hovered ? CONFIG.content.card.hoverScale : this.originalScale;
    
    // Subtle brightness boost on hover
    this.material.emissiveIntensity = hovered ? 0.1 : 0;
  }

  update() {
    // Smooth scale transition
    const scaleDiff = this.targetScale - this.currentScale;
    this.currentScale += scaleDiff * 0.1;
    
    this.mesh.scale.set(this.currentScale, this.currentScale, 1);
  }

  getMesh() {
    return this.mesh;
  }

  getProject() {
    return this.project;
  }

  setVisible(visible) {
    this.mesh.visible = visible;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.material.dispose();
    if (this.material.map) {
      this.material.map.dispose();
    }
  }
}
