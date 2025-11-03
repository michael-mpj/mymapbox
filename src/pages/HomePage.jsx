import React, { useState, Suspense, lazy } from 'react';
import reactLogo from '../assets/react.svg';
import viteLogo from '/vite.svg';
import MapErrorBoundary from '../components/MapErrorBoundary.jsx';
import '../styles/App.css';

// Lazy load map components for code splitting
const MapboxMap = lazy(() => import('../components/MapboxMap.jsx'));
const MapboxMap3D = lazy(() => import('../components/MapboxMap3D.jsx'));
const MapboxThreeboxExample = lazy(
  () => import('../components/MapboxThreeboxExample.jsx')
);

function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href='https://vite.dev' target='_blank'>
          <img src={viteLogo} className='logo' alt='Vite logo' />
        </a>
        <a href='https://react.dev' target='_blank'>
          <img src={reactLogo} className='logo react' alt='React logo' />
        </a>
      </div>
      <h1>MyMapbox - Vite + React + Mapbox GL JS v3</h1>

      <div
        className='mapbox-section'
        style={{ margin: '2rem 0', width: '90%', maxWidth: '800px' }}
      >
        <h2>2D Interactive Map</h2>
        <MapErrorBoundary>
          <Suspense
            fallback={
              <div
                style={{
                  width: '100%',
                  height: '400px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                }}
              >
                <p>Loading 2D Map...</p>
              </div>
            }
          >
            <MapboxMap
              center={[-74.006, 40.7128]}
              zoom={12}
              style='mapbox://styles/mapbox/streets-v12'
            />
          </Suspense>
        </MapErrorBoundary>
      </div>

      <div
        className='mapbox-section'
        style={{ margin: '2rem 0', width: '90%', maxWidth: '800px' }}
      >
        <h2>3D Interactive Map with Threebox</h2>
        <MapErrorBoundary>
          <Suspense
            fallback={
              <div
                style={{
                  width: '100%',
                  height: '500px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                }}
              >
                <p>Loading 3D Map...</p>
              </div>
            }
          >
            <MapboxMap3D
              center={[-74.006, 40.7128]}
              zoom={16}
              pitch={60}
              bearing={-17.6}
              style='mapbox://styles/mapbox/streets-v12'
              enable3D={true}
            />
          </Suspense>
        </MapErrorBoundary>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          🎯 3D Features: Buildings, custom 3D objects, and interactive controls
        </p>
      </div>

      <div
        className='mapbox-section'
        style={{ margin: '2rem 0', width: '90%', maxWidth: '800px' }}
      >
        <h2>Advanced 3D Map with GLTF Models</h2>
        <MapErrorBoundary>
          <Suspense
            fallback={
              <div
                style={{
                  width: '100%',
                  height: '400px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: '#f8f9fa',
                  borderRadius: '8px',
                }}
              >
                <p>Loading Advanced 3D Map...</p>
              </div>
            }
          >
            <MapboxThreeboxExample />
          </Suspense>
        </MapErrorBoundary>
        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
          🚀 Advanced Features: GLTF model loading, dynamic positioning, and
          interactive 3D objects
        </p>
      </div>

      <div style={{ margin: '2rem 0', fontSize: '0.9rem', color: '#666' }}>
        <p>
          To see the maps, add your Mapbox access token to <code>.env</code>{' '}
          file as <code>VITE_MAPBOX_ACCESS_TOKEN</code>
        </p>
      </div>

      <div className='card'>
        <button onClick={() => setCount(count => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/pages/HomePage.jsx</code> and save to test HMR
        </p>
      </div>
      <p className='read-the-docs'>
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default HomePage;
