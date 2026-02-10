import './styles/main.css';
import './styles/ui.css';
import './styles/modal.css';

import { Scene } from './core/Scene.js';
import { InvertedSphere } from './core/InvertedSphere.js';
import { CameraControls } from './core/CameraControls.js';
import { Raycaster } from './core/Raycaster.js';
import { ContentManager } from './content/ContentManager.js';
import { LoadingScreen } from './ui/LoadingScreen.js';
import { InstructionsOverlay } from './ui/InstructionsOverlay.js';
import { NavigationMenu } from './ui/NavigationMenu.js';
import { ResetButton } from './ui/ResetButton.js';
import { ProjectModal } from './ui/ProjectModal.js';
import { PerformanceMonitor } from './utils/PerformanceMonitor.js';
import { prefersReducedMotion } from './utils/helpers.js';

class App {
  constructor() {
    this.canvas = document.getElementById('canvas');
    this.isInitialized = false;
    this.animationId = null;
    
    this.init();
  }

  async init() {
    try {
      // Initialize loading screen
      this.loadingScreen = new LoadingScreen();
      
      // Initialize scene
      this.scene = new Scene(this.canvas);
      
      // Create inverted sphere
      this.sphere = new InvertedSphere();
      this.scene.add(this.sphere.getMesh());
      
      // Initialize camera controls
      this.cameraControls = new CameraControls(
        this.scene.getCamera(),
        this.canvas
      );
      
      // Initialize raycaster for click detection
      this.raycaster = new Raycaster(
        this.scene.getCamera(),
        this.canvas
      );
      
      // Initialize content manager
      this.contentManager = new ContentManager(
        this.scene.getScene(),
        this.scene.getCamera()
      );
      
      // Initialize UI components
      this.instructionsOverlay = new InstructionsOverlay();
      this.navigationMenu = new NavigationMenu((category) => {
        this.contentManager.filterByCategory(category);
      });
      this.resetButton = new ResetButton(() => {
        this.cameraControls.reset();
      });
      this.projectModal = new ProjectModal(this.contentManager);
      
      // Initialize performance monitor (for development)
      this.performanceMonitor = new PerformanceMonitor();
      if (import.meta.env.DEV) {
        this.performanceMonitor.enable();
      }
      
      // Load content
      await this.loadContent();
      
      // Setup interactions
      this.setupInteractions();
      
      // Hide loading screen
      await this.loadingScreen.hide();
      
      // Show instructions
      this.instructionsOverlay.show();
      
      // Start animation loop
      this.isInitialized = true;
      this.animate();
      
      console.log('✨ Phantom Grid initialized successfully');
      
    } catch (error) {
      console.error('Error initializing app:', error);
      this.loadingScreen.hide();
      this.showError('Failed to initialize. Please refresh the page.');
    }
  }

  async loadContent() {
    // Load projects data
    const projects = await this.contentManager.loadProjects();
    
    if (projects.length === 0) {
      console.warn('No projects loaded');
    }
    
    // Create cards with progress tracking
    await this.contentManager.createCards((progress) => {
      this.loadingScreen.updateProgress(progress);
    });
    
    // Set raycaster intersectables
    const cards = this.contentManager.getCards();
    this.raycaster.setIntersectables(cards.map(card => card.getMesh()));
  }

  setupInteractions() {
    // Handle card clicks
    this.raycaster.onObjectClick((object) => {
      const userData = object.userData;
      if (userData && userData.type === 'projectCard') {
        this.projectModal.open(userData.project);
      }
    });
    
    // Handle card hover
    this.raycaster.onObjectHover((hoveredObject, previousObject) => {
      // Clear previous hover
      if (previousObject && previousObject.userData.card) {
        previousObject.userData.card.setHovered(false);
      }
      
      // Set new hover
      if (hoveredObject && hoveredObject.userData.card) {
        hoveredObject.userData.card.setHovered(true);
      }
    });

    // Keyboard navigation for accessibility
    document.addEventListener('keydown', (e) => {
      // Don't handle if modal is open or typing in input
      if (this.projectModal.isOpen || 
          document.activeElement.tagName === 'INPUT' || 
          document.activeElement.tagName === 'TEXTAREA') {
        return;
      }

      const rotationAmount = 0.1;
      
      switch(e.key) {
        case 'ArrowLeft':
          this.cameraControls.targetRotation.y -= rotationAmount;
          break;
        case 'ArrowRight':
          this.cameraControls.targetRotation.y += rotationAmount;
          break;
        case 'ArrowUp':
          this.cameraControls.targetRotation.x -= rotationAmount;
          this.cameraControls.targetRotation.x = Math.max(
            -Math.PI / 2 + 0.1,
            this.cameraControls.targetRotation.x
          );
          break;
        case 'ArrowDown':
          this.cameraControls.targetRotation.x += rotationAmount;
          this.cameraControls.targetRotation.x = Math.min(
            Math.PI / 2 - 0.1,
            this.cameraControls.targetRotation.x
          );
          break;
      }
    });
  }

  animate() {
    if (!this.isInitialized) return;
    
    this.animationId = requestAnimationFrame(() => this.animate());
    
    // Update camera controls
    this.cameraControls.update();
    
    // Update card billboards (DISABLED for flat grid - perspective comes from camera)
    // this.contentManager.updateCardBillboards();
    
    // Render scene
    this.scene.render();
    
    // Update performance monitor
    this.performanceMonitor.update();
  }

  showError(message) {
    // Simple error display
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(255, 0, 0, 0.9);
      color: white;
      padding: 2rem;
      border-radius: 8px;
      text-align: center;
      z-index: 10000;
    `;
    errorDiv.textContent = message;
    document.body.appendChild(errorDiv);
  }

  dispose() {
    // Cleanup
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
    
    this.contentManager.dispose();
    this.sphere.dispose();
    this.cameraControls.dispose();
    this.raycaster.dispose();
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new App();
  });
} else {
  new App();
}

// Handle page unload
window.addEventListener('beforeunload', () => {
  if (window.app) {
    window.app.dispose();
  }
});
