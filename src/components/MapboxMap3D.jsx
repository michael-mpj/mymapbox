// MapboxMap3D component - Enhanced with 3D capabilities
import React, { useRef, useEffect } from 'react';
import { useMapbox, use3DBuildings } from '../hooks/useMapbox.js';
import './MapboxMap.css';

const MapboxMap3D = ({
  style = 'mapbox://styles/mapbox/streets-v12',
  center = [-74.006, 40.7128],
  zoom = 15,
  pitch = 60, // 3D tilt
  bearing = -17.6, // Rotation
  className = '',
  enable3D = true,
  ...props
}) => {
  const mapContainerRef = useRef(null);
  const { map, isLoaded, error } = useMapbox(mapContainerRef, {
    style,
    center,
    zoom,
    pitch,
    bearing,
    ...props,
  });

  const { is3DLoaded, error3D } = use3DBuildings(map, enable3D);

  useEffect(() => {
    if (map && isLoaded && enable3D) {
      console.log('3D buildings will be enabled via the use3DBuildings hook');
    }
  }, [map, isLoaded, enable3D]);

  if (error || error3D) {
    return (
      <div className={`map-error ${className}`}>
        <h3>Map Error</h3>
        <p>{error || error3D}</p>
        <p>Please check your Mapbox access token configuration.</p>
      </div>
    );
  }

  return (
    <div className={`map-container map-3d ${className}`}>
      <div
        ref={mapContainerRef}
        className='map'
        style={{ width: '100%', height: '100%' }}
      />
      {(!isLoaded || (enable3D && !is3DLoaded)) && (
        <div className='map-loading'>
          <p>Loading {enable3D ? '3D ' : ''}map...</p>
          {enable3D && isLoaded && !is3DLoaded && (
            <p>Initializing 3D buildings...</p>
          )}
        </div>
      )}
      {enable3D && is3DLoaded && (
        <div className='map-3d-controls'>
          <p>�️ 3D Buildings Active</p>
          <small>
            Drag to rotate • Scroll to zoom • Right-click drag to tilt
          </small>
        </div>
      )}
    </div>
  );
};

export default MapboxMap3D;
