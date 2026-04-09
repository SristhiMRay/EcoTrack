# PageHeader - Visual Reference & Design System

## 🎨 Component Layout Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                        PAGEHEADER COMPONENT                      │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  📍 Location          │    SMART DISPOSAL         │  🔔 🌙 ☰   │
│  Engineering Block    │     (Beautiful Gradient)  │              │
│  ─────────────────────┴──────────────────────────┴──────────────│
│                  ✨ Animated Underline                           │
│                                                                   │
└─────────────────────────────────────────────────────────────────┘
```

## 🎯 Sections Breakdown

### Left Section (Location)
```
┌──────────────────────┐
│ 📍 (Rotating Icon)   │
│ Engineering Block    │  Height: Auto (responsive)
│ Current Location     │  Icons: Lucide React
│                      │  Colors: Emerald gradient
└──────────────────────┘

Desktop: Both icon + text visible
Tablet:  Icon visible, text in tooltip
Mobile:  Icon hidden, shown in hamburger
```

### Center Section (Title)
```
┌──────────────────────┐
│  SMART              │
│  DISPOSAL            │
│  ═══════════════    │  Bold, 2xl-3xl size
│  (Underline Anim)   │  Gradient: Emerald→Teal→Cyan
│                      │  Spring animation on load
└──────────────────────┘

Font: Bold, 700 weight
Color: Gradient (responsive)
Effect: Glass background optional
```

### Right Section (Actions)
```
┌──────────────────────────────────┐
│  🔔 (Bell)                       │
│  Badge: Red, small circle        │
│  Pulse: Continuous animation     │
│                                   │
│  🌙 (Theme) / ☀️ (Light)        │
│  Hover: Color change             │
│  Interactive                      │
│                                   │
│  ☰ / × (Menu)                    │
│  Mobile: Burger to X             │
│  Desktop: Menu icon              │
└──────────────────────────────────┘

All: Hover scale 1.1
All: Tap scale 0.95
All: Smooth 200ms transitions
```

## 🎨 Color System

### Primary Palette
```
Emerald    #10b981  (RGB: 16, 185, 129)   - Main brand
Emerald-400 #34d399  (RGB: 52, 211, 153)  - Lighter variant

Teal       #14b8a6  (RGB: 20, 184, 166)   - Secondary
Teal-400   #2dd4bf  (RGB: 45, 212, 191)   - Lighter variant

Cyan       #06b6d4  (RGB: 6, 182, 212)    - Accent
Cyan-400   #22d3ee  (RGB: 34, 211, 238)   - Lighter variant
```

### Grayscale (Light Mode)
```
Background: #f8fafc (Slate-50)
Surface:    #ffffff (White with opacity)
Text:       #0f172a (Slate-900)
Border:     #e2e8f0 (Slate-200)
```

### Grayscale (Dark Mode)
```
Background: #020617 (Slate-950)
Surface:    #1e293b (Slate-800)
Text:       #f8fafc (Slate-50)
Border:     #475569 (Slate-700)
```

## 📐 Spacing Reference

```
Header Height:
├─ Desktop:  80px (64px + 16px padding)
└─ Mobile:   64px (48px + 16px padding)

Internal Spacing:
├─ Padding:   16px (mobile) to 24px (desktop)
├─ Gap (icons): 8px (mobile) to 16px (desktop)
└─ Border radius: 8px

Mobile Menu:
├─ Padding:   16px
├─ Content padding: 12px (nested)
└─ Border-top: 1px

