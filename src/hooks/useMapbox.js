// Custom React hooks for map and 3D functionality

import { useEffect, useRef, useState } from 'react';
import { initializeMap } from '../libs/mapbox.js';

const areNumbersClose = (a, b, epsilon = 0.0001) => Math.abs(a - b) <= epsilon;

const areCoordinatesEqual = (first, second) => {
  if (!Array.isArray(first) || !Array.isArray(second)) {
    return false;
  }

  if (first.length !== 2 || second.length !== 2) {
    return false;
  }

  return (
    areNumbersClose(first[0], second[0]) && areNumbersClose(first[1], second[1])
  );
};

// Hook for initializing Mapbox GL JS
export const useMapbox = (containerRef, options = {}) => {
  const mapRef = useRef(null);
  const optionsRef = useRef(options);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(null);

  optionsRef.current = options;

  useEffect(() => {
    if (!containerRef?.current) {
      console.warn('Container ref is required for Mapbox initialization');
      return;
    }

    if (mapRef.current) {
      return;
    }

    // Initialize map when component mounts
    try {
      const map = initializeMap(containerRef.current, optionsRef.current);

      if (map) {
        mapRef.current = map;

        // Set up event listeners
        map.on('load', () => {
          setIsLoaded(true);
          setError(null);
        });

        map.on('error', event => {
          console.error('Mapbox error:', event);
          setError(event?.error ?? 'Unknown Mapbox error');
        });
      } else {
        setError('Failed to initialize map');
      }
    } catch (err) {
      console.error('Error initializing Mapbox:', err);
      setError(err instanceof Error ? err.message : 'Error initializing map');
    }

    return () => {
      // Cleanup map when component unmounts
      if (mapRef.current) {
        const currentMap = mapRef.current;
        mapRef.current = null;
        currentMap.remove();
      }
    };
  }, [containerRef]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map || !isLoaded) {
      return;
    }

    const { center, zoom, pitch, bearing } = optionsRef.current ?? {};

    if (Array.isArray(center)) {
      const currentCenter = map.getCenter();
      const currentCoordinates = [currentCenter.lng, currentCenter.lat];

      if (!areCoordinatesEqual(currentCoordinates, center)) {
        map.easeTo({ center });
      }
    }

    if (typeof zoom === 'number' && !areNumbersClose(map.getZoom(), zoom)) {
      map.easeTo({ zoom });
    }

    if (typeof pitch === 'number' && !areNumbersClose(map.getPitch(), pitch)) {
      map.easeTo({ pitch });
    }

    if (
      typeof bearing === 'number' &&
      !areNumbersClose(map.getBearing(), bearing)
    ) {
      map.easeTo({ bearing });
    }
  }, [isLoaded, options.center, options.zoom, options.pitch, options.bearing]);

  return { map: mapRef.current, isLoaded, error };
};

// Hook for 3D features integration
export const use3DBuildings = (map, enabled = true) => {
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [error3D, setError3D] = useState(null);

  useEffect(() => {
    if (!map || !enabled) return;

    const enable3DBuildings = async () => {
      try {
        const { enable3DBuildings: enable3D } = await import(
          '../libs/mapbox.js'
        );

        // Enable 3D buildings
        enable3D(map);
        setIs3DLoaded(true);
        setError3D(null);
        console.log('3D buildings enabled');
      } catch (error) {
        console.error('Error enabling 3D buildings:', error);
        setError3D(error.message);
      }
    };

    // Enable 3D buildings when map is loaded
    if (map.loaded()) {
      enable3DBuildings();
    } else {
      map.on('load', enable3DBuildings);
    }

    return () => {
      // Cleanup - remove 3D buildings layer if it exists
      if (map.getLayer && map.getLayer('add-3d-buildings')) {
        try {
          map.removeLayer('add-3d-buildings');
        } catch (error) {
          console.warn('Error cleaning up 3D buildings:', error);
        }
      }
    };
  }, [map, enabled]);

  return {
    is3DLoaded,
    error3D,
  };
};

