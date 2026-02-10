// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:1',message:'Script loaded',data:{timestamp:new Date().toISOString()},timestamp:Date.now(),runId:'initial',hypothesisId:'C,E'})}).catch(()=>{});
// #endregion

import './styles/main.css';
import './styles/ui.css';
import './styles/modal.css';

// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:8',message:'Styles imported',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'D'})}).catch(()=>{});
// #endregion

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

// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:24',message:'All imports successful',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'E'})}).catch(()=>{});
// #endregion

class App {
  constructor() {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:30',message:'App constructor called',data:{canvasExists:!!document.getElementById('canvas')},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    this.canvas = document.getElementById('canvas');
    this.isInitialized = false;
    this.animationId = null;
    
    this.init();
  }

  async init() {
    try {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:40',message:'Init started',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      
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
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:95',message:'Before loadContent',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      
      // Load content
      await this.loadContent();
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:102',message:'After loadContent',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      
      // Setup interactions
      this.setupInteractions();
      
      // Hide loading screen
      await this.loadingScreen.hide();
      
      // Show instructions
      this.instructionsOverlay.show();
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:105',message:'Before animate',data:{cardCount:this.contentManager.getCards().length,sceneChildren:this.scene.getScene().children.length},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      
      // Start animation loop
      this.isInitialized = true;
      this.animate();
      
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:113',message:'App initialized',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      
      console.log('✨ Phantom Grid initialized successfully');
      
    } catch (error) {
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:110',message:'Init error',data:{error:error.message,stack:error.stack},timestamp:Date.now(),runId:'initial',hypothesisId:'C,E'})}).catch(()=>{});
      // #endregion
      
      console.error('Error initializing app:', error);
      this.loadingScreen.hide();
      this.showError('Failed to initialize. Please refresh the page.');
    }
  }

  async loadContent() {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:125',message:'loadContent started',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    // Load projects data
    const projects = await this.contentManager.loadProjects();
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:133',message:'Projects loaded',data:{projectCount:projects.length},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    if (projects.length === 0) {
      console.warn('No projects loaded');
    }
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:142',message:'Before createCards',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
    // Create cards with progress tracking
    await this.contentManager.createCards((progress) => {
      this.loadingScreen.updateProgress(progress);
      // #region agent log
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:150',message:'Card progress',data:{progress:progress},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
    });
    
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:156',message:'After createCards',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    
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
    
    // Update card billboards (always face camera)
    this.contentManager.updateCardBillboards();
    
    // Render scene
    this.scene.render();
    
    // Update performance monitor
    this.performanceMonitor.update();
    
    // #region agent log
    if (this.animationId % 60 === 0) { // Log every 60 frames
      fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:280',message:'Animate loop',data:{frame:this.animationId,cardCount:this.contentManager.getCards().length},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    }
    // #endregion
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

// #region agent log
fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:245',message:'DOM ready check',data:{readyState:document.readyState},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
// #endregion

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:250',message:'DOMContentLoaded fired',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
    // #endregion
    new App();
  });
} else {
  // #region agent log
  fetch('http://127.0.0.1:7242/ingest/c5e7c534-6863-4621-a682-ddbb754fcdb3',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'main.js:257',message:'DOM already ready',data:{},timestamp:Date.now(),runId:'initial',hypothesisId:'C'})}).catch(()=>{});
  // #endregion
  new App();
}

// Handle page unload
window.addEventListener('beforeunload', () => {
  if (window.app) {
    window.app.dispose();
  }
});
