# Grid-Aligned Card System

## Overview
Cards are now aligned to the sphere's grid system, with each card occupying exactly a **2×2 block of grid cells**.

## Grid Mathematics

### Sphere Grid Structure
- **32 horizontal segments** (longitude divisions)
- **32 vertical segments** (latitude divisions)
- Creates a 32×32 grid on the sphere surface

### Grid Cell Angles
- **Horizontal cell angle**: 360° / 32 = 11.25° per cell
- **Vertical cell angle**: 180° / 32 = 5.625° per cell

### Card Size (2×2 Grid Cells)
- **Card horizontal angle**: 11.25° × 2 = 22.5°
- **Card vertical angle**: 5.625° × 2 = 11.25°
- **Card dimensions**: 190 units wide × 95 units tall (2:1 aspect ratio)
- **Canvas texture**: 1024×512 pixels (matches 2:1 aspect ratio)

## Implementation Details

### 1. Card Positioning (`positioning.js`)
```javascript
// Each card occupies 2x2 grid cells
const cellAngleH = (2 * Math.PI) / 32;  // 11.25°
const cellAngleV = Math.PI / 32;         // 5.625°
const cardAngleH = cellAngleH * 2;       // 22.5°
const cardAngleV = cellAngleV * 2;       // 11.25°

// Cards are positioned in an 8-column grid
const cols = 8;
const theta = (col - (cols - 1) / 2) * cardAngleH;
const phi = Math.PI / 2 - (row - (rows - 1) / 2) * cardAngleV;
```

### 2. Card Dimensions (`config.js`)
```javascript
card: {
  width: 190,   // Matches 2×2 horizontal grid cells
  height: 95,   // Matches 2×2 vertical grid cells
}
```

### 3. Card Borders (`CardTextureGenerator.js`)
- White border drawn around each card
- Border thickness: 3px
- Border opacity: 60%
- Defines the 2×2 grid cell boundaries clearly

### 4. Canvas Texture
- Resolution: 1024×512 pixels (2:1 aspect ratio)
- Matches the card's 2:1 grid cell ratio
- Provides high-quality text rendering

## Visual Result

✓ Each card occupies exactly 2×2 grid cells
✓ Cards align perfectly with grid intersections
✓ White borders define card boundaries
✓ 8 cards per row (horizontal)
✓ Multiple rows as needed for 40 projects
✓ Clean, organized grid layout
✓ Text remains readable with shadows
✓ Grid lines visible through transparent cards

## Grid Capacity

With the current 32×32 grid and 2×2 card blocks:
- **Horizontal capacity**: 16 cards (32 cells / 2)
- **Vertical capacity**: 16 cards (32 cells / 2)
- **Total theoretical capacity**: 256 cards (16×16)
- **Current layout**: 8 columns × 5 rows = 40 cards displayed

## Adjustments

To change the grid layout:
1. **More/fewer columns**: Adjust `cols` in `positioning.js`
2. **Card size**: Modify to occupy 3×3 or 4×4 cells by changing multipliers
3. **Grid density**: Change sphere segments in `config.js` (e.g., 64×64 for finer grid)
