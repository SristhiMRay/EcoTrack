/*
 ╔════════════════════════════════════════════════════════════════╗
 ║          PAGE HEADER COMPONENT - QUICK REFERENCE              ║
 ╚════════════════════════════════════════════════════════════════╝
 
 FEATURES:
 ✓ Modern glassmorphism design
 ✓ Location display with rotating icon
 ✓ Gradient title with animation
 ✓ Notification badge with pulse
 ✓ Dark/light mode support
 ✓ Mobile responsive with hamburger menu
 ✓ Smooth Framer Motion animations
 ✓ Icon animations (hover, tap)
 
 FILES:
 - Component: src/components/PageHeader.jsx
 - Example: src/pages/SmartDisposal.jsx
 - Guide: src/components/PAGEHEADER_GUIDE.md
*/

// ═══════════════════════════════════════════════════════════════
// MINIMAL USAGE (Copy & Paste)
// ═══════════════════════════════════════════════════════════════

import PageHeader from '../components/PageHeader';

export default function YourPage() {
  return (
    <>
      <PageHeader 
        title="Your Page Title"
        location="Your Location"
      />
      {/* Your content here */}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// WITH INTERACTIVITY
// ═══════════════════════════════════════════════════════════════

import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function YourPage() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <>
      <PageHeader 
        title="Smart Disposal"
        location="Engineering Block, Floor 3"
        notificationCount={3}
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode(!darkMode)}
        onMenuClick={() => console.log('Menu clicked')}
      />
      {/* Your content here */}
    </>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROPS REFERENCE
// ═══════════════════════════════════════════════════════════════

/*
 title              (string)    - Main page title ["Smart Disposal"]
 location           (string)    - Location text ["Campus Location"]
 notificationCount  (number)    - Badge count [3] (0 = hidden)
 darkMode           (boolean)   - Dark mode [false]
 onThemeToggle      (function)  - Theme button callback
 onMenuClick        (function)  - Menu button callback
*/

// ═══════════════════════════════════════════════════════════════
// FEATURED COMPONENTS
// ═══════════════════════════════════════════════════════════════

/*
 Left Section:
 ├─ Rotating Location Icon (MapPin from lucide-react)
 ├─ Location Text (hidden on mobile)
 └─ Current Location Subtext

 Center Section:
 ├─ Gradient Title (emerald → teal → cyan)
 └─ Animated Underline (scaleX animation)

 Right Section:
 ├─ Notification Bell (with pulse badge)
 ├─ Theme Toggle (Sun/Moon icon)
 ├─ Mobile Menu Button (Hamburger)
 └─ Desktop Menu Button (hidden on mobile)
*/

// ═══════════════════════════════════════════════════════════════
// ANIMATION DETAILS
// ═══════════════════════════════════════════════════════════════

/*
 Entrance:
 - Header: Fade + slide up (20px) - 400ms
 - Location: Stagger delay 100ms
 - Title: Stagger delay 100ms  
 - Icons: Stagger delay 200ms

 Ongoing:
 - Location Icon: Rotate 360° (3s, infinite, linear)
 - Notification: Pulse scale 1→1.2→1 (600ms, infinite)
 - Title Underline: ScaleX 0→1 (600ms, spring)

 Interactive:
 - Icon Hover: Scale 1→1.1 (200ms ease)
 - Icon Tap: Scale 1→0.95 (100ms ease)
 - Menu Hover: BG color change + border glow
*/

// ═══════════════════════════════════════════════════════════════
// STYLING NOTES
// ═══════════════════════════════════════════════════════════════

/*
 Colors:
 - Primary: Emerald 500-600 (#10b981, #059669)
 - Secondary: Teal 400-600 (#14b8a6, #0d9488)
 - Accent: Cyan 400-600 (#06b6d4, #0891b2)
 - Background: Slate 50-950 (light/dark)
 - Borders: Slate 200/700 with opacity

 Effects:
 - Backdrop Blur: 12px (xl blur)
 - Shadow: lg with emerald glow on hover
 - Border: Thin with opacity for glass effect
 - Gradient: Linear 135deg for title

 Spacing:
 - Header Height: 64px (md: 80px)
 - Padding: 16px (md: 24px)
 - Gap: 8px items, 16px sections
 - Border Radius: 8px (lg: 12px)
*/

// ═══════════════════════════════════════════════════════════════
// RESPONSIVE BREAKPOINTS
// ═══════════════════════════════════════════════════════════════

/*
 Desktop (>1024px):
 - Location visible with full text
 - All icons displayed
 - Full title
 - Menu button (hidden)

 Tablet (640-1024px):
 - Location icon visible, text hidden
 - Reduced icon gap (8px →  4px)
 - Mobile hamburger active
 - Responsive fonts

 Mobile (<640px):
 - Location moved to hamburger menu
 - Only essential icons visible
 - Optimized padding
 - Stacked layout in dropdown
 - Larger touch targets (44px)
*/

// ═══════════════════════════════════════════════════════════════
// INTEGRATION CHECKLIST
// ═══════════════════════════════════════════════════════════════

/*
 ☐ Install dependencies:
   npm install framer-motion lucide-react

 ☐ Create PageHeader.jsx component (done)

 ☐ Import in your page:
   import PageHeader from '../components/PageHeader';

 ☐ Add component to JSX:
   <PageHeader title="..." location="..." />

 ☐ For dark mode, wrap parent:
   <div className={darkMode ? 'dark' : ''}>
     <PageHeader darkMode={darkMode} ... />
   </div>

 ☐ (Optional) Test with SmartDisposal.jsx example

 ☐ Customize colors/spacing as needed

 ☐ Deploy and enjoy!
*/

// ═══════════════════════════════════════════════════════════════
// TROUBLESHOOTING
// ═══════════════════════════════════════════════════════════════

/*
 Icons missing?
 → npm install lucide-react

 Animations not smooth?
 → npm install framer-motion

 Dark mode not working?
 → Pass darkMode={true} prop
 → Wrap with <div className="dark">

 Mobile menu stuck?
 → Check onClick handlers
 → Ensure state management

 Performance issues?
 → Check browser DevTools Performance tab
 → Verify GPU acceleration enabled
 → Reduce animation stagger delays

 Styling conflicts?
 → Check for conflicting Tailwind classes
 → Review App.css for override rules
 → Use !important as last resort
*/

// ═══════════════════════════════════════════════════════════════
// EXAMPLES IN OTHER PAGES
// ═══════════════════════════════════════════════════════════════

/*
 SmartDisposal.jsx:
 ✓ Full example with state management
 ✓ Dark mode toggle
 ✓ Multiple cards using same animations
 ✓ Real data display patterns

 To use in other pages:
 1. Copy PageHeader import
 2. Add component to page
 3. Pass appropriate title/location
 4. Connect state management
 5. Test on mobile
*/

// ═══════════════════════════════════════════════════════════════
// CUSTOMIZATION TIPS
// ═══════════════════════════════════════════════════════════════

/*
 Change gradient colors:
 Search: "from-emerald-500 via-teal-500 to-cyan-500"
 Replace with your color scheme

 Adjust animation speed:
 Search: "duration: 0.5" or "transition={{ duration: 0.6 }}"
 Change milliseconds

 Modify colors:
 Emerald → Blue: from-emerald-X → from-blue-X
 Teal → Purple: to-teal-X → to-purple-X

 Add more icons:
 Import from lucide-react
 Add new motion.button with same variants
 Include in mobile menu
*/

// ═══════════════════════════════════════════════════════════════
// ACCESSIBILITY FEATURES
// ═══════════════════════════════════════════════════════════════

/*
 ✓ Semantic HTML (header, button, nav)
 ✓ ARIA labels and descriptions
 ✓ Keyboard navigation ready
 ✓ Focus states visible
 ✓ Color contrast WCAG AA
 ✓ Screen reader friendly
 ✓ Touch target size 44x44px
*/

export default {
  component: 'PageHeader',
  location: 'src/components/PageHeader.jsx',
  example: 'src/pages/SmartDisposal.jsx',
  guide: 'src/components/PAGEHEADER_GUIDE.md'
};
