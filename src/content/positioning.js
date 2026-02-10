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
 * Position projects in clustered layout
 */
export function positionProjects(projects) {
  const positions = [];
  const categories = groupByCategory(projects);
  
  // Position each category cluster
  for (const [category, items] of Object.entries(categories)) {
    const categoryConfig = CONFIG.content.categories[category];
    
    if (!categoryConfig) {
      console.warn(`No configuration found for category: ${category}`);
      continue;
    }

    const zoneCenter = categoryConfig.position;
    const zonePositions = fibonacciSphereZone(
      items.length,
      CONFIG.sphere.radius - CONFIG.content.card.distanceFromSurface,
      zoneCenter,
      CONFIG.content.zoneSpread
    );

    items.forEach((project, index) => {
      positions.push({
        project,
        position: zonePositions[index],
        category
      });
    });
  }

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
