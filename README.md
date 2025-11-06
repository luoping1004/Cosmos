# Three.js Cosmos Visualization

An interactive 3D visualization of our solar system built with Three.js.

## Features

- **Interactive 3D Solar System**: All 8 planets orbiting the sun with accurate relative distances and orbital speeds
- **Realistic Visual Effects**:
  - Glowing sun with emissive lighting
  - 10,000 background stars creating a starfield
  - Asteroid belt between Mars and Jupiter
  - Saturn's rings
  - Earth's moon
  - Orbit paths for each planet

- **Interactive Controls**:
  - Left click + drag: Rotate view
  - Right click + drag: Pan camera
  - Scroll wheel: Zoom in/out
  - Press 'R': Reset camera to default position

## Quick Start

Simply open `index.html` in a modern web browser. No build process or dependencies required!

```bash
# Using Python's built-in server
python -m http.server 8000

# Or using Node.js http-server
npx http-server

# Then navigate to http://localhost:8000
```

## Technical Details

- **Three.js Version**: 0.160.0 (loaded via CDN)
- **Rendering**: WebGL with antialiasing
- **Controls**: OrbitControls for smooth camera movement
- **Lighting**: Ambient light + point light from sun
- **Materials**: PBR materials with physically-based rendering

## Planet Data

All planets are rendered with:
- Relative size scaling
- Orbital distance from the sun
- Individual rotation speeds
- Unique colors matching their real appearance

## Browser Compatibility

Works in all modern browsers that support:
- ES6 modules
- WebGL
- Import maps

## License

MIT License - Feel free to use and modify!
