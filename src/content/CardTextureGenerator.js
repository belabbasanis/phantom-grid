import * as THREE from 'three';

/**
 * Generates card textures with image + text overlay using Canvas2D
 * Text is rendered directly onto the texture for seamless integration
 */
export class CardTextureGenerator {
  constructor(width = 512, height = 512) {
    this.width = width;
    this.height = height;
  }

  /**
   * Create a composite texture with image background and text overlay
   */
  async createCardTexture(project, category, imageUrl) {
    const canvas = document.createElement('canvas');
    canvas.width = this.width;
    canvas.height = this.height;
    const ctx = canvas.getContext('2d');

    // Flip horizontally to correct mirroring from sphere orientation
    ctx.translate(this.width, 0);
    ctx.scale(-1, 1);

    // No background or gradient - fully transparent to show grid
    // No card border - sphere wireframe provides grid lines
    
    // Draw text overlay
    this.drawTextOverlay(ctx, project, category);

    // Create Three.js texture from canvas
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;

    return texture;
  }

  drawCardBorder(ctx) {
    // Draw white border to define card boundaries (2x2 grid cells)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, this.width - 4, this.height - 4);
  }

  drawTextOverlay(ctx, project, category) {
    // Add text shadow for readability
    ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;
    
    ctx.fillStyle = 'white';
    ctx.textBaseline = 'top';

    // Client name (top)
    ctx.font = 'bold 28px Inter, sans-serif';
    ctx.letterSpacing = '0.1em';
    ctx.fillText(project.client.toUpperCase(), 40, 40);

    // Project title (center)
    ctx.font = 'bold 38px Inter, sans-serif';
    ctx.textBaseline = 'middle';
    const lines = this.wrapText(ctx, project.title, this.width - 80);
    lines.forEach((line, i) => {
      ctx.fillText(line, 40, this.height / 2 + (i - lines.length / 2 + 0.5) * 45);
    });

    // Category badges (bottom left)
    const categoryNames = this.getCategoryNames(project, category);
    let badgeX = 40;
    const badgeY = this.height - 70;

    ctx.textBaseline = 'top';
    ctx.font = 'bold 20px Inter, sans-serif';
    
    categoryNames.forEach(cat => {
      const text = cat.toUpperCase();
      const metrics = ctx.measureText(text);
      const badgeWidth = metrics.width + 20;
      
      // Badge text only (no background)
      ctx.fillStyle = 'white';
      ctx.fillText(text, badgeX + 10, badgeY + 6);
      
      badgeX += badgeWidth + 10;
    });

    // Year (bottom right)
    const year = new Date(project.date).getFullYear();
    ctx.font = '500 28px Inter, sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.textAlign = 'right';
    ctx.fillText(year.toString(), this.width - 40, this.height - 50);
  }

  getCategoryNames(project, category) {
    const categories = [];
    
    if (category) {
      categories.push(category);
    }
    
    if (project.details?.metadata?.services) {
      categories.push(...project.details.metadata.services.slice(0, 2));
    }
    
    return categories.slice(0, 3);
  }

  wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
      const word = words[i];
      const width = ctx.measureText(currentLine + ' ' + word).width;
      if (width < maxWidth) {
        currentLine += ' ' + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    lines.push(currentLine);
    
    return lines.slice(0, 3); // Max 3 lines
  }

  loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });
  }
}
