import { CONFIG } from '../config.js';
import { getFromStorage, saveToStorage } from '../utils/helpers.js';

export class InstructionsOverlay {
  constructor() {
    this.element = document.getElementById('instructions-overlay');
    this.dismissButton = document.getElementById('instructions-dismiss');
    this.autoHideTimeout = null;
    this.hasBeenShown = getFromStorage('instructions_dismissed', false);
    
    this.bindEvents();
  }

  bindEvents() {
    this.dismissButton.addEventListener('click', () => this.hide());
    
    // Also dismiss on first interaction
    document.addEventListener('mousedown', () => this.hide(), { once: true });
    document.addEventListener('touchstart', () => this.hide(), { once: true });
  }

  show() {
    if (this.hasBeenShown || !CONFIG.ui.showInstructions) return;
    
    this.element.classList.remove('hidden');
    
    // Auto-hide after delay
    this.autoHideTimeout = setTimeout(() => {
      this.hide();
    }, CONFIG.ui.instructionDismissDelay);
  }

  hide() {
    if (this.autoHideTimeout) {
      clearTimeout(this.autoHideTimeout);
    }
    
    this.element.classList.add('hidden');
    this.hasBeenShown = true;
    saveToStorage('instructions_dismissed', true);
  }

  reset() {
    this.hasBeenShown = false;
    saveToStorage('instructions_dismissed', false);
  }
}
