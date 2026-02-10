export class PerformanceMonitor {
  constructor() {
    this.fps = 60;
    this.frameCount = 0;
    this.lastTime = performance.now();
    this.fpsHistory = [];
    this.maxHistoryLength = 60;
    this.enabled = false;
  }

  update() {
    if (!this.enabled) return;

    this.frameCount++;
    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastTime;

    // Update FPS every second
    if (deltaTime >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / deltaTime);
      this.fpsHistory.push(this.fps);

      if (this.fpsHistory.length > this.maxHistoryLength) {
        this.fpsHistory.shift();
      }

      this.frameCount = 0;
      this.lastTime = currentTime;

      // Log to console if FPS is low
      if (this.fps < 30) {
        console.warn(`Low FPS detected: ${this.fps}`);
      }
    }
  }

  getFPS() {
    return this.fps;
  }

  getAverageFPS() {
    if (this.fpsHistory.length === 0) return 60;
    const sum = this.fpsHistory.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.fpsHistory.length);
  }

  enable() {
    this.enabled = true;
    this.lastTime = performance.now();
  }

  disable() {
    this.enabled = false;
  }

  isLowPerformance() {
    return this.getAverageFPS() < 30;
  }

  logStats() {
    console.log('Performance Stats:', {
      currentFPS: this.fps,
      averageFPS: this.getAverageFPS(),
      isLowPerformance: this.isLowPerformance()
    });
  }
}
