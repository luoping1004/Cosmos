// Generate realistic star catalog data
const fs = require('fs');

// Stellar classes with their colors and relative frequencies
const stellarClasses = [
  { class: 'O', color: [0.6, 0.7, 1.0], temp: 30000, frequency: 0.00003 },
  { class: 'B', color: [0.7, 0.8, 1.0], temp: 15000, frequency: 0.13 },
  { class: 'A', color: [0.9, 0.95, 1.0], temp: 8500, frequency: 0.6 },
  { class: 'F', color: [1.0, 0.98, 0.9], temp: 6500, frequency: 3 },
  { class: 'G', color: [1.0, 0.95, 0.7], temp: 5500, frequency: 7.6 },
  { class: 'K', color: [1.0, 0.8, 0.5], temp: 4000, frequency: 12.1 },
  { class: 'M', color: [1.0, 0.6, 0.4], temp: 3000, frequency: 76.45 }
];

// Create cumulative distribution for stellar classes
let cumulative = 0;
const classDistribution = stellarClasses.map(sc => {
  cumulative += sc.frequency;
  return { ...sc, cumulative };
});

function getRandomStellarClass() {
  const rand = Math.random() * cumulative;
  return classDistribution.find(sc => rand <= sc.cumulative);
}

function generateStars(count) {
  const stars = [];

  for (let i = 0; i < count; i++) {
    const stellarClass = getRandomStellarClass();

    // Generate position in spherical coordinates, then convert to Cartesian
    // Bias towards galactic plane
    const distance = Math.pow(Math.random(), 0.7) * 1000 + 10; // 10-1010 light years
    const theta = Math.random() * Math.PI * 2; // azimuthal angle

    // Bias phi towards galactic plane (z=0)
    const u = Math.random();
    const phi = Math.asin(2 * u - 1) * 0.3 + Math.PI / 2; // vertical angle, compressed

    // Convert to Cartesian
    const x = distance * Math.sin(phi) * Math.cos(theta);
    const y = distance * Math.sin(phi) * Math.sin(theta);
    const z = distance * Math.cos(phi) * 0.3; // Flatten z-axis for galactic disk

    // Apparent magnitude (brightness as seen from Earth)
    // Brighter stars (lower magnitude) are rarer
    const absoluteMagnitude = Math.random() * 10 - 2; // -2 to 8
    const magnitude = absoluteMagnitude + 5 * Math.log10(distance / 10);

    // Size based on magnitude and distance
    const size = Math.max(0.5, 3 - magnitude * 0.2);

    // Add some variation to color
    const colorVariation = () => Math.random() * 0.1 - 0.05;
    const color = stellarClass.color.map(c => Math.max(0, Math.min(1, c + colorVariation())));

    stars.push({
      id: i,
      x: Math.round(x * 100) / 100,
      y: Math.round(y * 100) / 100,
      z: Math.round(z * 100) / 100,
      magnitude: Math.round(magnitude * 100) / 100,
      size: Math.round(size * 100) / 100,
      color: color,
      class: stellarClass.class,
      temp: stellarClass.temp,
      distance: Math.round(distance * 10) / 10
    });
  }

  // Sort by magnitude (brightest first) to render bright stars last
  return stars.sort((a, b) => a.magnitude - b.magnitude);
}

// Generate 50,000 stars
console.log('Generating 50,000 stars...');
const stars = generateStars(50000);

const data = {
  info: {
    count: stars.length,
    description: "Procedurally generated star catalog with realistic stellar distribution",
    units: {
      position: "light years",
      magnitude: "apparent magnitude (lower = brighter)",
      temperature: "Kelvin"
    }
  },
  stars: stars
};

fs.writeFileSync('data.json', JSON.stringify(data, null, 2));
console.log(`✓ Generated ${stars.length} stars and saved to data.json`);
console.log(`File size: ${(fs.statSync('data.json').size / 1024 / 1024).toFixed(2)} MB`);
