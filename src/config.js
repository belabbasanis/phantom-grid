export const CONFIG = {
  sphere: {
    radius: 500,
    segments: { 
      horizontal: 32,  // Reduced for clearer grid cells (like basketball)
      vertical: 32     // Square grid for uniform cells
    },
    segmentsMobile: {
      horizontal: 20,
      vertical: 20
    },
    material: {
      color: 0x0a0a0f,
      emissive: 0x000000,
      roughness: 0.9,
      metalness: 0.1
    }
  },
  
  camera: {
    fov: 75,  // Standard FOV for natural perspective distortion
    near: 0.1,
    far: 1000,
    position: { x: 0, y: 0, z: 0 }
  },
  
  controls: {
    rotationSpeed: 0.005,
    damping: 0.05,
    autoRotate: false,
    autoRotateSpeed: 0.001,
    autoRotateDelay: 5000,
    minPolarAngle: 0.1,
    maxPolarAngle: Math.PI - 0.1,
    enableZoom: false,
    inertia: 0.95
  },
  
  performance: {
    targetFPS: 60,
    pixelRatio: Math.min(window.devicePixelRatio, 2),
    shadowsEnabled: false,
    antialiasing: true
  },
  
  content: {
    itemCount: 10,
    layoutStrategy: 'clustered',
    interactionMode: 'modal',
    categories: {
      web: { 
        color: 0x0066ff, 
        position: { phi: Math.PI / 2, theta: 0 },
        label: 'Web Design'
      },
      branding: { 
        color: 0xff6b00, 
        position: { phi: Math.PI / 2, theta: 2.1 },
        label: 'Branding'
      },
      motion: { 
        color: 0x00ff88, 
        position: { phi: Math.PI / 2, theta: 4.2 },
        label: 'Motion Design'
      },
      '3d': { 
        color: 0xff00ff, 
        position: { phi: Math.PI / 2, theta: 1.0 },
        label: '3D & Interactive'
      }
    },
    card: {
      width: 160,   // 90% of 2×2 grid cell width (leaves visible gaps for grid lines)
      height: 86,   // 90% of 2×2 grid cell height (96.21 * 0.9 ≈ 86)
      hoverScale: 1.05,
      glowIntensity: 0.3,
      distanceFromSurface: 10
    },
    zoneSpread: 0.6
  },
  
  ui: {
    showInstructions: true,
    instructionDismissDelay: 5000,
    showCategoryLabels: true,
    showResetButton: true,
    loadingMinTime: 1000
  },
  
  paths: {
    dataFile: '/data/projects.json',
    assetBase: '/assets/projects/',
    thumbnailPath: 'thumb.webp',
    fallbackImage: '/assets/fallback.png'
  },
  
  colors: {
    primary: 0x000000,
    secondary: 0xffffff,
    accent: 0x0066ff,
    cardBackground: 0x1a1a1a
  }
};

export const isMobile = () => {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) 
    || window.innerWidth < 768;
};

export const isLowPerformance = () => {
  return isMobile() || navigator.hardwareConcurrency < 4;
};