// Hook for managing map state
export const useMapState = (initialState = {}) => {
  const [mapState, setMapState] = useState({
    center: [-74.006, 40.7128],
    zoom: 9,
    bearing: 0,
    pitch: 0,
    ...initialState,
  });

  const updateMapState = newState => {
    setMapState(prev => ({ ...prev, ...newState }));
  };

  return [mapState, updateMapState];
};
// Custom React hooks for map and 3D functionality

import { useEffect, useRef, useState } from 'react';
import { initializeMap } from '../libs/mapbox.js';

/**
 * @typedef {import('react').MutableRefObject<HTMLElement | null>} ContainerRef
 * @typedef {import('mapbox-gl').Map} MapboxMapInstance
 * @typedef {Object} UseMapboxOptions
 * @property {string} [style]
 * @property {[number, number]} [center]
 * @property {number} [zoom]
 * @property {number} [pitch]
 * @property {number} [bearing]
 * @property {Record<string, unknown>} [extras]
 */

const areNumbersClose = (a, b, epsilon = 0.0001) => Math.abs(a - b) <= epsilon;

const areCoordinatesEqual = (a = [], b = []) =>
  Array.isArray(a) &&
  Array.isArray(b) &&
  a.length === 2 &&
  b.length === 2 &&
  areNumbersClose(a[0], b[0]) &&
  areNumbersClose(a[1], b[1]);

