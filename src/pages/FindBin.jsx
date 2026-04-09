import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function FindBin() {
  const { isAuthenticated, addToHistory } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showWasteTypeDialog, setShowWasteTypeDialog] = useState(false);
  const [selectedBin, setSelectedBin] = useState(null);
  const [selectedWasteType, setSelectedWasteType] = useState(null);
  const [isPreSelected, setIsPreSelected] = useState(false);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Set pre-selected location from navigation state if available
  useEffect(() => {
    if (location.state?.preSelectedLocation) {
      setSelectedLocation(location.state.preSelectedLocation);
      setIsPreSelected(true);
    }
  }, [location]);

  const wasteTypes = [
    { id: 1, name: 'Plastic', emoji: '♻️' },
    { id: 2, name: 'Paper', emoji: '📄' },
    { id: 3, name: 'Glass', emoji: '🍾' },
    { id: 4, name: 'Metal', emoji: '🥫' },
    { id: 5, name: 'Organic', emoji: '🍎' },
    { id: 6, name: 'Other', emoji: '🗑️' },
  ];

  const locations = [
    { 
      id: 1, 
      name: 'Main Gate', 
      icon: '📍',
      bins: [
        { id: 'B1', status: 'Ready', capacity: '2/3', steps: '12 steps' },
        { id: 'B2', status: 'Ready', capacity: '1/4', steps: '18 steps' },
      ],
      suggestions: ['Go to Canteen Area', 'Visit Common Room', 'Try Washroom']
    },
    { 
      id: 2, 
      name: 'Canteen Area', 
      icon: '📍',
      bins: [
        { id: 'B3', status: 'Ready', capacity: '3/4', steps: '8 steps' },
        { id: 'B4', status: 'Warning', capacity: '4/4', steps: '15 steps' },
      ],
      suggestions: ['Check Main Gate', 'Visit 1st Floor', 'Go to Common Room']
    },
    { 
      id: 3, 
      name: '1st Floor', 
      icon: '📍',
      bins: [
        { id: 'B5', status: 'Ready', capacity: '1/2', steps: '5 steps' },
      ],
      suggestions: ['Visit 2nd Floor', 'Check Canteen Area', 'Try Common Room']
    },
    { 
      id: 4, 
      name: '2nd Floor', 
      icon: '📍',
      bins: [
        { id: 'B6', status: 'Ready', capacity: '2/4', steps: '10 steps' },
        { id: 'B7', status: 'Ready', capacity: '1/3', steps: '14 steps' },
        { id: 'B8', status: 'Warning', capacity: '3/3', steps: '16 steps' },
      ],
      suggestions: ['Check 1st Floor', 'Try 3rd Floor', 'Visit Washroom']
    },
    { 
      id: 5, 
      name: '3rd Floor', 
      icon: '📍',
      bins: [
        { id: 'B9', status: 'Ready', capacity: '1/4', steps: '7 steps' },
      ],
      suggestions: ['Check 2nd Floor', 'Visit 4th Floor', 'Try Common Room']
    },
    { 
      id: 6, 
      name: '4th Floor', 
      icon: '📍',
      bins: [
        { id: 'B10', status: 'Ready', capacity: '2/3', steps: '9 steps' },
        { id: 'B11', status: 'Ready', capacity: '1/2', steps: '13 steps' },
      ],
      suggestions: ['Check 3rd Floor', 'Visit Washroom', 'Go to Common Room']
    },
  ];

  // Helper function to extract location name from suggestion text
  const extractLocationName = (suggestion) => {
    // Remove common prefixes like "Go to", "Visit", "Check", "Try"
    return suggestion.replace(/^(Go to|Visit|Check|Try)\s+/i, '');
  };

  const handleSuggestionClick = (suggestion) => {
    const locationName = extractLocationName(suggestion);
    const location = locations.find(loc => loc.name === locationName);
    if (location) {
      setSelectedLocation(location.name);
    }
  };

  const handleDoneClick = (bin) => {
    setSelectedBin(bin);
    setShowConfirmDialog(true);
  };

  const handleConfirmation = (completed) => {
    if (completed) {
      // User confirmed they completed the task - show waste type dialog
      setShowConfirmDialog(false);
      setShowWasteTypeDialog(true);
    } else {
      // User indicated there's a problem
      alert('⚠️ We\'re sorry to hear that. Our support team will help you shortly.');
      setShowConfirmDialog(false);
      setSelectedBin(null);
    }
  };

  const handleWasteTypeSelect = (wasteType) => {
    setSelectedWasteType(wasteType);
    // Record the waste disposal in history
    if (selectedBin && selectedLocation) {
      addToHistory(wasteType, selectedLocation, selectedBin.id);
    }
    // Redirect to dashboard after waste type selection
    setShowWasteTypeDialog(false);
    navigate('/dashboard');
  };

  const currentLocation = locations.find(loc => loc.name === selectedLocation);

  return (
    <section id="locator" className="hero find-bin-selector">
      <div className="hero-wrapper find-bin-wrapper" style={isPreSelected ? { gridTemplateColumns: '1fr' } : {}}>
        {!isPreSelected && (
          <div className="location-selector">
            <h2 className="location-title">Select Your Location</h2>
            <div className="locations-list">
              {locations.map((location) => (
                <button
                  key={location.id}
                  className={`location-item ${selectedLocation === location.name ? 'active' : ''}`}
                  onClick={() => setSelectedLocation(location.name)}
                >
                  <span className="location-icon">{location.icon}</span>
                  <span className="location-name">{location.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="map-preview-container">
          {selectedLocation ? (
            <div className="bins-result-container">
              <div className="result-header">
                <h3>{selectedLocation}</h3>
                <p className="bins-count">{currentLocation?.bins.length} bin{currentLocation?.bins.length !== 1 ? 's' : ''} available here</p>
              </div>

              <div className="bins-grid">
                {currentLocation?.bins.map((bin) => (
                  <div key={bin.id} className="bin-result-card">
                    <div className="bin-card-top">
                      <div className="bin-id-badge">{bin.id}</div>
                      <div className={`bin-status-badge ${bin.status === 'Warning' ? 'warning' : 'ready'}`}>
                        {bin.status === 'Warning' ? '⚠️ Full' : '✓ Available'}
                      </div>
                    </div>

                    <div className="bin-capacity-info">
                      <p className="capacity-label">Capacity</p>
                      <p className="capacity-value">{bin.capacity}</p>
                      <div className="capacity-bar">
                        <div className="capacity-fill" style={{ width: `${(parseInt(bin.capacity.split('/')[0]) / parseInt(bin.capacity.split('/')[1])) * 100}%` }}></div>
                      </div>
                    </div>

                    <div className="bin-distance-info">
                      <div className="distance-icon">📍</div>
                      <div className="distance-text">
                        <p className="distance-label">Distance</p>
                        <p className="distance-value">{bin.steps}</p>
                      </div>
                    </div>

                    <button className="navigate-btn-bin" onClick={() => handleDoneClick(bin)}>Done ✓</button>
                  </div>
                ))}
              </div>

              {currentLocation?.suggestions && (
                <div className="suggestions-section-new">
                  <p className="suggestions-label">💡 Try nearby areas:</p>
                  <div className="suggestions-list-new">
                    {currentLocation.suggestions.map((suggestion, idx) => (
                      <button 
                        key={idx} 
                        className="suggestion-tag"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-state-message">
              <p className="empty-state-icon">📍</p>
              <p className="empty-state-title">Where are you right now?</p>
              <p className="empty-state-subtitle">Select your location from the list to find nearby bins</p>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="confirm-dialog-overlay">
          <div className="confirm-dialog-box">
            <div className="confirm-dialog-header">
              <h3>Verify Your Action</h3>
              <button 
                className="confirm-dialog-close" 
                onClick={() => setShowConfirmDialog(false)}
              >
                ✕
              </button>
            </div>

            <div className="confirm-dialog-content">
              <p>For bin <strong>{selectedBin?.id}</strong> at <strong>{selectedLocation}</strong></p>
              <p className="dialog-question">Did you successfully dispose of the waste?</p>
            </div>

            <div className="confirm-dialog-actions">
              <button 
                className="btn-success"
                onClick={() => handleConfirmation(true)}
              >
                ✓ Yes, I did it
              </button>
              <button 
                className="btn-warning"
                onClick={() => handleConfirmation(false)}
              >
                ⚠️ No, there's a problem
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Waste Type Selection Dialog */}
      {showWasteTypeDialog && (
        <div className="confirm-dialog-overlay">
          <div className="confirm-dialog-box">
            <div className="confirm-dialog-header">
              <h3>What Did You Dispose?</h3>
              <button 
                className="confirm-dialog-close" 
                onClick={() => setShowWasteTypeDialog(false)}
              >
                ✕
              </button>
            </div>

            <div className="confirm-dialog-content" style={{ paddingBottom: '16px' }}>
              <p style={{ marginBottom: '20px' }}>Please select the type of waste you disposed:</p>
            </div>

            <div style={{ padding: '0 24px 24px 24px' }}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
              }}>
                {wasteTypes.map((wasteType) => (
                  <button
                    key={wasteType.id}
                    onClick={() => handleWasteTypeSelect(wasteType.name)}
                    style={{
                      padding: '16px',
                      background: 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.04) 100%)',
                      border: '2px solid rgba(5, 150, 105, 0.2)',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1f2937',
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(5, 150, 105, 0.15) 0%, rgba(10, 180, 150, 0.1) 100%)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 6px 16px rgba(5, 150, 105, 0.2)';
                      e.currentTarget.style.borderColor = 'rgba(5, 150, 105, 0.4)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, rgba(5, 150, 105, 0.08) 0%, rgba(10, 180, 150, 0.04) 100%)';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                      e.currentTarget.style.borderColor = 'rgba(5, 150, 105, 0.2)';
                    }}
                  >
                    <span style={{ fontSize: '28px' }}>{wasteType.emoji}</span>
                    <span>{wasteType.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
