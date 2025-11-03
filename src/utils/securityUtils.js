// Security utilities for validating environment variables and tokens

/**
 * Validates a Mapbox access token format
 * @param {string} token - The Mapbox access token to validate
 * @returns {boolean} - True if token format is valid
 */
export const validateMapboxToken = token => {
  if (!token || typeof token !== 'string') {
    return false;
  }

  // Mapbox tokens start with 'pk.' for public tokens or 'sk.' for secret tokens
  // They should be long enough and contain only valid characters
  const tokenPattern = /^pk\.[a-zA-Z0-9_-]{80,}$/;
  return tokenPattern.test(token);
};

/**
 * Sanitizes error messages to prevent information leakage
 * @param {Error} error - The error object
 * @returns {string} - Sanitized error message
 */
export const sanitizeErrorMessage = error => {
  if (!error) return 'An unknown error occurred';

  // Remove sensitive information from error messages
  let message = error.message || error.toString();

  // Remove potential file paths, tokens, or sensitive data
  message = message.replace(/\/[^\s]+/g, '[PATH]');
  message = message.replace(/pk\.[a-zA-Z0-9_-]+/g, '[MAPBOX_TOKEN]');
  message = message.replace(/sk\.[a-zA-Z0-9_-]+/g, '[SECRET_TOKEN]');

  return message;
};

/**
 * Validates environment configuration
 * @returns {Object} - Validation results with warnings and errors
 */
export const validateEnvironment = () => {
  const results = {
    errors: [],
    warnings: [],
    isValid: true,
  };

  const mapboxToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

  if (!mapboxToken) {
    results.errors.push('VITE_MAPBOX_ACCESS_TOKEN is not set');
    results.isValid = false;
  } else if (!validateMapboxToken(mapboxToken)) {
    results.errors.push('VITE_MAPBOX_ACCESS_TOKEN appears to be invalid');
    results.isValid = false;
  }

  // Check if running in production with development settings
  if (import.meta.env.PROD) {
    if (mapboxToken && mapboxToken.includes('pk.')) {
      results.warnings.push(
        'Using public Mapbox token in production. Consider using a restricted token.'
      );
    }
  }

  return results;
};
