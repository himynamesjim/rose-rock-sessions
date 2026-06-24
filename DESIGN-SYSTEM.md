# Design System

## Color Palette

```css
--background:     #1a1512  /* Deep warm charcoal/espresso */
--foreground:     #f5f5f0  /* Off-white text */
--accent:         #b5562f  /* Rust/terracotta (primary action color) */
--accent-hover:   #9d4526  /* Darker rust (hover state) */
--card-bg:        #231e1a  /* Slightly lighter than background */
--border:         #3a342f  /* Subtle border color */
```

### Color Usage

| Element | Color | Usage |
|---------|-------|-------|
| Main background | `#1a1512` | Body, main content area |
| Cards | `#231e1a` | Session cards, playlists, settings panels |
| Primary buttons | `#b5562f` | CTAs, play buttons, active nav |
| Borders | `#3a342f` | Card borders, dividers, input borders |
| Text (primary) | `#f5f5f0` | Headlines, body text |
| Text (secondary) | `#d1d1d1` | Descriptions, metadata |
| Text (tertiary) | `#a1a1a1` | Timestamps, secondary info |

## Typography

### Font Families

```css
--font-display: 'Playfair Display', serif;  /* Headlines */
--font-sans:    'Inter', system-ui, sans-serif;  /* Body, UI */
```

### Type Scale

| Element | Font | Size | Weight | Usage |
|---------|------|------|--------|-------|
| Hero headline | Playfair Display | 6xl (60px) | Bold | Hero banners |
| Page title | Playfair Display | 4xl (36px) | Bold | Page headers |
| Section title | Playfair Display | 2xl (24px) | Bold | Content sections |
| Card title | Inter | base (16px) | Semibold | Session/playlist names |
| Body text | Inter | base (16px) | Regular | Descriptions, paragraphs |
| Metadata | Inter | sm (14px) | Regular | Dates, durations |
| Nav items | Inter | sm (14px) | Medium | Sidebar navigation |

## Spacing

```css
--spacing-section: 4rem (64px)  /* Between major sections */
```

- **Card padding:** 1rem (16px)
- **Section margins:** 3rem (48px)
- **Grid gap:** 1.5rem (24px)
- **Button padding:** 0.75rem 1.5rem (12px 24px)

## Components

### SessionCard
- Aspect ratio: 1:1 (square)
- Border radius: 12px
- Border: 1px solid `var(--border)`
- Hover: border color → `var(--accent)`, scale 1.02
- Overlay: Dark gradient bottom to top
- Play button: Circular, 56px, centered on hover
- NEW badge: Top right, rust background

### PlaylistCard
- Same as SessionCard
- Shows session count instead of date

### ArtistCircle
- Size: 128px × 128px
- Border radius: 50% (circular)
- Border: 2px solid `var(--border)`
- Hover: border → `var(--accent)`, scale 1.1

### Buttons

**Primary (Accent)**
```css
background: var(--accent);
color: white;
padding: 12px 24px;
border-radius: 8px;
hover: var(--accent-hover);
```

**Secondary**
```css
background: rgba(255, 255, 255, 0.1);
color: white;
padding: 12px 24px;
border-radius: 8px;
hover: rgba(255, 255, 255, 0.2);
```

**Icon Button**
```css
padding: 12px;
border-radius: 8px;
border: 1px solid var(--border);
hover: border-color var(--accent);
```

### Input Fields

```css
background: var(--background);
border: 1px solid var(--border);
border-radius: 8px;
padding: 12px 16px;
focus: border-color var(--accent);
```

### Navigation

**Sidebar**
- Width: 256px (64 * 4)
- Background: #0f0d0b (darker than main)
- Active item: Full accent background
- Hover: rgba(255, 255, 255, 0.05)

**Top Bar**
- Height: 64px
- Background: rgba(15, 13, 11, 0.95) with backdrop blur
- Search input: Centered, max-width 512px

**Audio Player**
- Height: 96px
- Background: #0f0d0b
- Play button: 40px circular, accent background
- Waveform: 60 bars, decorative

## Layout Grid

- **Mobile:** 2 columns
- **Tablet (md):** 3 columns
- **Desktop (lg):** 4 columns
- **Large (xl):** 5 columns

## Iconography

- Icon library: lucide-react
- Default size: 20px (w-5 h-5)
- Large icons: 24px (w-6 h-6)
- Accent color on hover
- Consistent stroke width

## Image Treatment

- All images use dark gradient overlays for text legibility
- Gradient: `from-black/80 via-black/20 to-transparent`
- Images scale slightly (1.05–1.1x) on hover
- Picsum photos with consistent seeds for stability

## Animations

- Transitions: 200–300ms
- Easing: Default CSS easing
- Hover scale: 1.02–1.05x
- Button press: Scale 0.98x (optional)

## Accessibility

- Focus states: Accent border on keyboard focus
- Color contrast: WCAG AA compliant
- Semantic HTML throughout
- aria-labels on icon-only buttons (to be added)

---

**Design Philosophy:** Warm, intimate, editorial. Like a candlelit listening room with framed photos on wood-paneled walls. Premium but approachable.
