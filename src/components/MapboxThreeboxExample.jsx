// MapboxThreeboxExample - Example usage of MapboxThreebox component
import React from 'react';
import MapboxThreebox from './MapboxThreebox';

const MapboxThreeboxExample = () => {
  const accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  // Example models configuration (demo shapes will be created automatically)
  const exampleModels = [];

  const handleMapLoad = map => {
    console.log('3D Map loaded:', map);
  };

  const handleModelLoad = models => {
    console.log('3D Models loaded:', models);
  };

  if (!accessToken) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <p>
          Please set your Mapbox access token in the <code>.env</code> file as{' '}
          <code>VITE_MAPBOX_ACCESS_TOKEN</code>
        </p>
      </div>
    );
  }

  return (
    <div style={{ height: '400px', width: '100%' }}>
      <MapboxThreebox
        accessToken={accessToken}
        style='mapbox://styles/mapbox/standard'
        center={[-73.976, 40.7516]}
        zoom={16.5}
        pitch={60}
        bearing={-17.6}
        basemap={{
          theme: 'monochrome',
          show3dObjects: false,
        }}
        models={exampleModels}
        onMapLoad={handleMapLoad}
        onModelLoad={handleModelLoad}
        className='threebox-example'
        containerStyle={{
          border: '2px solid #ddd',
          borderRadius: '8px',
          overflow: 'hidden',
        }}
        threeboxOptions={{
          enableSelectingObjects: true,
          enableDraggingObjects: true,
          enableRotatingObjects: true,
        }}
      />
    </div>
  );
};

export default MapboxThreeboxExample;
