import { CONFIG } from '../config.js';
import { ProjectCard } from './ProjectCard.js';
import { positionProjects } from './positioning.js';
import { AssetLoader } from '../utils/AssetLoader.js';
import { CardTextureGenerator } from './CardTextureGenerator.js';

export class ContentManager {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.cards = [];
    this.projects = [];
    this.assetLoader = new AssetLoader();
    // Canvas dimensions match card aspect ratio (2:1 for 2x2 grid cells)
    this.textureGenerator = new CardTextureGenerator(1024, 550); // Match 1.86:1 aspect ratio (160:86)
    this.currentFilter = 'all';
  }

  async loadProjects() {
    try {
      const response = await fetch(CONFIG.paths.dataFile);
      
      if (!response.ok) {
        throw new Error(`Failed to load projects: ${response.statusText}`);
      }
      
      const data = await response.json();
      this.projects = data.projects || [];
      
      return this.projects;
    } catch (error) {
      console.error('Error loading projects:', error);
      // Return empty array to allow app to continue
      return [];
    }
  }

  async createCards(onProgress) {
    // Position all projects
    const positioned = positionProjects(this.projects);
    
    // Create cards and load textures
    const totalAssets = positioned.length;
    let loadedAssets = 0;

    for (const { project, position, category } of positioned) {
      // Create card
      const card = new ProjectCard(project, position, category);
      this.cards.push(card);
      
      // Cards are now visible in front-facing grid
      card.getMesh().visible = true;
      
      this.scene.add(card.getMesh());

      // Create composite texture with image + text overlay
      const thumbnailPath = project.thumbnail?.url || `${CONFIG.paths.assetBase}${project.id}/${CONFIG.paths.thumbnailPath}`;
      
      try {
        // Generate card texture with integrated text overlay
        const texture = await this.textureGenerator.createCardTexture(
          project,
          category,
          thumbnailPath
        );
        card.setTexture(texture);
      } catch (error) {
        console.warn(`Failed to create texture for ${project.id}:`, error);
        // Try creating texture without image (text only)
        try {
          const fallbackTexture = await this.textureGenerator.createCardTexture(
            project,
            category,
            null
          );
          card.setTexture(fallbackTexture);
        } catch (fallbackError) {
          console.error(`Failed to create fallback texture for ${project.id}:`, fallbackError);
        }
      }

      // Update progress
      loadedAssets++;
      if (onProgress) {
        onProgress(loadedAssets / totalAssets);
      }
    }

    return this.cards;
  }

  updateCardBillboards() {
    const cameraPosition = this.camera.position;
    this.cards.forEach(card => {
      card.updateBillboard(cameraPosition);
      card.update();
    });
  }

  getCards() {
    return this.cards;
  }

  getProjects() {
    return this.projects;
  }

  getProjectById(id) {
    return this.projects.find(p => p.id === id);
  }

  filterByCategory(category) {
    this.currentFilter = category;
    
    this.cards.forEach(card => {
      if (category === 'all') {
        card.setVisible(true);
      } else {
        card.setVisible(card.category === category);
      }
    });
  }

  getCurrentFilter() {
    return this.currentFilter;
  }

  dispose() {
    this.cards.forEach(card => {
      this.scene.remove(card.getMesh());
      card.dispose();
    });
    this.cards = [];
    this.assetLoader.dispose();
  }
}
