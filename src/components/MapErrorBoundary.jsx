// Error Boundary component for map components
import React from 'react';
import PropTypes from 'prop-types';

class MapErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError() {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to console (and could also log to an error reporting service)
    console.error('Map component error:', error, errorInfo);

    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
  };

  render() {
    if (this.state.hasError) {
      // Fallback UI
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '400px',
            background: '#f8f9fa',
            border: '2px dashed #dee2e6',
            borderRadius: '8px',
            textAlign: 'center',
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            color: '#6c757d',
          }}
        >
          <h3 style={{ margin: '0 0 10px 0', color: '#dc3545' }}>Map Error</h3>
          <p style={{ margin: '5px 0' }}>
            Something went wrong while loading the map.
          </p>
          {this.props.showDetails && (
            <details style={{ margin: '10px 0', textAlign: 'left' }}>
              <summary>Error Details</summary>
              <p style={{ fontSize: '12px', color: '#495057' }}>
                Check the browser console for detailed error information.
              </p>
            </details>
          )}
          <button
            onClick={this.handleRetry}
            style={{
              padding: '8px 16px',
              background: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
              marginTop: '10px',
            }}
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

MapErrorBoundary.propTypes = {
  children: PropTypes.node.isRequired,
  showDetails: PropTypes.bool,
};

MapErrorBoundary.defaultProps = {
  showDetails: false,
};

export default MapErrorBoundary;
