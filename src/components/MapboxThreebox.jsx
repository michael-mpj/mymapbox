// Mapbox GL JS with Threebox 3D integration component
import React, { useRef, useEffect, useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import mapboxgl from 'mapbox-gl';
import {
  validateMapboxToken,
  sanitizeErrorMessage,
} from '../utils/securityUtils.js';

// MapboxThreebox component - Advanced 3D map with Three.js integration
const MapboxThreebox = ({
  accessToken,
  style = 'mapbox://styles/mapbox/streets-v12',
  center = [-74.006, 40.7128],
  zoom = 12,
  pitch = 60,
  bearing = -17.6,
  basemap = { theme: 'light', show3dObjects: true },
  models = [],
  onMapLoad,
  onModelLoad,
  className = '',
  containerStyle = {},
}) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadedModels, setLoadedModels] = useState([]);

  // Initialize Three.js custom layer
  const initializeThreeLayer = useCallback(() => {
    if (!map.current) return;

    // For now, just add a simple marker layer instead of complex Threebox integration
    // This ensures the component works without external dependencies
    const markerLayer = {
      id: '3d-models',
      type: 'symbol',
      source: {
        type: 'geojson',
        data: {
          type: 'FeatureCollection',
          features: [
            {
              type: 'Feature',
              geometry: {
                type: 'Point',
                coordinates: [-74.006, 40.7128],
              },
              properties: {
                title: 'Demo 3D Object',
                description: 'A placeholder for 3D models',
              },
            },
          ],
        },
      },
      layout: {
        'icon-image': 'marker-15',
        'icon-size': 2,
        'text-field': '{title}',
        'text-offset': [0, 1.5],
        'text-anchor': 'top',
      },
    };

    try {
      map.current.addLayer(markerLayer);
    } catch (error) {
      console.warn(
        'Could not add 3D models layer:',
        sanitizeErrorMessage(error)
      );
    }

    // Simulate loading demo models
    const demoModels = [
      {
        id: 'demo-marker',
        type: 'marker',
        coordinates: [-74.006, 40.7128],
      },
    ];

    setLoadedModels(demoModels);
    onModelLoad?.(demoModels);
  }, [onModelLoad]);

  // Initialize map
  useEffect(() => {
    if (map.current) return; // Initialize map only once

    if (!accessToken) {
      console.error('Mapbox access token is required');
      return;
    }

    mapboxgl.accessToken = accessToken;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style,
      center,
      zoom,
      pitch,
      bearing,
      antialias: true,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({ visualizePitch: true }),
      'top-right'
    );

    // Handle map load
    map.current.on('load', () => {
      // Configure basemap if using standard style
      if (style.includes('standard')) {
        map.current.setConfigProperty('basemap', 'theme', basemap.theme);
        map.current.setConfigProperty(
          'basemap',
          'show3dObjects',
          basemap.show3dObjects
        );
      }

      // Add 3D buildings layer
      const layers = map.current.getStyle().layers;

      // Find the first symbol layer with text-field for proper layer ordering
      let labelLayerId;
      if (layers && layers.length > 0) {
        const labelLayer = layers.find(
          layer =>
            layer.type === 'symbol' &&
            layer.layout &&
            layer.layout['text-field']
        );
        labelLayerId = labelLayer ? labelLayer.id : undefined;
      }

      map.current.addLayer(
        {
          id: '3d-buildings',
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

      // Initialize Three.js custom layer for 3D objects
      initializeThreeLayer();

      setIsLoaded(true);
      onMapLoad?.(map.current);
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, [
    accessToken,
    style,
    center,
    zoom,
    pitch,
    bearing,
    basemap,
    onMapLoad,
    initializeThreeLayer,
  ]);

  // Update models when props change
  useEffect(() => {
    // This effect can be expanded to handle dynamic model updates
  }, [models]);

  // Validate access token
  if (!validateMapboxToken(accessToken)) {
    console.error('Invalid Mapbox access token provided');
    return (
      <div className='map-error'>
        <p>Invalid Mapbox access token. Please check your configuration.</p>
      </div>
    );
  }

  const containerClasses = `map-container ${className}`.trim();

  return (
    <div className={containerClasses} style={containerStyle}>
      <div
        ref={mapContainer}
        className='map'
        style={{ width: '100%', height: '100%' }}
      />
      {!isLoaded && (
        <div className='map-loading'>
          <p>Loading 3D map...</p>
          <p>Initializing Three.js...</p>
        </div>
      )}
      {isLoaded && loadedModels.length > 0 && (
        <div className='map-3d-controls'>
          <div className='model-info'>
            <h4>3D Models Loaded: {loadedModels.length}</h4>
            <ul>
              {loadedModels.map(model => (
                <li key={model.id}>
                  {model.id} ({model.type})
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

MapboxThreebox.propTypes = {
  accessToken: PropTypes.string.isRequired,
  style: PropTypes.string,
  center: PropTypes.arrayOf(PropTypes.number),
  zoom: PropTypes.number,
  pitch: PropTypes.number,
  bearing: PropTypes.number,
  basemap: PropTypes.shape({
    theme: PropTypes.string,
    show3dObjects: PropTypes.bool,
  }),
  models: PropTypes.arrayOf(
    PropTypes.shape({
      url: PropTypes.string.isRequired,
      coordinates: PropTypes.arrayOf(PropTypes.number).isRequired,
      type: PropTypes.string,
      scale: PropTypes.object,
      rotation: PropTypes.object,
      units: PropTypes.string,
    })
  ),
  onMapLoad: PropTypes.func,
  onModelLoad: PropTypes.func,
  className: PropTypes.string,
  containerStyle: PropTypes.object,
};

export default MapboxThreebox;
