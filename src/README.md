# Project Structure

This project follows a modular architecture for better organization and maintainability.

## Folder Structure

```
src/
├── components/          # Reusable React components
│   ├── ui/             # Generic UI components (Button, Card, etc.)
│   └── App.jsx         # Main App component
├── pages/              # Page components (views/screens)
│   └── HomePage.jsx    # Home page component
├── hooks/              # Custom React hooks
│   └── useMapbox.js    # Map-related hooks
├── utils/              # Utility functions and helpers
│   └── geoUtils.js     # Geographic calculation utilities
├── libs/               # Third-party library configurations
│   └── mapbox.js       # Mapbox GL JS configuration
├── modules/            # Feature modules and business logic
│   └── mapFeatures.js  # Map-related features
├── assets/             # Static assets (images, icons, etc.)
│   └── react.svg       # React logo
├── styles/             # CSS/styling files
│   ├── App.css         # App-specific styles
│   └── index.css       # Global styles
└── main.jsx            # Application entry point
```

## Folder Purposes

### `components/`

- Reusable React components
- Should be generic and reusable across different pages
- UI components like buttons, cards, modals, etc.

### `pages/`

- Page-level components that represent different routes/views
- Contains the main layout and logic for each page
- Imports and uses components from the components folder

### `hooks/`

- Custom React hooks for shared stateful logic
- Map-related hooks, API hooks, form hooks, etc.
- Promotes code reuse and separation of concerns

### `utils/`

- Pure utility functions and helper methods
- No React dependencies
- Functions for calculations, data transformations, etc.

### `libs/`

- Configuration and initialization of third-party libraries
- Mapbox, Threebox, API clients, etc.
- Centralized configuration management

### `modules/`

- Feature-specific business logic modules
- Larger features that don't fit into utils or components
- Domain-specific functionality

### `assets/`

- Static files like images, icons, fonts
- 3D models, textures for Threebox
- Any binary assets

### `styles/`

- CSS files, styled-components, CSS modules
- Global styles, theme definitions
- Component-specific styles

## Usage Examples

```javascript
// Import from components
import { Button, Card } from '../components/ui';

// Import from hooks
import { useMapbox } from '../hooks/useMapbox';

// Import from utils
import { calculateDistance } from '../utils/geoUtils';

// Import from libs
import { initializeMap } from '../libs/mapbox';

// Import from modules
import { MapControls } from '../modules/mapFeatures';
```
