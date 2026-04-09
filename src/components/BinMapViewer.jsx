import React, { useState, useEffect, useRef } from 'react';
import { findNearestDustbins } from '../utils/geolocationUtils';
import { DUSTBINS } from '../data/dusbins';

/**
 * Advanced Map Component using Leaflet
 * Before using this component, install Leaflet:
 * npm install leaflet
 * npm install leaflet-react (optional, or use raw leaflet)
 */

export default function BinMapViewer({ userLocation }) {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [nearbyBins, setNearbyBins] = useState([]);

  // Initialize map when location is available
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!userLocation || !window.L) {
      return; // Leaflet not loaded
    }

    if (!mapRef.current) return;

    // Calculate nearby bins
    const nearby = findNearestDustbins(
      userLocation.latitude,
      userLocation.longitude,
      DUSTBINS,
      10
    );
    setNearbyBins(nearby);

    // Initialize map (Leaflet example)
    if (!map) {
      try {
        const mapInstance = window.L.map(mapRef.current).setView(
          [userLocation.latitude, userLocation.longitude],
          16
        );

        // Add tile layer
        window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution:
            '© OpenStreetMap contributors',
          maxZoom: 19,
        }).addTo(mapInstance);

        // Add user marker
        window.L.marker([userLocation.latitude, userLocation.longitude], {
          title: 'Your Location',
        })
          .bindPopup('📍 You are here')
          .addTo(mapInstance);

        // Add dustbin markers
        nearby.forEach((bin) => {
          window.L.marker([bin.latitude, bin.longitude], {
            title: bin.name,
          })
            .bindPopup(
              `<div style="font-size: 12px;">
                <strong>${bin.name}</strong><br>
                ${bin.type}<br>
                ${bin.distanceSteps} steps away
              </div>`
            )
            .addTo(mapInstance);
        });

        setMap(mapInstance);
      } catch (err) {
        console.error('Error initializing map:', err);
      }
    } else {
      // Update map view
      map.setView([userLocation.latitude, userLocation.longitude], 16);
    }
  }, [userLocation, map]);

  if (!window.L) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#fef3c7', borderRadius: '8px' }}>
        <p>
          📍 <strong>Leaflet Not Loaded</strong>
        </p>
        <p>
          To use the map feature, install Leaflet: <code>npm install leaflet</code>
        </p>
      </div>
    );
  }

  return (
    <div className="bin-map-viewer">
      <div ref={mapRef} className="map-container"></div>
      {nearbyBins.length > 0 && (
        <div className="map-legend">
          <h4>Nearby Bins</h4>
          <div>
            {nearbyBins.slice(0, 5).map((bin, index) => (
              <div key={bin.id} style={{ fontSize: '12px', marginBottom: '6px' }}>
                <span
                  style={{
                    display: 'inline-block',
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: index === 0 ? 'red' : 'green',
                    marginRight: '6px',
                  }}
                ></span>
                {bin.name} - {bin.distanceSteps} steps
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Usage in your main component:
 *
 * import BinMapViewer from './BinMapViewer';
 *
 * // In your component:
 * <BinMapViewer userLocation={userLocation} />
 *
 * // And add to index.html or main.jsx:
 * <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
 * <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
 */
