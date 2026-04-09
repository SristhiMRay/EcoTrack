# EcoTrack Distance Tracking Feature

## Overview
This feature tracks a user's location and calculates the distance to the nearest dustbin in **steps and meters**. It provides real-time updates and can display multiple nearby bins.

---

## 📦 Installation

### 1. Install Required Dependency
```bash
npm install geolib
```

This library provides accurate distance calculations using the Haversine formula.

### 2. Optional: Install Leaflet for Maps
```bash
npm install leaflet
```

Then add to `index.html`:
```html
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

---

## 🗂️ File Structure

```
src/
├── components/
│   ├── NearestBinTracker.jsx      # Main component
│   ├── NearestBinTracker.css      # Styling
│   └── BinMapViewer.jsx           # Optional map component
├── utils/
│   └── geolocationUtils.js        # Utility functions
└── data/
    └── dusbins.js                # Dustbin dataset
```

---

## 🚀 Quick Start

### 1. Import and Use in Your Component

```jsx
import NearestBinTracker from './components/NearestBinTracker';

export default function Home() {
  return (
    <div>
      <h1>Welcome to EcoTrack</h1>
      <NearestBinTracker />
    </div>
  );
}
```

### 2. Add to Your App Routes
```jsx
import NearestBinTracker from './components/NearestBinTracker';

// In your JSX:
<Route path="/find-bins" element={<NearestBinTracker />} />
```

---

## 🔧 Core Utility Functions

All functions are in `src/utils/geolocationUtils.js`

### Getting User Location

**One-time location fetch:**
```javascript
import { getUserLocation } from '../utils/geolocationUtils';

const location = await getUserLocation();
// Returns: { latitude, longitude, accuracy, timestamp }
```

**Real-time location tracking:**
```javascript
import { watchUserLocation, clearLocationWatch } from '../utils/geolocationUtils';

const watchId = watchUserLocation(
  (location) => {
    console.log('Updated location:', location);
  },
  (error) => {
    console.error('Location error:', error);
  }
);

// Stop watching
clearLocationWatch(watchId);
```

### Finding Nearest Dustbins

**Single nearest bin:**
```javascript
import { findNearestDustbin } from '../utils/geolocationUtils';
import { DUSTBINS } from '../data/dusbins';

const nearest = findNearestDustbin(
  userLat,
  userLng,
  DUSTBINS
);

// Returns:
// {
//   id: 1,
//   name: 'Library Hub',
//   latitude: 40.7128,
//   longitude: -74.0060,
//   type: 'recyclable',
//   capacity: 75,
//   distanceMeters: 245,
//   distanceSteps: 327
// }
```

**Multiple nearby bins:**
```javascript
import { findNearestDustbins } from '../utils/geolocationUtils';

const nearby = findNearestDustbins(
  userLat,
  userLng,
  DUSTBINS,
  5  // Get 5 nearest bins
);

// Returns array sorted by distance
```

### Distance Calculation

**Calculate distance between two points:**
```javascript
import { calculateDistance } from '../utils/geolocationUtils';

const distanceMeters = calculateDistance(
  40.7128,  // user lat
  -74.0060, // user lng
  40.7150,  // bin lat
  -74.0065  // bin lng
);
// Returns: 2450 (meters)
```

**Convert meters to steps:**
```javascript
import { metersToSteps } from '../utils/geolocationUtils';

const steps = metersToSteps(245);
// Returns: 327 steps (assuming 0.75m per step)
```

**Format distance for display:**
```javascript
import { formatDistance } from '../utils/geolocationUtils';

