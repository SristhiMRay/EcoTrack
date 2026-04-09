# 💡 Premium UI: Best Practices & Code Snippets

## 🎯 Core Animation Patterns

### Pattern 1: Staggered Card Entrance
```jsx
// When rendering multiple cards
{items.map((item, index) => (
  <motion.div
    key={item.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      delay: index * 0.1,    // Each card delays by 0.1s
      type: 'spring',        // Spring physics
      stiffness: 300,        // Bounciness
      damping: 30,           // Smoothness
    }}
  >
    {/* Content */}
  </motion.div>
))}
```

### Pattern 2: Hover Lift Effect
```jsx
<motion.div
  whileHover={{
    y: -8,                   // Move up 8px
    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',  // Enhance shadow
  }}
  transition={{ type: 'spring', stiffness: 400 }}
>
  {/* Hover me! */}
</motion.div>
```

### Pattern 3: Click Feedback
```jsx
<motion.button
  whileTap={{ scale: 0.98 }}  // Shrink on click
  onClick={() => handleClick()}
>
  Click Me
</motion.button>
```

### Pattern 4: Auto-Animate Number Changes
```jsx
<motion.span
  key={dustbin.steps}
  initial={{ scale: 1.2, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  {dustbin.steps}
</motion.span>
```

---

## 🎨 Styling Patterns

### Pattern 1: Conditional Tailwind Classes
```jsx
const getCardClass = (status) => {
  return clsx(
    'p-6 rounded-xl border transition-all',
    status === 'empty' && 'bg-emerald-50 border-emerald-200',
    status === 'medium' && 'bg-amber-50 border-amber-200',
    status === 'full' && 'bg-red-50 border-red-200',
  );
};

<div className={getCardClass(status)}>...</div>
```

### Pattern 2: Gradient Text
```jsx
<h1
  className="text-4xl font-black 
    bg-gradient-to-r from-emerald-600 to-blue-600 
    bg-clip-text text-transparent"
>
  Dustbin Locator
</h1>
```

### Pattern 3: Glassmorphism Effect
```jsx
<div
  className="backdrop-blur-md 
    bg-white/80 
    border border-white/40 
    rounded-xl 
    shadow-lg"
>
  Frosted Glass Effect
</div>
```

### Pattern 4: Status Badge with State
```jsx
const statusConfig = {
  empty: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle },
  medium: { bg: 'bg-amber-100', text: 'text-amber-700', icon: AlertCircle },
  full: { bg: 'bg-red-100', text: 'text-red-700', icon: AlertCircle },
};

const config = statusConfig[status];
const IconComponent = config.icon;

<span className={`${config.bg} ${config.text} px-3 py-1 rounded-lg`}>
  <IconComponent className="w-4 h-4 inline mr-1" />
  {status}
</span>
```

---

## 🔧 Component Patterns

### Pattern 1: Reusable Card Component
```jsx
function Card({ children, isHoverable = true, isDarkMode = false }) {
  return (
    <motion.div
      whileHover={isHoverable ? { y: -4 } : {}}
      className={clsx(
        'rounded-xl p-6 transition-all',
        isDarkMode 
          ? 'bg-slate-800/60 border-slate-700/50' 
          : 'bg-white/80 border-white/40',
        'backdrop-blur-md border shadow-lg'
      )}
    >
      {children}
    </motion.div>
  );
}
```

### Pattern 2: Icon Selector
```jsx
import { 
  MapPin, Droplet, AlertCircle, CheckCircle, 
  MoreVertical, Navigation, Loader 
} from 'lucide-react';

const iconMap = {
  location: MapPin,
  bin: Droplet,
  warning: AlertCircle,
  success: CheckCircle,
  menu: MoreVertical,
  directions: Navigation,
  loading: Loader,
};

function Icon({ name, size = 24, ...props }) {
  const IconComponent = iconMap[name];
  return <IconComponent width={size} height={size} {...props} />;
}

// Usage
<Icon name="bin" size={20} className="text-emerald-600" />
```

