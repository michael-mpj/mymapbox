// Mapbox GL JS configuration and initialization
import mapboxgl from 'mapbox-gl';
import * as THREE from 'three';
import {
  validateMapboxToken,
  sanitizeErrorMessage,
} from '../utils/securityUtils.js';

// Mapbox configuration constants
export const MAPBOX_CONFIG = {
  // Add your Mapbox access token from environment variables
  ACCESS_TOKEN: import.meta.env.VITE_MAPBOX_ACCESS_TOKEN,

  // Default map style
  DEFAULT_STYLE: 'mapbox://styles/mapbox/streets-v12',

  // Default map center (New York City)
  DEFAULT_CENTER: [-74.006, 40.7128],

  // Default zoom level
  DEFAULT_ZOOM: 9,

  // Map options for Mapbox GL JS v3
  OPTIONS: {
    antialias: true,
    attributionControl: true,
    logoPosition: 'bottom-left',
    // V3 specific options
    optimizeForTerrain: true,
    projection: 'mercator', // Options: mercator, globe, albers, etc.
  },
};

// Set the access token globally (required for Mapbox GL JS v3)
if (MAPBOX_CONFIG.ACCESS_TOKEN) {
  mapboxgl.accessToken = MAPBOX_CONFIG.ACCESS_TOKEN;
}

// Initialize Mapbox GL JS map
export const initializeMap = (container, options = {}) => {
  const token = MAPBOX_CONFIG.ACCESS_TOKEN;

  if (!token) {
    console.error(
      'Mapbox access token is required. Please set VITE_MAPBOX_ACCESS_TOKEN in your .env file'
    );
    return null;
  }

  if (!validateMapboxToken(token)) {
    console.error(
      'Invalid Mapbox access token format. Please check your VITE_MAPBOX_ACCESS_TOKEN'
    );
    return null;
  }

  const config = {
    container,
    style: MAPBOX_CONFIG.DEFAULT_STYLE,
    center: MAPBOX_CONFIG.DEFAULT_CENTER,
    zoom: MAPBOX_CONFIG.DEFAULT_ZOOM,
    ...MAPBOX_CONFIG.OPTIONS,
    ...options,
  };

  try {
    const map = new mapboxgl.Map(config);

    // Add navigation control
    map.addControl(new mapboxgl.NavigationControl());

    // Add scale control
    map.addControl(
      new mapboxgl.ScaleControl({
        maxWidth: 80,
        unit: 'metric',
      })
    );

    return map;
  } catch (error) {
    console.error(
      'Error initializing Mapbox map:',
      sanitizeErrorMessage(error)
    );
    return null;
  }
};

// Enable 3D buildings on the map
export const enable3DBuildings = map => {
  map.on('style.load', () => {
    // Add 3D buildings layer
    const layers = map.getStyle().layers;
    const labelLayerId = layers.find(
      layer => layer.type === 'symbol' && layer.layout['text-field']
    ).id;

    map.addLayer(
      {
        id: 'add-3d-buildings',
        source: 'composite',
        'source-layer': 'building',
        filter: ['==', 'extrude', 'true'],
        type: 'fill-extrusion',
        minzoom: 15,
        paint: {
          'fill-extrusion-color': '#aaa',
          'fill-extrusion-height': [
            'interpolate',
            ['linear'],
            ['zoom'],
            15,
            0,
            15.05,
            ['get', 'height'],
          ],
          'fill-extrusion-base': [
            'interpolate',
            ['linear'],
            ['zoom'],
            15,
            0,
            15.05,
            ['get', 'min_height'],
          ],
          'fill-extrusion-opacity': 0.6,
        },
      },
      labelLayerId
    );
  });
};
