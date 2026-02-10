# Phantom Grid - Immersive 3D Portfolio

An immersive 3D portfolio website featuring an inside-out sphere interface where users explore projects by rotating their view inside a globe-like environment using mouse/touch controls.

![Phantom Grid Preview](https://via.placeholder.com/1200x600/0a0a0f/0066ff?text=Phantom+Grid)

## Features

- **Immersive 3D Experience**: Users are placed inside an inverted sphere with project cards positioned on the interior surface
- **Intuitive Controls**: Smooth mouse drag and touch controls with inertia for natural navigation
- **Interactive Project Cards**: Click on any project to view detailed case studies in a modal overlay
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Category Filtering**: Filter projects by category (Web, Branding, Motion, 3D)
- **Keyboard Navigation**: Full keyboard support for accessibility
- **Performance Optimized**: 60fps on desktop, 30fps+ on mobile with adaptive quality
- **Modern Tech Stack**: Built with Three.js, Vite, and GSAP

## Tech Stack

- **3D Engine**: Three.js (r160+)
- **Build Tool**: Vite 5.x
- **Animation**: GSAP 3.x
- **Language**: Vanilla JavaScript (ES6+)
- **No Framework**: Maximum performance with no framework overhead

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd phantom-grid
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
phantom-grid/
├── public/
│   ├── data/
│   │   └── projects.json          # Project content data
│   ├── assets/
│   │   └── projects/               # Project images
│   └── index.html
├── src/
│   ├── core/                       # Three.js core components
│   │   ├── Scene.js
│   │   ├── InvertedSphere.js
│   │   ├── CameraControls.js
│   │   └── Raycaster.js
│   ├── content/                    # Content management
│   │   ├── ContentManager.js
│   │   ├── ProjectCard.js
│   │   └── positioning.js
│   ├── ui/                         # UI components
│   │   ├── LoadingScreen.js
│   │   ├── InstructionsOverlay.js
│   │   ├── ProjectModal.js
│   │   ├── NavigationMenu.js
│   │   └── ResetButton.js
│   ├── utils/                      # Utilities
│   │   ├── AssetLoader.js
│   │   ├── PerformanceMonitor.js
│   │   └── helpers.js
│   ├── styles/                     # CSS files
│   ├── config.js                   # Configuration
│   └── main.js                     # Entry point
```

## Adding Content

### Adding a New Project

1. Add your project images to `public/assets/projects/your-project-id/`
   - `thumb.webp` - Thumbnail (280x360px recommended)
   - `hero.webp` - Hero image (1200x600px recommended)
   - `gallery-1.webp`, `gallery-2.webp`, etc. - Gallery images

2. Add project data to `public/data/projects.json`:

```json
{
  "id": "your-project-id",
  "title": "Your Project Title",
  "client": "Client Name",
  "category": "web",
  "featured": false,
  "date": "2026-02-09",
  "thumbnail": {
    "url": "/assets/projects/your-project-id/thumb.webp",
    "alt": "Project description"
  },
  "details": {
    "hero": "/assets/projects/your-project-id/hero.webp",
    "tagline": "Brief tagline",
    "description": "Full description...",
    "challenge": "The challenge...",
    "solution": "Our solution...",
    "results": [
      "Result 1",
      "Result 2"
    ],
    "gallery": [
      { "url": "/assets/projects/your-project-id/gallery-1.webp", "caption": "Caption" }
    ],
    "metadata": {
      "year": "2026",
      "services": ["Service 1", "Service 2"],
      "technologies": ["Tech 1", "Tech 2"]
    },
    "links": {
      "live": "https://...",
      "github": null,
      "video": null
    }
  }
}
```

### Image Guidelines

- **Format**: WebP for best performance (JPEG as fallback)
- **Quality**: 80-85% compression
- **Dimensions**: 
  - Thumbnails: 280x360px (portrait)
  - Hero: 1200x600px (landscape)
  - Gallery: 800x600px or larger
- **File size**: Keep under 200KB per image

## Configuration

Edit `src/config.js` to customize:

- Sphere radius and segments
- Camera settings (FOV, position)
- Control sensitivity and damping
- Card dimensions and hover effects
- Category colors and positions
- UI behavior

## Performance Tips

1. **Optimize Images**: Use WebP format and compress images
2. **Limit Projects**: 15-25 projects for optimal performance
3. **Mobile Testing**: Test on real devices, not just emulators
4. **Reduce Motion**: Respects user's `prefers-reduced-motion` setting
5. **Monitor FPS**: Performance monitor enabled in development mode

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile Safari iOS 14+
- Chrome Android 90+

**Note**: Requires WebGL support. A fallback message is shown for unsupported browsers.

## Accessibility

- Full keyboard navigation support
- ARIA labels on all interactive elements
- Screen reader compatible
- Respects reduced motion preferences
- High contrast mode support
- Focus indicators on all controls

## Keyboard Controls

- **Arrow Keys**: Rotate camera view
- **Escape**: Close modal/menu
- **Tab**: Navigate between interactive elements
- **Enter/Space**: Activate buttons

## Troubleshooting

### Projects not loading
- Check that `public/data/projects.json` exists and is valid JSON
- Verify image paths are correct
- Check browser console for errors

### Performance issues
- Reduce number of projects
- Use smaller/compressed images
- Disable shadows in config (already disabled by default)
- Test on target devices

### Three.js errors
- Clear browser cache
- Ensure you're using a supported browser
- Check for JavaScript console errors

## Development

### Debug Mode

Performance monitor is enabled in development mode. Check console for FPS and performance warnings.

### Hot Module Replacement

Vite provides instant HMR during development. Changes to most files will update without full page reload.

## Credits

- **Three.js**: 3D rendering engine
- **GSAP**: Animation library
- **Vite**: Build tool
- **Font**: Inter by Rasmus Andersson

## License

[Your License Here]

## Contact

[Your Contact Information]

---

Built with ❤️ using Three.js and modern web technologies
