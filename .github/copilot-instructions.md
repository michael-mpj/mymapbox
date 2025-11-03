# Copilot Instructions for mymapbox

## Project Overview

This is a React + Vite mapping application using Mapbox GL JS and Threebox for 3D visualizations. The project combines 2D mapping with interactive 3D objects and scenes.

## Tech Stack

- **Framework**: React 18+ with functional components and hooks
- **Build Tool**: Vite for fast development and optimized builds
- **Mapping**: Mapbox GL JS for 2D maps and base layer
- **3D Engine**: Threebox (Three.js integration for Mapbox GL JS)
- **Language**: JavaScript/TypeScript
- **Package Manager**: npm, yarn, or pnpm

## Key Conventions

- Use React functional components with hooks (useState, useEffect, useRef)
- Store map instances in refs to avoid re-renders: `const mapRef = useRef()`
- Handle Threebox initialization after map load event
- Environment variables should be in `.env` files (already gitignored)
- Use Vite's `import.meta.env` for environment variables, not `process.env`

## Mapbox + Threebox Integration

- Store Mapbox access token as `VITE_MAPBOX_ACCESS_TOKEN` in `.env`
- Initialize Mapbox map first, then add Threebox as a custom layer
- Use `map.on('style.load')` for Threebox initialization to ensure map is ready
- Threebox objects should be added to specific layer IDs for proper rendering order
- Handle cleanup in useEffect return function to prevent memory leaks

## Development Workflow

1. Initialize Vite React project: `npm create vite@latest . -- --template react`
2. Install core dependencies: `npm install mapbox-gl threebox-plugin`
3. Install dev dependencies: `npm install -D @types/mapbox-gl` (if using TypeScript)
4. Start dev server: `npm run dev` (Vite HMR enabled)
5. Build for production: `npm run build`

## Code Quality

- The project uses Codacy for automated code analysis
- After any file edits, Codacy CLI analysis will run automatically
- Security scanning with Trivy is enabled for dependency vulnerabilities
- Follow ESLint and Prettier conventions when configured

## File Structure Recommendations

```
src/
  components/    # React components (Map, Scene3D, etc.)
  hooks/         # Custom React hooks for map/3D logic
  utils/         # Utility functions for geo calculations
  styles/        # CSS modules or styled-components
  data/          # GeoJSON or 3D model files
  assets/        # 3D models, textures, images
public/          # Static assets, Vite entry point
tests/           # Component and integration tests
```

## When Adding Dependencies

- Prefer established, well-maintained packages
- Consider bundle size impact for web performance
- Always check for security vulnerabilities after installation
- Document any Mapbox-specific or Three.js dependencies in README

## React + 3D Best Practices

- Use `useRef` for Mapbox map and Threebox instances
- Implement proper cleanup in `useEffect` return functions
- Avoid re-initializing maps/3D scenes on re-renders
- Use React.memo for expensive 3D components
- Handle loading states for both map tiles and 3D assets

## Testing Strategy

- Test React component rendering with @testing-library/react
- Mock Mapbox GL JS and Threebox in unit tests
- Test map interactions and 3D scene updates
- Consider visual regression testing for complex 3D scenes
- Test responsive behavior across different screen sizes
