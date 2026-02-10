import * as THREE from 'three';

export class AssetLoader {
  constructor() {
    this.textureLoader = new THREE.TextureLoader();
    this.loadedTextures = new Map();
  }

  /**
   * Load a texture with caching
   */
  loadTexture(url) {
    return new Promise((resolve, reject) => {
      // Check cache first
      if (this.loadedTextures.has(url)) {
        resolve(this.loadedTextures.get(url));
        return;
      }

      this.textureLoader.load(
        url,
        (texture) => {
          // Configure texture
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.generateMipmaps = true;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          
          // Cache the texture
          this.loadedTextures.set(url, texture);
          resolve(texture);
        },
        undefined,
        (error) => {
          console.error(`Error loading texture: ${url}`, error);
          reject(error);
        }
      );
    });
  }

  /**
   * Preload an array of textures
   */
  async preloadTextures(urls, onProgress) {
    const total = urls.length;
    let loaded = 0;

    const promises = urls.map(url => 
      this.loadTexture(url).then(texture => {
        loaded++;
        if (onProgress) {
          onProgress(loaded / total);
        }
        return texture;
      }).catch(error => {
        loaded++;
        if (onProgress) {
          onProgress(loaded / total);
        }
        console.warn(`Failed to preload: ${url}`, error);
        return null;
      })
    );

    return Promise.all(promises);
  }

  /**
   * Get a cached texture
   */
  getTexture(url) {
    return this.loadedTextures.get(url);
  }

  /**
   * Clear cache and dispose textures
   */
  dispose() {
    this.loadedTextures.forEach(texture => {
      texture.dispose();
    });
    this.loadedTextures.clear();
  }
}
