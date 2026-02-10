import { CONFIG } from '../config.js';

export class LoadingScreen {
  constructor() {
    this.element = document.getElementById('loading-screen');
    this.progressBar = document.getElementById('loading-progress');
    this.startTime = Date.now();
    this.isComplete = false;
  }

  updateProgress(progress) {
    // Progress is 0 to 1
    const percentage = Math.min(progress * 100, 100);
    this.progressBar.style.width = `${percentage}%`;
  }

  async hide() {
    if (this.isComplete) return;
    
    // Ensure minimum loading time for smooth UX
    const elapsed = Date.now() - this.startTime;
    const minTime = CONFIG.ui.loadingMinTime;
    
    if (elapsed < minTime) {
      await new Promise(resolve => setTimeout(resolve, minTime - elapsed));
    }

    // Fade out
    this.element.classList.add('fade-out');
    
    // Remove from DOM after transition
    setTimeout(() => {
      this.element.style.display = 'none';
      this.isComplete = true;
    }, 500);
  }

  show() {
    this.element.style.display = 'flex';
    this.element.classList.remove('fade-out');
    this.isComplete = false;
    this.startTime = Date.now();
  }
}
