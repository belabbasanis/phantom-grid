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
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ProjectCard.js:20',message:'Creating card',data:{projectId:this.project.id,position:this.position,category:this.category},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    // Create plane geometry for the card
    const geometry = new THREE.PlaneGeometry(
      CONFIG.content.card.width,
      CONFIG.content.card.height
    );

    // Create material (will set texture later when loaded)
    this.material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      roughness: 0.3,
      metalness: 0.1,
      emissive: CONFIG.content.categories[this.category]?.color || 0x000000,
      emissiveIntensity: 0,
      side: THREE.DoubleSide
    });

    this.mesh = new THREE.Mesh(geometry, this.material);
    
    // Position the card
    this.mesh.position.set(
      this.position.x,
      this.position.y,
      this.position.z
    );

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
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'ProjectCard.js:50',message:'Texture set',data:{projectId:this.project.id,hasTexture:!!texture},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    this.material.map = texture;
    this.material.needsUpdate = true;
  }

  updateBillboard(cameraPosition) {
    const rotation = getBillboardRotation(this.position, cameraPosition);
    this.mesh.rotation.set(rotation.x, rotation.y, rotation.z);
  }

  setHovered(hovered) {
    this.isHovered = hovered;
    this.targetScale = hovered ? CONFIG.content.card.hoverScale : this.originalScale;
    
    // Update emissive intensity for glow effect
    this.material.emissiveIntensity = hovered ? CONFIG.content.card.glowIntensity : 0;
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
