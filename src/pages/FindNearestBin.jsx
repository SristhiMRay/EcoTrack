import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function FindNearestBin() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Campus locations list
  const locations = [
    { id: 1, name: 'Main Gate', icon: '📍' },
    { id: 2, name: 'Canteen Area', icon: '📍' },
    { id: 3, name: '1st Floor', icon: '📍' },
    { id: 4, name: '2nd Floor', icon: '📍' },
    { id: 5, name: '3rd Floor', icon: '📍' },
    { id: 6, name: '4th Floor', icon: '📍' },
  ];

  const handleLocationSelect = (locationName) => {
    // Navigate to Find Bin page with location pre-selected
    navigate('/find-bin', { state: { preSelectedLocation: locationName } });
  };

  return (
    <section id="locator" className="hero find-bin-selector">
      <div className="hero-wrapper find-bin-wrapper">
        <div className="location-selector">
          <h2 className="location-title">Where are you on campus?</h2>
          <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px', marginBottom: '24px' }}>
            Select your location to find nearby waste bins
          </p>
          <div className="locations-list">
            {locations.map((location) => (
              <button
                key={location.id}
                className="location-item"
                onClick={() => handleLocationSelect(location.name)}
                style={{
                  width: '100%',
                  padding: '16px 20px',
                  marginBottom: '12px',
                  background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.04) 100%)',
                  border: '2px solid rgba(5, 150, 105, 0.2)',
                  borderRadius: '12px',
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#1f2937',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.3s ease',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(5, 150, 105, 0.15) 0%, rgba(10, 180, 150, 0.1) 100%)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(5, 150, 105, 0.15)';
                  e.currentTarget.style.borderColor = 'rgba(5, 150, 105, 0.4)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.04) 100%)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = 'rgba(5, 150, 105, 0.2)';
                }}
              >
                <span style={{ fontSize: '24px' }}>{location.icon}</span>
                <span>{location.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="map-preview-container">
          <div className="empty-state-message">
            <p className="empty-state-icon">🗺️</p>
            <p className="empty-state-title">Select Your Campus Location</p>
            <p className="empty-state-subtitle">Choose where you are right now to find the nearest waste bins</p>
          </div>
        </div>
      </div>
    </section>
  );
}