// Hook for initializing Mapbox GL JS
//
// eslint-disable-next-line max-params
export const useMapbox = (
  containerRef,
  options = /** @type {UseMapboxOptions} */ ({})
) => {
  /** @type {React.MutableRefObject<MapboxMapInstance | null>} */
  const mapRef = useRef(null);
  const initOptionsRef = useRef(/** @type {UseMapboxOptions} */ (options));
  const currentStyleRef = useRef(
    typeof options?.style === 'string' ? options.style : undefined
  );
  const eventHandlersRef = useRef(
    /** @type {null | {
      handleLoad: () => void;
      handleStyleLoad: () => void;
      handleError: (event: { error?: Error }) => void;
    }} */ (null)
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(/** @type {string | null} */ (null));

  const resolvedOptions = /** @type {UseMapboxOptions} */ (options ?? {});
  const {
    center: rawCenter,
    zoom: rawZoom,
    pitch: rawPitch,
    bearing: rawBearing,
    style: rawStyle,
  } = resolvedOptions;

  const center = Array.isArray(rawCenter) ? rawCenter.slice(0, 2) : null;
  const zoom = typeof rawZoom === 'number' ? rawZoom : null;
  const pitch = typeof rawPitch === 'number' ? rawPitch : null;
  const bearing = typeof rawBearing === 'number' ? rawBearing : null;
  const style = typeof rawStyle === 'string' ? rawStyle : null;
  const centerKey = center ? center.join(',') : 'no-center';

  useEffect(() => {
    if (!containerRef?.current) {
      console.warn('Container ref is required for Mapbox initialization');
      return;
    }

    if (mapRef.current) {
      return;
    }

    // Initialize map when component mounts
    try {
      const map = initializeMap(
        containerRef.current,
        initOptionsRef.current || resolvedOptions
      );

      if (map) {
        mapRef.current = map;

        // Set up event listeners
        const handleLoad = () => {
          setIsLoaded(true);
          setError(null);
        };

        const handleStyleLoad = () => {
          setIsLoaded(true);
          setError(null);
        };

        /**
         * @param {{ error?: Error }} event
         */
        const handleError = event => {
          const mapError = event?.error;
          console.error('Mapbox error:', event);
          setError(
            mapError instanceof Error
              ? mapError.message
              : mapError || 'Unknown Mapbox error'
          );
        };

        map.on('load', handleLoad);
        map.on('style.load', handleStyleLoad);
        map.on('error', handleError);

        currentStyleRef.current =
          typeof initOptionsRef.current?.style === 'string'
            ? initOptionsRef.current.style
            : style || undefined;

        eventHandlersRef.current = {
          handleLoad,
          handleStyleLoad,
          handleError,
        };
      } else {
        setError('Failed to initialize map');
      }
    } catch (err) {
      console.error('Error initializing Mapbox:', err);
      const message = err instanceof Error ? err.message : String(err);
      setError(message);
    }

    return () => {
      // Cleanup map when component unmounts
      if (mapRef.current) {
        const currentMap = mapRef.current;
        const handlers = eventHandlersRef.current;

        if (handlers) {
          const { handleLoad, handleStyleLoad, handleError } = handlers;

          if (handleLoad) currentMap.off('load', handleLoad);
          if (handleStyleLoad) currentMap.off('style.load', handleStyleLoad);
          if (handleError) currentMap.off('error', handleError);
        }

        eventHandlersRef.current = null;
        mapRef.current = null;
        currentMap.remove();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef]);

  useEffect(() => {
    const map = mapRef.current;

    if (!map) {
      return;
    }

    const updates = {};
    if (style && style !== currentStyleRef.current) {
      currentStyleRef.current = style;
      setIsLoaded(false);
      map.setStyle(style);
    }

    if (center) {
      const currentCenter = map.getCenter();
      const currentCoordinates = [currentCenter.lng, currentCenter.lat];

      if (!areCoordinatesEqual(currentCoordinates, center)) {
        updates.center = /** @type {[number, number]} */ (center);
      }
    }

    if (zoom !== null && !areNumbersClose(map.getZoom(), zoom)) {
      updates.zoom = zoom;
    }

    if (pitch !== null && !areNumbersClose(map.getPitch(), pitch)) {
      updates.pitch = pitch;
    }

    if (bearing !== null && !areNumbersClose(map.getBearing(), bearing)) {
      updates.bearing = bearing;
    }

    if (Object.keys(updates).length > 0) {
      map.easeTo({
        duration: 750,
        animate: true,
        ...updates,
      });
    }
  }, [style, centerKey, zoom, pitch, bearing]);

  return { map: mapRef.current, isLoaded, error };
};

// Hook for 3D features integration
export const use3DBuildings = (map, enabled = true) => {
  const [is3DLoaded, setIs3DLoaded] = useState(false);
  const [error3D, setError3D] = useState(null);

  useEffect(() => {
    if (!map || !enabled) return;

    const enable3DBuildings = async () => {
      try {
        const { enable3DBuildings: enable3D } = await import(
          '../libs/mapbox.js'
        );

        // Enable 3D buildings
        enable3D(map);
        setIs3DLoaded(true);
        setError3D(null);
        console.log('3D buildings enabled');
      } catch (error) {
        console.error('Error enabling 3D buildings:', error);
        setError3D(error.message);
      }
    };

    // Enable 3D buildings when map is loaded
    if (map.loaded()) {
      enable3DBuildings();
    } else {
      map.on('load', enable3DBuildings);
    }

    return () => {
      // Cleanup - remove 3D buildings layer if it exists
      if (map.getLayer && map.getLayer('add-3d-buildings')) {
        try {
          map.removeLayer('add-3d-buildings');
        } catch (error) {
          console.warn('Error cleaning up 3D buildings:', error);
        }
      }
    };
  }, [map, enabled]);

  return {
    is3DLoaded,
    error3D,
  };
};

// Hook for managing map state
export const useMapState = (initialState = {}) => {
  const [mapState, setMapState] = useState({
    center: [-74.006, 40.7128],
    zoom: 9,
    bearing: 0,
    pitch: 0,
    ...initialState,
  });

  const updateMapState = newState => {
    setMapState(prev => ({ ...prev, ...newState }));
  };

  return [mapState, updateMapState];
};