### Pattern 3: Status Detector
```jsx
function getStatus(steps) {
  if (steps <= 5) {
    return { 
      label: 'Empty', 
      color: 'emerald',
      icon: 'success',
      description: 'Very close'
    };
  }
  if (steps <= 15) {
    return { 
      label: 'Medium', 
      color: 'amber',
      icon: 'warning',
      description: 'Walk a bit'
    };
  }
  return { 
    label: 'Far', 
    color: 'orange',
    icon: 'warning',
    description: 'Longer walk'
  };
}

// Usage
const status = getStatus(dustbin.steps);
<span className={`text-${status.color}-600`}>{status.label}</span>
```

### Pattern 4: Loading Skeleton
```jsx
function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <motion.div
          key={i}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="h-20 bg-gray-200 rounded-lg"
        />
      ))}
    </div>
  );
}
```

---

## 📊 Data Processing Patterns

### Pattern 1: Sort by Distance
```jsx
const sortedBins = [...currentArea.dustbins].sort((a, b) => 
  a.steps - b.steps
);
```

### Pattern 2: Find Closest
```jsx
const closestBin = currentArea.dustbins.reduce((prev, current) =>
  prev.steps < current.steps ? prev : current
);
```

### Pattern 3: Calculate Statistics
```jsx
const stats = {
  total: currentArea.dustbins.length,
  closest: Math.min(...currentArea.dustbins.map(b => b.steps)),
  farthest: Math.max(...currentArea.dustbins.map(b => b.steps)),
  average: currentArea.dustbins.reduce((sum, b) => sum + b.steps, 0) / 
           currentArea.dustbins.length,
};
```

### Pattern 4: Filter by Status
```jsx
function getBinsByStatus(bins, status) {
  if (status === 'empty') return bins.filter(b => b.steps <= 5);
  if (status === 'medium') return bins.filter(b => b.steps > 5 && b.steps <= 15);
  return bins.filter(b => b.steps > 15);
}

// Usage
const emptyBins = getBinsByStatus(dustbins, 'empty');
```

---

## 🌙 Dark Mode Management

### Pattern 1: Theme Toggle Hook
```jsx
function useDarkMode() {
  const [isDark, setIsDark] = useState(false);

  const toggle = () => {
    setIsDark(!isDark);
    // Optional: Save to localStorage
    localStorage.setItem('theme', !isDark ? 'dark' : 'light');
  };

  return { isDark, toggle };
}

// Usage in component
const { isDark, toggle } = useDarkMode();
<button onClick={toggle}>
  {isDark ? <Sun /> : <Moon />}
</button>
```

### Pattern 2: Dark Mode Colors
```jsx
const colorMap = {
  light: {
    bg: 'bg-white',
    border: 'border-gray-200',
    text: 'text-gray-900',
    textSecondary: 'text-gray-600',
  },
  dark: {
    bg: 'bg-slate-800',
    border: 'border-slate-700',
    text: 'text-white',
    textSecondary: 'text-gray-400',
  },
};

<div className={isDark ? colorMap.dark.bg : colorMap.light.bg}>
  {/* Content */}
</div>
```

---

## 🚀 Performance Optimizations

### Pattern 1: Memoize Heavy Components
```jsx
const BinCard = React.memo(({ dustbin, index, isNearest }) => {
  return (
    <!-- Component -->
  );
});

export default BinCard;
```

### Pattern 2: Lazy Load Components
```jsx
const AreaDustbinLocatorPremium = React.lazy(() =>
  import('./AreaDustbinLocatorPremium')
);

<Suspense fallback={<LoadingSkeleton />}>
  <AreaDustbinLocatorPremium />
</Suspense>
```

### Pattern 3: useMemo for Expensive Calculations
```jsx
const sortedBins = useMemo(() => {
  return [...currentArea.dustbins].sort((a, b) => a.steps - b.steps);
}, [currentArea.dustbins]);
```

### Pattern 4: useCallback for Handlers
```jsx
const handleAreaChange = useCallback((areaId) => {
  setSelectedArea(areaId);
}, []);
```

---

## ✅ Testing Patterns

