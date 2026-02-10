import { CONFIG } from '../config.js';

/**
 * Convert spherical coordinates to Cartesian coordinates
 */
export function sphericalToCartesian(radius, phi, theta) {
  return {
    x: radius * Math.sin(phi) * Math.cos(theta),
    y: radius * Math.cos(phi),
    z: radius * Math.sin(phi) * Math.sin(theta)
  };
}

/**
 * Generate evenly distributed points on a sphere using Fibonacci spiral
 */
export function fibonacciSphere(samples, radius) {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle in radians

  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2; // y goes from 1 to -1
    const radiusAtY = Math.sqrt(1 - y * y); // radius at y
    
    const theta = phi * i;

    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    points.push({
      x: x * radius,
      y: y * radius,
      z: z * radius
    });
  }

  return points;
}

/**
 * Generate points clustered around a zone center on the sphere
 */
export function fibonacciSphereZone(samples, radius, zoneCenter, spread) {
  const points = [];
  const phi = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < samples; i++) {
    // Create points around the zone center
    const localPhi = zoneCenter.phi + (Math.random() - 0.5) * spread;
    const localTheta = zoneCenter.theta + (Math.random() - 0.5) * spread;

    const position = sphericalToCartesian(radius, localPhi, localTheta);
    points.push(position);
  }

  return points;
}

/**
 * Group projects by category
 */
export function groupByCategory(projects) {
  const grouped = {};
  
  projects.forEach(project => {
    const category = project.category || 'uncategorized';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(project);
  });

  return grouped;
}

/**
 * Position projects aligned to grid cells on sphere surface
 * Each card occupies exactly 2x2 grid cells for clean alignment
 */
export function positionProjects(projects) {
  const positions = [];
  const radius = CONFIG.sphere.radius - CONFIG.content.card.distanceFromSurface;
  
  // Grid cell calculations based on sphere segments (32x32)
  const horizontalSegments = CONFIG.sphere.segments.horizontal;
  const verticalSegments = CONFIG.sphere.segments.vertical;
  
  // Angular size of one grid cell
  const cellAngleH = (2 * Math.PI) / horizontalSegments; // 11.25° per cell
  const cellAngleV = Math.PI / verticalSegments; // 5.625° per cell
  
  // Each card occupies 2x2 grid cells
  const cardAngleH = cellAngleH * 2; // 22.5°
  const cardAngleV = cellAngleV * 2; // 11.25°
  
  // Grid layout - how many cards can fit
  const cols = 8; // Cards per row
  const rows = Math.ceil(projects.length / cols);
  
  projects.forEach((project, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    
    // Calculate position aligned to grid (centered on 2x2 block)
    // Start from center and place in grid pattern
    const theta = (col - (cols - 1) / 2) * cardAngleH;
    const phi = Math.PI / 2 - (row - (rows - 1) / 2) * cardAngleV;
    
    // Convert spherical to Cartesian coordinates
    const x = radius * Math.sin(phi) * Math.sin(theta);
    const y = radius * Math.cos(phi);
    const z = -radius * Math.sin(phi) * Math.cos(theta);
    
    positions.push({
      project,
      position: { x, y, z },
      category: project.category,
      gridCell: { col, row } // Store grid position for reference
    });
  });
  
  return positions;
}

/**
 * Get rotation to make card face camera (billboard effect)
 */
export function getBillboardRotation(position, cameraPosition) {
  const direction = {
    x: cameraPosition.x - position.x,
    y: cameraPosition.y - position.y,
    z: cameraPosition.z - position.z
  };

  const distance = Math.sqrt(
    direction.x * direction.x +
    direction.y * direction.y +
    direction.z * direction.z
  );

  const normalized = {
    x: direction.x / distance,
    y: direction.y / distance,
    z: direction.z / distance
  };

  // Calculate rotation angles
  const rotationY = Math.atan2(normalized.x, normalized.z);
  const rotationX = Math.asin(normalized.y);

  return { x: rotationX, y: rotationY, z: 0 };
}
