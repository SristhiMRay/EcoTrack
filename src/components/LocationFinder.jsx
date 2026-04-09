import React, { useState, useMemo } from 'react';
import { LOCATION_DATA, CATEGORIES, FLOORS, getClosestLocations } from '../data/locationData';
import './LocationFinder.css';

export default function LocationFinder() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFloor, setSelectedFloor] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [viewType, setViewType] = useState('all'); // 'all', 'closest', 'by-floor'

  // Filter and search logic
  const filteredLocations = useMemo(() => {
    let results = LOCATION_DATA;

    // Filter by view type
    if (viewType === 'closest') {
      results = getClosestLocations(5);
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      results = results.filter(loc => loc.category === selectedCategory);
    }

    // Filter by floor
    if (selectedFloor !== 'all') {
      results = results.filter(loc => loc.floor === selectedFloor);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        loc =>
          loc.areaName.toLowerCase().includes(query) ||
          loc.description.toLowerCase().includes(query) ||
          loc.nearestBin.toLowerCase().includes(query)
      );
    }

    return results.sort((a, b) => a.steps - b.steps);
  }, [searchQuery, selectedCategory, selectedFloor, viewType]);

  // Get statistics
  const stats = {
    total: LOCATION_DATA.length,
    closest: getClosestLocations(1)[0],
    farthest: [...LOCATION_DATA].sort((a, b) => b.steps - a.steps)[0],
  };

  return (
    <div className="location-finder-container">
      {/* Header */}
      <div className="location-finder-header">
        <h2>📍 Campus Dustbin Locator</h2>
        <p>Find the nearest dustbin from any location on campus</p>
      </div>

      {/* Stats Overview */}
      <div className="location-stats">
        <div className="stat-card">
          <span className="stat-icon">📊</span>
          <div className="stat-content">
            <h4>{stats.total}</h4>
            <p>Total Locations</p>
          </div>
        </div>
        <div className="stat-card highlight">
          <span className="stat-icon">✨</span>
          <div className="stat-content">
            <h4>{stats.closest?.steps} steps</h4>
            <p>{stats.closest?.areaName}</p>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <div className="stat-content">
            <h4>{stats.farthest?.steps} steps</h4>
            <p>{stats.farthest?.areaName}</p>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="location-search-section">
        <div className="search-input-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search by area name, room, floor..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="location-search-input"
          />
          {searchQuery && (
            <button
              className="search-clear-btn"
              onClick={() => setSearchQuery('')}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* View Type Toggle */}
      <div className="view-toggle">
        <button
          className={`toggle-btn ${viewType === 'all' ? 'active' : ''}`}
          onClick={() => setViewType('all')}
        >
          📋 All Locations
        </button>
        <button
          className={`toggle-btn ${viewType === 'closest' ? 'active' : ''}`}
          onClick={() => setViewType('closest')}
        >
          ⭐ Top 5 Closest
        </button>
      </div>

      {/* Filters Section */}
      <div className="filters-section">
        {/* Floor Filter */}
        <div className="filter-group">
          <label className="filter-label">🏢 Floor:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${selectedFloor === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedFloor('all')}
            >
              All
            </button>
            {FLOORS.map(floor => (
              <button
                key={floor}
                className={`filter-btn ${selectedFloor === floor ? 'active' : ''}`}
                onClick={() => setSelectedFloor(floor)}
              >
                {floor === 'G' ? 'Ground' : `Floor ${floor}`}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <label className="filter-label">🏷️ Type:</label>
          <div className="filter-buttons">
            <button
              className={`filter-btn ${selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              All Types
            </button>
            {CATEGORIES.map(category => (
              <button
                key={category.id}
                className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
                title={category.name}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Counter */}
      <div className="results-info">
        <p>Showing <strong>{filteredLocations.length}</strong> location{filteredLocations.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Locations List */}
      <div className="locations-list">
        {filteredLocations.length > 0 ? (
          filteredLocations.map((location) => (
            <LocationCard
              key={location.id}
              location={location}
              isSelected={selectedLocation?.id === location.id}
              onSelect={() => setSelectedLocation(location)}
            />
          ))
        ) : (
          <div className="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No locations found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {selectedLocation && (
        <LocationDetailModal
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
        />
      )}
    </div>
  );
}

/**
 * Location Card Component
 */
function LocationCard({ location, isSelected, onSelect }) {
  const getStepsColor = (steps) => {
    if (steps <= 10) return '#10b981'; // green
    if (steps <= 30) return '#fbbf24'; // orange
    return '#ef4444'; // red
  };

  const getStepsLabel = (steps) => {
    if (steps <= 10) return 'Very Close';
    if (steps <= 30) return 'Close';
    if (steps <= 60) return 'Moderate';
    return 'Far';
  };

  return (
    <div
      className={`location-card ${isSelected ? 'selected' : ''} ${
        location.tag ? 'highlighted' : ''
      }`}
      onClick={onSelect}
    >
      {/* Left Badge */}
      <div className="card-badge">{location.icon}</div>

      {/* Main Content */}
      <div className="card-content">
        <div className="card-header">
          <h3>{location.areaName}</h3>
          {location.tag && <span className="card-tag">{location.tag}</span>}
        </div>

        <p className="card-description">{location.description}</p>

        {/* Steps Visualization */}
        <div className="steps-display">
          <div className="steps-info">
            <span className="steps-number">{location.steps}</span>
            <span className="steps-unit">steps</span>
          </div>
          <div className="steps-bar-wrapper">
            <div
              className="steps-bar-fill"
              style={{
                width: `${Math.min((location.steps / 100) * 100, 100)}%`,
                backgroundColor: getStepsColor(location.steps),
              }}
            ></div>
          </div>
          <span className="steps-label">{getStepsLabel(location.steps)}</span>
        </div>

        {/* Floor Info */}
        <div className="card-meta">
          <span className="meta-item">
            🏢 {location.floor === 'G' ? 'Ground Floor' : `Floor ${location.floor}`}
          </span>
          <span className="meta-item">
            🎯 {location.meters}m
          </span>
        </div>
      </div>

      {/* Right Arrow */}
      <div className="card-arrow">→</div>
    </div>
  );
}

/**
 * Location Detail Modal
 */
function LocationDetailModal({ location, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>✕</button>

        {/* Modal Header */}
        <div className="modal-header">
          <span className="modal-icon">{location.icon}</span>
          <h2>{location.areaName}</h2>
        </div>

        {/* Main Details */}
        <div className="modal-details">
          {/* Steps Section */}
          <div className="detail-section">
            <h3>Distance</h3>
            <div className="distance-display">
              <div className="distance-primary">
                <span className="distance-number">{location.steps}</span>
                <span className="distance-unit">steps</span>
              </div>
              <div className="distance-secondary">
                <span className="distance-number">{location.meters}</span>
                <span className="distance-unit">meters</span>
              </div>
            </div>
            <div className="distance-progress">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${Math.min((location.steps / 100) * 100, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Location Details */}
          <div className="detail-section">
            <h3>Location Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">🏢 Floor:</span>
                <span className="detail-value">
                  {location.floor === 'G' ? 'Ground Floor' : `Floor ${location.floor}`}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🏷️ Type:</span>
                <span className="detail-value">{location.category.replace('-', ' ').toUpperCase()}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">🗑️ Nearest Bin:</span>
                <span className="detail-value">{location.nearestBin}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">📍 Location:</span>
                <span className="detail-value">{location.description}</span>
              </div>
            </div>
          </div>

          {/* Direction Info */}
          <div className="detail-section direction-section">
            <h3>📍 How to Get There</h3>
            <div className="direction-box">
              <p>{location.direction}</p>
            </div>
          </div>

          {/* Walking Time */}
          <div className="detail-section">
            <h3>⏱️ Estimated Time</h3>
            <div className="time-display">
              <div className="time-card">
                <span className="time-icon">🚶</span>
                <div className="time-info">
                  <span className="time-label">Walking Time</span>
                  <span className="time-value">~{Math.ceil(location.steps / 2)} seconds</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="modal-actions">
            <button className="action-btn primary" onClick={onClose}>
              Got It! Close
            </button>
            <button className="action-btn secondary" onClick={() => alert('Navigate feature coming soon!')}>
              📍 Get Directions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
