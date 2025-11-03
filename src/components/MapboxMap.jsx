// MapboxMap component - Simple Mapbox GL JS integration
import React, { useRef, useEffect } from 'react';
import { useMapbox } from '../hooks/useMapbox.js';
import './MapboxMap.css';

const MapboxMap = ({
  style = 'mapbox://styles/mapbox/streets-v12',
  center = [-74.006, 40.7128],
  zoom = 9,
  className = '',
  ...props
}) => {
  const mapContainerRef = useRef(null);
  const { map, isLoaded, error } = useMapbox(mapContainerRef, {
    style,
    center,
    zoom,
    ...props,
  });

  useEffect(() => {
    if (map && isLoaded) {
      console.log('Map loaded successfully:', map);

      // Example: Add a marker
      // const marker = new mapboxgl.Marker()
      //   .setLngLat(center)
      //   .addTo(map);
    }
  }, [map, isLoaded, center]);

  if (error) {
    return (
      <div className={`map-error ${className}`}>
        <h3>Map Error</h3>
        <p>{error}</p>
        <p>Please check your Mapbox access token configuration.</p>
      </div>
    );
  }

  return (
    <div className={`map-container ${className}`}>
      <div
        ref={mapContainerRef}
        className='map'
        style={{ width: '100%', height: '100%' }}
      />
      {!isLoaded && (
        <div className='map-loading'>
          <p>Loading map...</p>
        </div>
      )}
    </div>
  );
};

export default MapboxMap;
