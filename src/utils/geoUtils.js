// Utility functions for geographic calculations and data processing

// Convert degrees to radians
export const toRadians = degrees => {
  return degrees * (Math.PI / 180);
};

// Convert radians to degrees
export const toDegrees = radians => {
  return radians * (180 / Math.PI);
};

// Calculate distance between two geographic points using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};

// Format coordinates for display
export const formatCoordinates = (lat, lng, precision = 4) => {
  return {
    lat: parseFloat(lat.toFixed(precision)),
    lng: parseFloat(lng.toFixed(precision)),
  };
};

// Validate coordinate bounds
export const isValidCoordinate = (lat, lng) => {
  return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
};

// Generate random coordinates within bounds
export const generateRandomCoordinate = bounds => {
  const { north, south, east, west } = bounds;
  const lat = Math.random() * (north - south) + south;
  const lng = Math.random() * (east - west) + west;
  return { lat, lng };
};