Elements:
├─ Icon size: 20px (standard)
├─ Icon padding: 8px (touch: 12px)
└─ Badge size: 20px (notification)
```

## 🎬 Animation Timing

### Entrance Animation Timeline
```
Time    Event
────────────────────────────────────────
0ms     Component mounts
100ms   Header opacity: 0→1, Y: -20→0 (ease-out)
150ms   Location fades in (stagger +50ms)
180ms   Title fades in & slides in (stagger +80ms)
250ms   Icons fade in (stagger +150ms)
600ms   Underline scales in (spring)
800ms   Complete, animations done
```

### Rotation Animation (Location Icon)
```
Duration:  3 seconds
Loop:      Infinite
Easing:    Linear
Rotations: 360° per cycle
Effect:    Smooth, continuous
```

### Notification Pulse Animation
```
Duration:  600ms
Loop:      Infinite
Scale:     1.0 → 1.2 → 1.0
Easing:    Ease-in-out
Effect:    Draws attention
```

### Title Underline Animation
```
Duration:  600ms
Timing:    Spring (stiffness: default)
ScaleX:    0 → 1 (left to right expanding)
Delay:     300ms (after title appears)
Effect:    Professional appearance
```

## 📱 Responsive Breakpoints

### Desktop (1024px+)
```
Layout:    Full horizontal
Location:  Icon + Label + Sublabel
Title:     Full width, centered
Actions:   All icons visible
Menu:      Desktop button (Menu icon)
Spacing:   Generous (24px padding)
Font:      3xl for title
Height:    80px
```

### Tablet (640px - 1024px)
```
Layout:    Full horizontal, condensed
Location:  Icon only (tooltip on hover)
Title:     Full width, centered
Actions:   All icons visible
Menu:      Hamburger button active
Spacing:   Medium (16px padding)
Font:      2xl for title
Height:    64px
```

### Mobile (<640px)
```
Layout:    Optimized single-row
Location:  Hidden (in hamburger menu)
Title:     Full width, centered
Actions:   Essential icons only
Menu:      Full-width hamburger
Spacing:   Tight (12px padding)
Font:      xl for title
Height:    64px
Menu:      Dropdown reveals location
```

## 🎨 Typography Scale

```
Component     Desktop    Tablet    Mobile    Weight
─────────────────────────────────────────────────────
Header        3xl        2xl       xl        700
Location      sm         sm        xs        600
Location Sub  xs         xs        xs        400
Buttons       base       sm        sm        500
Badge         xs         xs        xs        700
```

## 🎬 Hover & Interactive States

### Icon Hover State
```
Transform:  scale(1.1)      (+10%)
Duration:   200ms
Easing:     ease-out
Color:      Emerald-400 (if not already)
Shadow:     Subtle glow
Cursor:     pointer
```

### Icon Tap/Click State
```
Transform:  scale(0.95)     (-5%)
Duration:   100ms
Easing:     ease-in
Feedback:   Instant response
Visual:     Spring animation
```

### Background (Hover)
```
Opacity:    Changes +5-10%
Blur:       Increases slightly
Shadow:     Enhances
Duration:   300ms
Effect:     Subtle enhancement
```

## 🌓 Dark Mode Variations

### Light Mode
```
Background:  rgba(white, 0.7)
Blur:        12px (xl)
Border:      rgba(slate-200, 0.5)
Shadow:      lg with 20% emerald glow
Text:        slate-900
Icons:       slate-700
Hover:       slate-100 (bg)
```

### Dark Mode
```
Background:  rgba(slate-900, 0.7)
Blur:        12px (xl)
Border:      rgba(slate-700, 0.5)
Shadow:      lg with 20% emerald glow
Text:        white
Icons:       slate-300
Hover:       slate-800 (bg)
```

## 📊 Size Specifications

```
Standard Icon:        20px (all Lucide icons)
Large Icon:           24px (location)
Badge Size:           20px x 20px
Notification Dot:     8px (diameter)
Border Radius:        8px (small), 12px (large)
Border Width:         1px
Drop Shadow:          8px blur, 15% opacity
Backdrop Blur:        12px (xl)
```

## 🎯 Hit Targets (Accessibility)

```
Mobile Touch Targets:  44px x 44px minimum
Button Padding:        12px (mobile), 16px (desktop)
Icon Click Area:       Header height full
Spacing Between:       8px minimum
Gap Around Elements:   Safe tap area maintained
```

## 🔤 Font Specifications

```
Font Family:   Inter, -apple-system, sans-serif
Fallback:      System fonts

Weights Used:
├─ Title:      700 (Bold)
├─ Location:   600 (Semibold)
├─ Button:     500 (Medium)
└─ Small text: 400 (Regular)

Line Height:   1.5 (readable)
Letter Spacing: Normal
```

## 🎓 Component States

### Default State
```
All icons normal
Notification badge visible if count > 0
No hover effects
Static (except ongoing animations)
```

### Hover State
```
Icon scales to 1.1
Background subtly lightens
Cursor changes to pointer
Color may shift slightly
```

### Mobile Menu Open
```
Hamburger becomes X
Menu dropdown slides down
Location info revealed
Full height adjustment
```

### Dark Mode Active
```
All colors shift to dark palette
Same layout and animations
Enhanced contrast
Red notification stands out
```

## 🚀 Performance Notes

- GPU-accelerated animations via Framer Motion
- Smooth 60fps on most devices
- Light on mobile (optimized for performance)
- No layout shifts (stable spacing)
- CSS-in-JS compiled to optimized CSS
- Icons lazy-loaded where possible

## 🔗 Related Documentation

- **PAGEHEADER_GUIDE.md** - Complete usage guide
- **PAGEHEADER_QUICKREF.js** - Code snippets
- **BEFORE_AFTER_COMPARISON.md** - Design evolution
- **README_PAGEHEADER.md** - Integration checklist

---

This visual reference covers the complete design system for the PageHeader component!
