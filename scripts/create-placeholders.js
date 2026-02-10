/**
 * Simple script to create placeholder image directories
 * Run with: node scripts/create-placeholders.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const projectsData = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, '../public/data/projects.json'),
    'utf-8'
  )
);

const assetsDir = path.join(__dirname, '../public/assets/projects');

// Create directories for each project
projectsData.projects.forEach(project => {
  const projectDir = path.join(assetsDir, project.id);
  
  if (!fs.existsSync(projectDir)) {
    fs.mkdirSync(projectDir, { recursive: true });
    console.log(`✓ Created directory: ${project.id}`);
    
    // Create placeholder text files explaining what images are needed
    const readme = `# ${project.title}

Required images for this project:

- thumb.webp (280x360px) - Project card thumbnail
- hero.webp (1200x600px) - Modal hero image
- gallery-1.webp (800x600px) - Gallery image 1
- gallery-2.webp (800x600px) - Gallery image 2
- gallery-3.webp (800x600px) - Gallery image 3 (if applicable)

## Image Guidelines
- Format: WebP (with JPEG fallback)
- Quality: 80-85% compression
- Keep file sizes under 200KB

## Placeholder Service
You can use placeholder images from:
- https://placehold.co/280x360/0a0a0f/0066ff?text=${encodeURIComponent(project.title)}
- https://via.placeholder.com/1200x600/0a0a0f/ffffff?text=${encodeURIComponent(project.title)}
`;
    
    fs.writeFileSync(path.join(projectDir, 'README.md'), readme);
  }
});

console.log('\n✨ Placeholder directories created!');
console.log('\nNext steps:');
console.log('1. Add your project images to each directory');
console.log('2. Or use the placeholder URLs in the README files for testing');
console.log('3. Run "npm run dev" to start the development server\n');