### Pattern 1: Test Animation Rendering
```jsx
import { render } from '@testing-library/react';
import { BinCard } from './BinCard';

it('renders with animation', () => {
  const { container } = render(
    <BinCard 
      dustbin={{ id: '1', steps: 10 }} 
      index={0} 
      isNearest={false}
    />
  );
  expect(container.firstChild).toBeInTheDocument();
});
```

### Pattern 2: Test Responsive Behavior
```jsx
it('adjusts layout on mobile', () => {
  const { container } = render(<AreaDustbinLocatorPremium />);
  
  // Check mobile view
  window.matchMedia = () => ({ matches: true });
  const cards = container.querySelectorAll('[class*="grid-cols"]');
  expect(cards).toBeDefined();
});
```

---

## 📱 Mobile Optimization Patterns

### Pattern 1: Touch-Friendly Buttons
```jsx
<button className="p-4 min-h-[44px] min-w-[44px]">
  Click Me
</button>
```

### Pattern 2: Readable Fonts
```jsx
<h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
  Responsive heading
</h1>
```

### Pattern 3: Efficient Grid
```jsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Item key={item.id} {...item} />)}
</div>
```

---

## 🎨 Accessibility Patterns

### Pattern 1: Semantic HTML
```jsx
<section>
  <h1>Campus Dustbin Map</h1>
  <article>
    <h2>Dustbin Details</h2>
    <p>Description here</p>
  </article>
</section>
```

### Pattern 2: ARIA Labels
```jsx
<button
  aria-label="Get directions to dustbin"
  aria-describedby="directions-help"
>
  <Navigation />
</button>
<span id="directions-help">Click to view walking directions</span>
```

### Pattern 3: Focus Management
```jsx
const buttonRef = useRef();

<motion.button
  ref={buttonRef}
  onFocus={() => buttonRef.current?.classList.add('ring-2')}
  onBlur={() => buttonRef.current?.classList.remove('ring-2')}
>
  Keyboard Accessible
</motion.button>
```

---

## 🔐 Security Patterns

### Pattern 1: Sanitize User Input
```jsx
import DOMPurify from 'dompurify';

const SafeContent = ({ html }) => (
  <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }} />
);
```

### Pattern 2: Validate Data
```jsx
function validateBin(bin) {
  return (
    bin.id && 
    typeof bin.steps === 'number' && 
    bin.steps > 0 &&
    typeof bin.location === 'string' &&
    bin.location.trim().length > 0
  );
}
```

---

## 📈 Monitoring & Analytics Patterns

### Pattern 1: Track User Interactions
```jsx
const trackEvent = (eventName, data) => {
  // Send to analytics service
  gtag.event(eventName, data);
};

<button onClick={() => {
  trackEvent('bin_directions_clicked', { binId: dustbin.id });
  // Handle click
}}>
  Get Directions
</button>
```

### Pattern 2: Performance Monitoring
```jsx
useEffect(() => {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log('Performance:', entry);
    }
  });
  observer.observe({ entryTypes: ['measure', 'navigation'] });
  return () => observer.disconnect();
}, []);
```

---

## 🎓 Learning Path

1. **Start Here**: Basic component structure
2. **Add Animations**: Learn Framer Motion
3. **Style with Tailwind**: Master responsive design
4. **Optimize**: Use React.memo, useMemo, useCallback
5. **Test**: Write unit and integration tests
6. **Deploy**: Push to production with confidence

---

## 🚀 Quick Copy-Paste Templates

### Dark Mode Toggle Component
```jsx
function ThemeToggle({ isDark, onToggle }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onToggle}
      className={`p-3 rounded-xl transition-all ${
        isDark 
          ? 'bg-slate-700 text-amber-300' 
          : 'bg-white text-gray-700'
      }`}
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </motion.button>
  );
}
```

### Status Badge Component
```jsx
function StatusBadge({ status, label }) {
  const colors = {
    empty: 'bg-emerald-100 text-emerald-700',
    medium: 'bg-amber-100 text-amber-700',
    full: 'bg-red-100 text-red-700',
  };

  return (
    <span className={`px-3 py-1 rounded-lg text-sm font-bold ${colors[status]}`}>
      {label}
    </span>
  );
}
```

---

**Happy coding!** 🚀 Build amazing UIs with these patterns!
