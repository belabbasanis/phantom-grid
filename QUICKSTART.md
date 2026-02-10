# Quick Start Guide

## 🎉 Your immersive sphere portfolio is ready!

The development server is running at: **http://localhost:3000/**

## What's Been Built

### ✅ Core Features
- **Inverted Sphere Environment**: Users are placed inside a 3D sphere
- **Smooth Camera Controls**: Mouse drag and touch controls with inertia
- **Project Cards**: 10 placeholder projects positioned in category clusters
- **Interactive Modals**: Click any card to view detailed project information
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Full Accessibility**: Keyboard navigation and screen reader support

### ✅ UI Components
- **Loading Screen**: Animated progress bar
- **Instructions Overlay**: First-time user guidance
- **Navigation Menu**: Slide-out drawer with category filters
- **Reset Button**: Return camera to initial position
- **Project Modals**: Full case study display with navigation

### ✅ Technical Implementation
- Three.js scene with inverted sphere geometry
- Fibonacci sphere positioning algorithm
- Billboard effect (cards always face camera)
- Category-based clustering
- GSAP animations
- Performance monitoring
- Asset caching and optimization

## How to Use

### 1. Viewing the App
Open your browser and navigate to: http://localhost:3000/

### 2. Interacting with the Sphere
- **Mouse**: Click and drag to rotate the camera view
- **Touch**: Drag with one finger on mobile devices
- **Keyboard**: Use arrow keys to rotate (accessibility feature)
- **Click Cards**: Click any project card to view details
- **Navigate Menu**: Click hamburger icon (top-right) to open menu
- **Filter Projects**: Use category filters in the menu
- **Reset View**: Click reset button (bottom-right) to return to start

### 3. Adding Your Own Content

#### Step 1: Prepare Your Images
Create images for each project:
- **Thumbnail**: 280x360px (portrait)
- **Hero**: 1200x600px (landscape)
- **Gallery**: 800x600px or larger

Convert to WebP format for best performance:
```bash
# Using imagemagick or online tools
convert image.jpg -quality 85 image.webp
```

#### Step 2: Add Images to Project Folders
Place your images in: `public/assets/projects/project-XXX/`

Example structure:
```
public/assets/projects/
├── project-001/
│   ├── thumb.webp
│   ├── hero.webp
│   ├── gallery-1.webp
│   └── gallery-2.webp
```

#### Step 3: Update Projects JSON
Edit `public/data/projects.json` to replace placeholder URLs with your local image paths:

```json
{
  "thumbnail": {
    "url": "/assets/projects/project-001/thumb.webp",
    "alt": "Your project description"
  },
  "details": {
    "hero": "/assets/projects/project-001/hero.webp",
    // ... rest of details
  }
}
```

#### Step 4: Customize Content
Update the project details in `projects.json`:
- Title and client name
- Category (web, branding, motion, 3d)
- Description, challenge, solution
- Results and outcomes
- Gallery images
- Metadata (services, technologies, team)
- External links

### 4. Customizing the Experience

#### Modify Configuration
Edit `src/config.js` to customize:

```javascript
export const CONFIG = {
  sphere: {
    radius: 500,  // Change sphere size
    // ...
  },
  content: {
    card: {
      width: 2.8,  // Card dimensions
      height: 3.6,
      hoverScale: 1.05,  // Hover effect
    }
  },
  // ... more options
};
```

#### Customize Styling
Edit CSS files in `src/styles/`:
- `main.css`: Base styles and variables
- `ui.css`: UI component styles
- `modal.css`: Modal and detail view styles

Change colors in `:root`:
```css
:root {
  --color-accent: #0066ff;  /* Change to your brand color */
  --color-primary: #000000;
  /* ... more variables */
}
```

#### Modify Category Colors
Update category colors in `src/config.js`:
```javascript
categories: {
  web: { color: 0x0066ff, /* ... */ },
  branding: { color: 0xff6b00, /* ... */ },
  // Add your custom categories
}
```

## Building for Production

When you're ready to deploy:

```bash
# Build optimized production files
npm run build

# Test production build locally
npm run preview
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, AWS S3, etc.).

## Performance Tips

1. **Optimize Images**: 
   - Use WebP format
   - Compress to 80-85% quality
   - Keep thumbnails under 100KB
   - Keep hero images under 200KB

2. **Limit Projects**: 
   - 15-25 projects for optimal performance
   - Too many cards can impact frame rate

3. **Test on Real Devices**:
   - Mobile performance varies
   - Use Chrome DevTools device emulation
   - Test on actual phones/tablets

## Troubleshooting

### Projects Not Loading
- Check browser console for errors (F12)
- Verify `projects.json` is valid JSON
- Ensure image paths are correct

### Performance Issues
- Reduce number of projects
- Use smaller/compressed images
- Check performance monitor in console (dev mode)

### Three.js Errors
- Clear browser cache
- Ensure browser supports WebGL
- Update to latest browser version

## Next Steps

1. **Replace Placeholder Images**: Add your real project images
2. **Customize Branding**: Update colors, fonts, and text
3. **Add Content**: Update project descriptions and details
4. **Test Thoroughly**: Test on different devices and browsers
5. **Deploy**: Build and deploy to your hosting service

## Support & Resources

- **Three.js Docs**: https://threejs.org/docs/
- **Vite Docs**: https://vitejs.dev/
- **GSAP Docs**: https://greensock.com/docs/

## Project Structure Reference

```
phantom-grid/
├── public/
│   ├── data/projects.json          ← Edit project content here
│   ├── assets/projects/            ← Add your images here
│   └── index.html
├── src/
│   ├── config.js                   ← Customize settings here
│   ├── styles/                     ← Customize CSS here
│   ├── core/                       ← Three.js components
│   ├── content/                    ← Content management
│   ├── ui/                         ← UI components
│   └── main.js                     ← Application entry point
├── package.json
└── README.md                       ← Full documentation
```

---

**Enjoy building your immersive portfolio! 🚀**
