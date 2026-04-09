import React, { useState, useEffect } from 'react';
import {
  getUserLocation,
  watchUserLocation,
  findNearestDustbin,
  findNearestDustbins,
  clearLocationWatch,
} from '../utils/geolocationUtils';
import { DUSTBINS } from '../data/dusbins';
import './NearestBinTracker.css';

export default function NearestBinTracker() {
  const [userLocation, setUserLocation] = useState(null);
  const [nearestBin, setNearestBin] = useState(null);
  const [nearbyBins, setNearbyBins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [watchId, setWatchId] = useState(null);
  const [showNearby, setShowNearby] = useState(false);
  const [trackingActive, setTrackingActive] = useState(true);

  // Initialize location tracking on component mount
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    initializeLocation();

    // Cleanup on unmount
    return () => {
      if (watchId) {
        clearLocationWatch(watchId);
      }
    };
  }, []);

  // Calculate nearest bin when user location changes
  useEffect(() => {
    if (userLocation) {
      const nearest = findNearestDustbin(
        userLocation.latitude,
        userLocation.longitude,
        DUSTBINS
      );
      setNearestBin(nearest);

      const nearby = findNearestDustbins(
        userLocation.latitude,
        userLocation.longitude,
        DUSTBINS,
        5
      );
      setNearbyBins(nearby);
    }
  }, [userLocation]);

  const initializeLocation = async () => {
    setLoading(true);
    setError(null);

    try {
      // Get initial location
      const location = await getUserLocation();
      setUserLocation(location);

      // Set up continuous location watching if tracking is active
      if (trackingActive) {
        const id = watchUserLocation(
          (location) => {
            setUserLocation(location);
          },
          (errorMsg) => {
            setError(errorMsg);
          }
        );
        setWatchId(id);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleTracking = () => {
    setTrackingActive(!trackingActive);

    if (trackingActive && watchId) {
      // Stop tracking
      clearLocationWatch(watchId);
      setWatchId(null);
    } else {
      // Start tracking
      initializeLocation();
    }
  };

  const refreshLocation = async () => {
    setLoading(true);
    try {
      const location = await getUserLocation();
      setUserLocation(location);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="nearest-bin-tracker">
      {/* Header */}
      <div className="tracker-header">
        <h2>🗑️ Find Nearest Bin</h2>
        <p>Real-time distance to your closest dustbin</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="tracker-alert tracker-alert-error">
          <span>⚠️</span>
          <div>
            <strong>Location Error</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && !nearestBin && (
        <div className="tracker-loading">
          <div className="spinner"></div>
          <p>Finding your location...</p>
        </div>
      )}

      {/* Main Distance Card */}
      {nearestBin && !loading && (
        <div className="distance-card">
          <div className="distance-card-content">
            <div className="bin-icon">🗑️</div>
            <div className="distance-info">
              <h3>{nearestBin.name}</h3>
              <div className="distance-display">
                <div className="distance-primary">
                  <span className="steps">{nearestBin.distanceSteps}</span>
                  <span className="steps-label">steps away</span>
                </div>
                <div className="distance-secondary">
                  <span className="meters">{nearestBin.distanceMeters}</span>
                  <span className="meters-label">meters</span>
                </div>
              </div>
              <div className="bin-details">
                <span className="bin-type">📌 {nearestBin.type}</span>
                <span className="bin-capacity">💾 {nearestBin.capacity}% capacity</span>
              </div>
            </div>
          </div>

          {/* Capacity Bar */}
          <div className="capacity-bar">
            <div className="capacity-fill" style={{ width: `${nearestBin.capacity}%` }}></div>
          </div>
        </div>
      )}

      {/* User Location Info */}
      {userLocation && (
        <div className="location-info">
          <details className="location-details">
            <summary>📍 Your Location Details</summary>
            <div className="location-content">
              <p>
                <strong>Latitude:</strong> {userLocation.latitude.toFixed(6)}
              </p>
              <p>
                <strong>Longitude:</strong> {userLocation.longitude.toFixed(6)}
              </p>
              <p>
                <strong>Accuracy:</strong> ±{Math.round(userLocation.accuracy)} meters
              </p>
              {userLocation.timestamp && (
                <p>
                  <strong>Last Updated:</strong>{' '}
                  {new Date(userLocation.timestamp).toLocaleTimeString()}
                </p>
              )}
            </div>
          </details>
        </div>
      )}

      {/* Nearby Bins Section */}
      {nearbyBins.length > 0 && (
        <div className="nearby-bins-section">
          <button
            className="nearby-bins-toggle"
            onClick={() => setShowNearby(!showNearby)}
          >
            {showNearby ? '▼' : '▶'} Nearby Bins ({nearbyBins.length})
          </button>

          {showNearby && (
            <div className="nearby-bins-list">
              {nearbyBins.map((bin, index) => (
                <div key={bin.id} className="nearby-bin-item">
                  <div className="nearby-bin-rank">#{index + 1}</div>
                  <div className="nearby-bin-info">
                    <h4>{bin.name}</h4>
                    <p>{bin.type}</p>
                  </div>
                  <div className="nearby-bin-distance">
                    <div className="nearby-steps">{bin.distanceSteps} steps</div>
                    <div className="nearby-meters">{formatDistance(bin.distanceMeters)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Control Buttons */}
      <div className="tracker-controls">
        <button
          className="btn-refresh"
          onClick={refreshLocation}
          disabled={loading}
        >
          {loading ? '⟳ Updating...' : '⟳ Refresh'}
        </button>

        <button
          className={`btn-tracking ${trackingActive ? 'active' : 'inactive'}`}
          onClick={toggleTracking}
        >
          {trackingActive ? '✓ Real-time Tracking' : '✗ Tracking Off'}
        </button>
      </div>

      {/* Info Box */}
      <div className="tracker-info">
        <h4>ℹ️ How it works</h4>
        <ul>
          <li>
            <strong>Steps:</strong> Calculated based on 0.75m per step (average human stride)
          </li>
          <li>
            <strong>Real-time:</strong> Location updates continuously as you move
          </li>
          <li>
            <strong>Accuracy:</strong> Shows your location margin of error
          </li>
          <li>
            <strong>Nearby Bins:</strong> Displays 5 closest dustbins sorted by distance
          </li>
        </ul>
      </div>

      {/* No Location Permission */}
      {error && error.includes('permission denied') && (
        <div className="tracker-alert tracker-alert-warning">
          <span>🔒</span>
          <div>
            <strong>Location Permission Required</strong>
            <p>
              Please enable location permission in your browser settings to use this feature.
            </p>
            <ol>
              <li>Click the location icon in your browser address bar</li>
              <li>Select "Allow" for location access</li>
              <li>Refresh this page</li>
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