formatDistance(245);   // "245 m"
formatDistance(1500);  // "1.50 km"
```

---

## 📍 Dustbin Dataset

Located in `src/data/dusbins.js`

### Default Structure
```javascript
{
  id: 1,
  name: 'Library Hub',
  latitude: 40.7128,
  longitude: -74.0060,
  type: 'recyclable',      // 'general', 'recyclable', 'organic'
  capacity: 75              // 0-100%
}
```

### Update with Your Data

Replace coordinates with your actual campus locations:

```javascript
export const DUSTBINS = [
  {
    id: 1,
    name: 'Your Building Name',
    latitude: 40.7140,   // Your latitude
    longitude: -74.0055, // Your longitude
    type: 'general',
    capacity: 75,
  },
  // ... more bins
];
```

### Add Dynamic Bins
```javascript
import { DUSTBINS } from '../data/dusbins';

// Add a new bin
DUSTBINS.push({
  id: 9,
  name: 'New Location',
  latitude: 40.7142,
  longitude: -74.0063,
  type: 'recyclable',
  capacity: 50,
});
```

---

## 🎨 Component Features

### NearestBinTracker Component

**Features delivered:**
- ✅ Real-time location tracking
- ✅ Nearest dustbin display (in steps and meters)
- ✅ List of 5 nearby bins
- ✅ Capacity indicator
- ✅ Accuracy information
- ✅ Toggle real-time tracking on/off
- ✅ Manual refresh button
- ✅ Graceful error handling
- ✅ Mobile-responsive design

### Display Modes

1. **Main Distance Card**
   - Shows nearest bin name
   - Large step count display
   - Distance in meters
   - Bin type and capacity
   - Capacity bar visualization

2. **Nearby Bins List**
   - Expandable/collapsible section
   - Shows top 5 nearest bins
   - Sorted by distance
   - Step and meter display for each

3. **Location Details**
   - Latitude/Longitude
   - GPS accuracy (±X meters)
   - Last update timestamp

---

## 🧮 How Distance Calculation Works

### The Haversine Formula
Uses `geolib` library which implements the Haversine formula:
- Calculates great-circle distance between two points on Earth
- Accounts for Earth's curvature
- Returns distance in meters
- Accuracy: ±0.5% for typical distances

### Step Conversion
```
Steps = Distance (meters) / 0.75
```

**Why 0.75m per step?**
- Average adult stride: 0.6-0.8m
- Average walking speed: 1.4 m/s (84 m/min)
- 0.75m is a reasonable middle ground

**Customize step length:**
Edit the `STEP_LENGTH` constant in `geolocationUtils.js`:
```javascript
const STEP_LENGTH = 0.75; // Change this value
```

---

## 🔐 Geolocation Permissions

### Browser Permissions
The app requests location access via browser prompt. Users must allow:
- Desktop: Usually automatic after first prompt
- Mobile: Requires app permission in OS settings

### Error Handling
The component gracefully handles:
- Permission denied → Shows setup instructions
- Location unavailable → Shows error message
- Timeout → Retry mechanism
- Unsupported browser → Falls back to message

### HTTPS Requirement
Geolocation API only works on:
- ✅ HTTPS connections
- ✅ Localhost (development)
- ❌ HTTP (blocked for security)

---

## 📊 Performance Optimization

### Efficient Distance Calculation
```javascript
// ❌ Bad: Calculates distance for every bin every render
const nearby = binsList.map(bin => ({
  ...bin,
  distance: calculateDistance(userLat, userLng, bin.lat, bin.lng)
}));

// ✅ Good: Only calculate when location or bins change
useEffect(() => {
  const nearest = findNearestDustbins(userLat, userLng, DUSTBINS);
  setNearbyBins(nearest);
}, [userLocation]);
```

### Location Update Frequency
- Real-time tracking: Updates as location changes (typically 1-5 per second)
- Manual refresh: Single location fetch
- Toggle off tracking: Stops GPS drain

### Memoization Example
```javascript
import { useMemo } from 'react';

const nearbyBins = useMemo(() => {
  return findNearestDustbins(
    userLocation.latitude,
    userLocation.longitude,
    DUSTBINS
  );
}, [userLocation]);
```

---

## 🗺️ Optional: Map Integration

### Using Leaflet Maps

**Enable in your component:**
```jsx
import NearestBinTracker from './components/NearestBinTracker';
import BinMapViewer from './components/BinMapViewer';
import { useState } from 'react';

