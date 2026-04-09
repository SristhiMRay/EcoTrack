import React, { useState } from 'react';
import areaLocationData from '../data/areaLocationData.json';
import './AreaDustbinLocator.css';

export default function AreaDustbinLocator() {
  const [selectedArea, setSelectedArea] = useState(null);
  const { areas } = areaLocationData;

  React.useEffect(() => {
    if (!selectedArea && areas.length > 0) {
      setSelectedArea(areas[0].id);
    }
  }, []);

  const currentArea = areas.find((area) => area.id === selectedArea);

  const getStepColor = (steps) => {
    if (steps <= 5) return 'close';
    if (steps <= 15) return 'moderate';
    return 'far';
  };

  const getDistanceLabel = (steps) => {
    if (steps <= 5) return '✓ Very Close';
    if (steps <= 15) return '◐ Moderate';
    return '● Far';
  };

  return (
    <div className="area-locator-container">
      <div className="area-locator-wrapper">
        {/* Header */}
        <div className="area-locator-header">
          <h1>📍 Campus Dustbin Locator</h1>
          <p>Click on an area to see all nearby dustbins with step-by-step distance</p>
        </div>

        {/* Area Selector */}
        <div className="area-selector-section">
          <h2>Select an Area:</h2>
          <div className="area-selector-grid">
            {areas.map((area) => (
              <button
                key={area.id}
                onClick={() => setSelectedArea(area.id)}
                className={`area-button ${selectedArea === area.id ? 'active' : ''}`}
              >
                <span className="area-icon">{area.icon}</span>
                <span className="area-name">{area.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Area Details */}
        {currentArea && (
          <div className="area-details-container">
            {/* Area Header */}
            <div className="area-header-card">
              <span className="area-header-icon">{currentArea.icon}</span>
              <div className="area-header-content">
                <h2>{currentArea.name}</h2>
                <p>{currentArea.description}</p>
              </div>
            </div>

            {/* Dustbins List */}
            <div className="dustbins-section">
              <h3>🗑️ Dustbins in this area ({currentArea.dustbins.length})</h3>

              <div className="dustbins-grid">
                {currentArea.dustbins.map((dustbin, index) => (
                  <div
                    key={dustbin.id}
                    className={`dustbin-card ${getStepColor(dustbin.steps)}`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Card Header */}
                    <div className="card-header">
                      <span className="dustbin-number">#{index + 1}</span>
                      <span className="dustbin-icon">🗑️</span>
                    </div>

                    {/* Card Content */}
                    <h4 className="dustbin-location">{dustbin.location}</h4>
                    <p className="dustbin-description">{dustbin.description}</p>

                    {/* Steps Display */}
                    <div className="steps-display-box">
                      <div className="distance-header">
                        <span>Distance</span>
                        <span className={`distance-badge ${getStepColor(dustbin.steps)}`}>
                          {getDistanceLabel(dustbin.steps)}
                        </span>
                      </div>

                      {/* Big Steps Number */}
                      <div className="steps-number">
                        <span className="steps-count">{dustbin.steps}</span>
                        <p>steps</p>
                      </div>

                      {/* Progress Bar */}
                      <div className="steps-progress-bar">
                        <div
                          className={`progress-fill ${getStepColor(dustbin.steps)}`}
                          style={{
                            width: `${Math.min((dustbin.steps / 100) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>

                      {/* Meters */}
                      <p className="meters-info">≈ {dustbin.meters}m</p>
                    </div>

                    {/* Action Button */}
                    <button className="get-directions-btn">
                      Get Directions
                    </button>
                  </div>
                ))}
              </div>

              {/* Summary Stats */}
              <div className="area-summary-section">
                <h4>📊 Area Summary</h4>
                <div className="summary-stats-grid">
                  <div className="summary-stat-box total">
                    <p className="stat-number">{currentArea.dustbins.length}</p>
                    <p className="stat-label">Total Dustbins</p>
                  </div>
                  <div className="summary-stat-box closest">
                    <p className="stat-number">
                      {Math.min(...currentArea.dustbins.map((d) => d.steps))}
                    </p>
                    <p className="stat-label">Closest (steps)</p>
                  </div>
                  <div className="summary-stat-box farthest">
                    <p className="stat-number">
                      {Math.max(...currentArea.dustbins.map((d) => d.steps))}
                    </p>
                    <p className="stat-label">Farthest (steps)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
