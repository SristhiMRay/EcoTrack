# PageHeader Component - Usage Guide

A modern, professional header component for EcoTrack with glassmorphism design, animations, and responsive layout.

## Features

✨ **Modern Design**
- Glassmorphism effect with backdrop blur
- Gradient backgrounds
- Smooth animations and transitions
- Dark/light mode support

🎯 **Layout**
- Left: Location with animated icon
- Center: Bold, gradient title with underline animation
- Right: Action icons (notifications, theme toggle, menu)

📱 **Responsive**
- Desktop: Full layout with all elements visible
- Mobile: Hamburger menu with location info in dropdown
- Adaptive spacing and text sizes

🎨 **Animations**
- Rotating location icon
- Animated title underline
- Icon hover/tap effects
- Notification badge pulse
- Mobile menu smooth transitions
- Staggered entrance animations

## Installation

The component requires:
```bash
npm install framer-motion lucide-react
```

## Basic Usage

### Simple Import and Use

```jsx
import PageHeader from '../components/PageHeader';

export default function MyPage() {
  return (
    <>
      <PageHeader 
        title="Page Title"
        location="Your Location"
      />
      
      {/* Your page content */}
    </>
  );
}
```

### With All Props

```jsx
import PageHeader from '../components/PageHeader';
import { useState } from 'react';

export default function MyPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [notificationCount, setNotificationCount] = useState(3);

  const handleThemeToggle = () => {
    setDarkMode(!darkMode);
  };

  const handleMenuClick = () => {
    console.log('Menu clicked - handle navigation or settings');
  };

  return (
    <>
      <PageHeader 
        title="Smart Disposal"
        location="Engineering Block, Floor 3"
        notificationCount={notificationCount}
        darkMode={darkMode}
        onThemeToggle={handleThemeToggle}
        onMenuClick={handleMenuClick}
      />
      
      {/* Your page content */}
    </>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | string | 'Smart Disposal' | Main page title |
| `location` | string | 'Campus Location' | Current location text |
| `notificationCount` | number | 3 | Number of notifications (shows badge) |
| `darkMode` | boolean | false | Enable dark mode styling |
| `onThemeToggle` | function | () => {} | Callback when theme button is clicked |
| `onMenuClick` | function | () => {} | Callback when menu button is clicked |

## Integration Examples

### Example 1: Smart Disposal Page

```jsx
import PageHeader from '../components/PageHeader';

export default function SmartDisposal() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Smart Disposal"
        location="Engineering Block"
        notificationCount={3}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode(!darkMode)}
      />
      
      {/* Content */}
    </div>
  );
}
```

### Example 2: Dashboard

```jsx
import PageHeader from '../components/PageHeader';

export default function Dashboard() {
  return (
    <div>
      <PageHeader 
        title="Your Dashboard"
        location="Main Campus"
        notificationCount={2}
        onMenuClick={() => {/* open sidebar */}}
      />
      
      {/* Dashboard content */}
    </div>
  );
}
```

### Example 3: Find Bins

```jsx
import PageHeader from '../components/PageHeader';

export default function FindBins() {
  return (
    <div>
      <PageHeader 
        title="Find Bins"
        location="Auto-detected Location"
        notificationCount={0}
      />
      
      {/* Map and bin listings */}
    </div>
  );
}
```

## Styling & Customization

### Dark Mode Integration

The component automatically responds to the `darkMode` prop:

```jsx
// Light mode (default)
<PageHeader darkMode={false} />

// Dark mode
<PageHeader darkMode={true} />
```

To apply dark mode to entire app:

```jsx
export default function App() {
  const [dark, setDark] = useState(false);
  
  return (
    <div className={dark ? 'dark' : ''}>
      <PageHeader 
        darkMode={dark}
        onThemeToggle={() => setDark(!dark)}
      />
    </div>
  );
}
```

### Customizing Colors

To customize the gradient colors, edit `PageHeader.jsx`:

```jsx
// Change emerald/teal to your brand colors
bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
```

## Animation Details

1. **Entrance Animation**
   - Header fades in with subtle up motion (20px)
   - Location, title, icons stagger with delays
   - Total duration: ~600ms

2. **Location Icon**
   - Continuous rotation (3 seconds per rotation)
   - Smooth, linear animation

3. **Title Underline**
   - Scales from 0 to full width on load
   - Spring timing for smooth effect
   - 600ms duration

4. **Notification Badge**
   - Pulsing scale animation
   - Loops continuously
   - Draws attention to unread notifications

5. **Icon Interactions**
   - Hover: Scale up to 1.1 (10% larger)
   - Tap: Scale down to 0.95 (5% smaller)
   - Smooth transitions (200ms)

## Mobile Responsiveness

- **Desktop (>768px)**
  - Location text visible
  - All icons visible
  - Full title display

- **Tablet (640-768px)**
  - Location hidden, shown in tooltip
  - Icon spacing reduced
  - Responsive text sizing

- **Mobile (<640px)**
  - Location hidden
  - Hamburger menu shows location in dropdown
  - Optimized for touch
  - Larger tap targets

## Real-World Example (SmartDisposal.jsx)

See `src/pages/SmartDisposal.jsx` for a complete, production-ready example showing:

- Full integration with PageHeader
- Dynamic state management
- Dark mode support
- Nearby bins listing
- Capacity indicators
- Action buttons
- Glassmorphism cards
- Responsive grid layout

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support

## Performance

- Uses `motion.div` from Framer Motion (GPU-accelerated)
- Minimal re-renders with proper prop memoization
- Smooth 60fps animations
- Lightweight (auto-lazy loads icons)

## Accessibility

- Semantic HTML structure
- Clear button titles for screen readers
- High contrast ratios (WCAG AA compliant)
- Focus states on all interactive elements
- Keyboard navigation support

## Troubleshooting

### Icons not showing
- Ensure `lucide-react` is installed: `npm install lucide-react`

### Animations not smooth
- Check if Framer Motion is installed: `npm install framer-motion`
- Ensure GPU acceleration is enabled in browser

### Dark mode not applying
- Pass `darkMode={true}` prop
- Wrap parent div with `className={darkMode ? 'dark' : ''}`

### Notifications badge not visible
- Pass `notificationCount` as number > 0

## License

Part of EcoTrack project. Use and modify as needed for project scope.
