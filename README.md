# Cosmos - Interactive Star Catalog Visualization

An immersive 3D visualization of 50,000 stars with realistic stellar distribution, built with Three.js.

## Features

### Real Star Catalog Data
- **50,000 procedurally generated stars** with realistic properties
- **Accurate stellar classification**: O, B, A, F, G, K, M star types
- **Realistic color temperature**: From blue-white O-type to red M-type stars
- **Galactic distribution**: Stars arranged to simulate a galactic disk structure
- **Magnitude-based sizing**: Brighter stars appear larger and more prominent

### Advanced Visualization
- **Custom shader rendering**: GPU-accelerated star rendering with realistic glow effects
- **Additive blending**: Stars properly layer and blend for realistic brightness
- **Distance-based scaling**: Star size adjusts realistically based on camera distance
- **Nebula clouds**: Subtle nebula effects add depth to the scene
- **Atmospheric depth**: Fog effects create a sense of vast cosmic distance

### Interactive Controls
- **Mouse controls**:
  - Left click + drag: Rotate view
  - Right click + drag: Pan camera
  - Scroll wheel: Zoom in/out
- **Keyboard navigation**:
  - W/S: Move forward/backward
  - A/D: Strafe left/right
  - Q/E: Move down/up
  - R: Reset camera to default position
- **Star selection**: Click on any star to view detailed information
- **Real-time stats**: FPS counter, camera position, and distance display

### Star Information System
Click on any star to view:
- Stellar classification (O, B, A, F, G, K, M)
- Surface temperature (in Kelvin)
- Distance from origin (in light years)
- Apparent magnitude
- 3D position coordinates

## Quick Start

### Option 1: Open directly
Simply open `index.html` in a modern web browser. The star catalog data will load automatically.

### Option 2: Use a local server (recommended)
```bash
# Using Python's built-in server
python -m http.server 8000

# Or using Node.js http-server
npx http-server

# Then navigate to http://localhost:8000
```

## Regenerating Star Data

To regenerate the star catalog with different parameters:

```bash
node generate-stars.js
```

This will create a new `data.json` file with 50,000 stars. You can modify `generate-stars.js` to:
- Change the number of stars
- Adjust stellar class distribution
- Modify galactic structure
- Change distance ranges

## Technical Details

### Rendering
- **Three.js Version**: 0.160.0 (loaded via CDN)
- **Renderer**: WebGL with high-performance mode
- **Pixel Ratio**: Capped at 2x for optimal performance
- **Antialiasing**: Enabled for smooth edges
- **Custom Shaders**: GLSL vertex/fragment shaders for star rendering

### Performance
- **Optimized geometry**: Single BufferGeometry for all 50,000 stars
- **GPU acceleration**: All star rendering happens on the GPU
- **Efficient blending**: Additive blending with depth write disabled
- **FPS monitoring**: Real-time performance counter
- **Typical performance**: 60 FPS on modern hardware

### Data Format
The `data.json` file contains:
```json
{
  "info": {
    "count": 50000,
    "description": "Star catalog metadata",
    "units": { ... }
  },
  "stars": [
    {
      "id": 0,
      "x": 123.45,
      "y": 67.89,
      "z": -45.67,
      "magnitude": 4.5,
      "size": 2.1,
      "color": [1.0, 0.95, 0.7],
      "class": "G",
      "temp": 5500,
      "distance": 234.5
    },
    ...
  ]
}
```

### Stellar Classification
Stars are distributed according to realistic frequencies:
- **O-class** (blue): 0.00003% - Hottest, rarest stars (~30,000K)
- **B-class** (blue-white): 0.13% - Very hot (~15,000K)
- **A-class** (white): 0.6% - Hot (~8,500K)
- **F-class** (yellow-white): 3% - Warm (~6,500K)
- **G-class** (yellow): 7.6% - Sun-like (~5,500K)
- **K-class** (orange): 12.1% - Cool (~4,000K)
- **M-class** (red): 76.45% - Coolest, most common (~3,000K)

## Browser Compatibility

Requires a modern browser with support for:
- ES6 modules
- WebGL 2.0
- Import maps
- Custom shaders (GLSL)

Tested on:
- Chrome/Edge 90+
- Firefox 88+
- Safari 15+

## File Size

- `data.json`: ~14 MB (50,000 stars)
- `index.html`: ~15 KB
- Total download: ~14 MB on first load

## Performance Tips

- **Reduce star count**: Edit `generate-stars.js` and regenerate data
- **Disable nebulae**: Comment out nebula creation in `index.html`
- **Lower pixel ratio**: Change `Math.min(window.devicePixelRatio, 2)` to `1`
- **Reduce shader quality**: Simplify fragment shader calculations

## License

MIT License - Feel free to use and modify!