export default function FindBins() {
  const [userLocation, setUserLocation] = useState(null);

  return (
    <>
      <NearestBinTracker onLocationUpdate={setUserLocation} />
      {userLocation && <BinMapViewer userLocation={userLocation} />}
    </>
  );
}
```

**Features:**
- Shows user location (blue marker)
- Shows nearby dustbins (red for nearest, green for others)
- Clickable markers with bin info
- Auto-centers on user location

---

## 🐛 Troubleshooting

### Problem: "Location permission denied"
**Solution:**
1. Check browser settings
2. Click location icon in address bar
3. Change to "Allow"
4. Refresh page

### Problem: "Location unavailable"
**Solution:**
- Check internet connection
- Try moving to an area with better GPS signal
- Wait a few seconds for GPS lock
- Use refresh button

### Problem: Distance seems wrong
**Solution:**
- Verify dustbin coordinates are correct
- Check if using precise distance calculation
- Ensure coordinates are in decimal format (40.7128, -74.0060)
- Not degrees/minutes/seconds format

### Problem: Map not showing
**Solution:**
```bash
# Install Leaflet
npm install leaflet

# Add to index.html:
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
```

---

## 📈 Advanced Usage

### Custom Step Length
```javascript
// In your component:
import { metersToSteps } from '../utils/geolocationUtils';

// For people with shorter stride (children, elderly)
const childSteps = Math.round(distance / 0.6);

// For taller people
const tallPersonSteps = Math.round(distance / 0.8);
```

### Filter Bins by Type
```javascript
import { getDustbinsByType } from '../data/dusbins';

const recyclableBins = getDustbinsByType('recyclable');
const nearestRecyclable = findNearestDustbin(
  userLat,
  userLng,
  recyclableBins
);
```

### Get Multiple Nearest Bins by Type
```javascript
const nearbyRecyclable = findNearestDustbins(
  userLat,
  userLng,
  getDustbinsByType('recyclable'),
  5
);
```

---

## 📱 Mobile Optimization

### Battery Drain Considerations
- Real-time tracking uses GPS (high battery drain)
- Solution: Toggle off when not needed
- Alternative: Manual refresh only

### Accuracy on Mobile
- GPS accuracy varies by device: ±5-20m typical
- In urban canyons (tall buildings): ±50m+
- Component shows accuracy indicator

### Responsive Breakpoints
- Mobile (< 480px): Stacked layout
- Tablet (480px - 768px): Flexible layout
- Desktop (> 768px): Side-by-side layout

---

## 🎯 Example: Complete Implementation

```jsx
// pages/FindBins.jsx
import React from 'react';
import NearestBinTracker from '../components/NearestBinTracker';
import './FindBins.css';

export default function FindBins() {
  return (
    <div className="find-bins-page">
      <NearestBinTracker />
    </div>
  );
}
```

```jsx
// App.jsx (Add route)
<Route path="/find-bins" element={<FindBins />} />
```

```jsx
// Or use in Home.jsx
import NearestBinTracker from '../components/NearestBinTracker';

export default function Home() {
  return (
    <div>
      <h1>Welcome to EcoTrack</h1>
      <NearestBinTracker />
    </div>
  );
}
```

---

## 📚 References

- **Geolib Documentation**: https://manuelbieh.github.io/geolib/
- **Leaflet Documentation**: https://leafletjs.com/
- **Geolocation API**: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API
- **Haversine Formula**: https://en.wikipedia.org/wiki/Haversine_formula

---

## 🤝 Next Steps

1. **Update dustbin coordinates** with real campus locations
2. **Test on mobile device** to verify GPS accuracy
3. **Customize step length** if needed
4. **Add bin filtering** by type (recyclable, organic, etc.)
5. **Integrate with backend** to fetch dynamic dustbin data
6. **Add analytics** to track feature usage

---

**Questions?** Check the component comments or utility function docstrings for more details!
