export class ResetButton {
  constructor(onReset) {
    this.button = document.getElementById('reset-button');
    this.onReset = onReset;
    
    this.bindEvents();
  }

  bindEvents() {
    this.button.addEventListener('click', () => {
      if (this.onReset) {
        this.onReset();
      }
    });
  }

  show() {
    this.button.style.display = 'flex';
  }

  hide() {
    this.button.style.display = 'none';
  }
}
