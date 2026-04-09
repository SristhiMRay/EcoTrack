import { getDistance, getPreciseDistance } from 'geolib';

/**
 * Get user's current location using Geolocation API
 * @returns {Promise} Resolves with {latitude, longitude} or rejects with error
 */
export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by your browser'));
      return;
    }

    const options = {
      enableHighAccuracy: true, // More accurate but uses more battery
      timeout: 10000, // 10 seconds
      maximumAge: 0, // Always fetch fresh location
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: position.timestamp,
        });
      },
      (error) => {
        let message = 'Unable to get your location';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            message = 'Location permission denied. Please allow access to location in settings.';
            break;
          case error.POSITION_UNAVAILABLE:
            message = 'Location information is unavailable.';
            break;
          case error.TIMEOUT:
            message = 'Location request timed out.';
            break;
          default:
            message = 'An unknown error occurred while getting location.';
        }
        
        reject(new Error(message));
      },
      options
    );
  });
};

/**
 * Watch user's location in real-time
 * @param {Function} onSuccess - Callback with location data
 * @param {Function} onError - Callback with error message
 * @returns {number} Watch ID (use to clear watch)
 */
export const watchUserLocation = (onSuccess, onError) => {
  if (!navigator.geolocation) {
    onError('Geolocation is not supported by your browser');
    return null;
  }

  const options = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0,
  };

  return navigator.geolocation.watchPosition(
    (position) => {
      onSuccess({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: position.timestamp,
      });
    },
    (error) => {
      let message = 'Error watching location';
      
      switch (error.code) {
        case error.PERMISSION_DENIED:
          message = 'Location permission denied.';
          break;
        case error.POSITION_UNAVAILABLE:
          message = 'Location information is unavailable.';
          break;
        case error.TIMEOUT:
          message = 'Location request timed out.';
          break;
        default:
          message = 'An unknown error occurred.';
      }
      
      onError(message);
    },
    options
  );
};

/**
 * Calculate distance between two geographic points
 * @param {number} lat1 - User latitude
 * @param {number} lng1 - User longitude
 * @param {number} lat2 - Dustbin latitude
 * @param {number} lng2 - Dustbin longitude
 * @returns {number} Distance in meters
 */
export const calculateDistance = (lat1, lng1, lat2, lng2) => {
  const distance = getDistance(
    { latitude: lat1, longitude: lng1 },
    { latitude: lat2, longitude: lng2 }
  );
  return distance; // Returns distance in meters
};

/**
 * Calculate more precise distance (slower but more accurate)
 * @param {number} lat1 - User latitude
 * @param {number} lng1 - User longitude
 * @param {number} lat2 - Dustbin latitude
 * @param {number} lng2 - Dustbin longitude
 * @returns {number} Distance in meters
 */
export const calculatePreciseDistance = (lat1, lng1, lat2, lng2) => {
  const distance = getPreciseDistance(
    { latitude: lat1, longitude: lng1 },
    { latitude: lat2, longitude: lng2 }
  );
  return distance;
};

/**
 * Convert meters to steps (1 step ≈ 0.75 meters)
 * This can be customized based on average human stride
 * @param {number} meters - Distance in meters
 * @returns {number} Number of steps
 */
export const metersToSteps = (meters) => {
  const STEP_LENGTH = 0.75; // meters per step
  return Math.round(meters / STEP_LENGTH);
};

/**
 * Find nearest dustbin from a list
 * @param {number} userLat - User latitude
 * @param {number} userLng - User longitude
 * @param {Array} dustbins - Array of dustbin objects with lat/lng
 * @returns {Object} Nearest dustbin with distance info
 */
export const findNearestDustbin = (userLat, userLng, dustbins) => {
  if (!dustbins || dustbins.length === 0) {
    return null;
  }

  let nearestBin = null;
  let minDistance = Infinity;

  dustbins.forEach((bin) => {
    const distance = calculateDistance(
      userLat,
      userLng,
      bin.latitude,
      bin.longitude
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearestBin = {
        ...bin,
        distanceMeters: Math.round(distance),
        distanceSteps: metersToSteps(distance),
      };
    }
  });

  return nearestBin;
};

/**
 * Find multiple nearest dustbins
 * @param {number} userLat - User latitude
 * @param {number} userLng - User longitude
 * @param {Array} dustbins - Array of dustbin objects
 * @param {number} count - Number of bins to return (default: 5)
 * @returns {Array} Array of dustbins sorted by distance
 */
export const findNearestDustbins = (userLat, userLng, dustbins, count = 5) => {
  if (!dustbins || dustbins.length === 0) {
    return [];
  }

  const binsWithDistance = dustbins.map((bin) => {
    const distance = calculateDistance(
      userLat,
      userLng,
      bin.latitude,
      bin.longitude
    );

    return {
      ...bin,
      distanceMeters: Math.round(distance),
      distanceSteps: metersToSteps(distance),
    };
  });

  // Sort by distance and return only the requested count
  return binsWithDistance
    .sort((a, b) => a.distanceMeters - b.distanceMeters)
    .slice(0, count);
};

/**
 * Format distance for display
 * @param {number} meters - Distance in meters
 * @returns {string} Formatted distance string
 */
export const formatDistance = (meters) => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(2)} km`;
  }
  return `${meters} m`;
};

/**
 * Clear geolocation watch
 * @param {number} watchId - Watch ID returned from watchUserLocation
 */
export const clearLocationWatch = (watchId) => {
  if (watchId && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
  }
};
