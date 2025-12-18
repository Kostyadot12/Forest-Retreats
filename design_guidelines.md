# Design Guidelines: Forest Retreat Website (Barnhouse-Inspired)

## Design Approach: Barnhouse.rent Inspired

A modern, minimalist vacation rental website inspired by barnhouse.rent. Clean layouts, prominent pricing, horizontal image cards with text overlays, and smooth scroll animations. Forest color palette maintained.

## Core Design Principles

1. **Content-First**: Large images, prominent pricing, clear CTAs
2. **Horizontal Flow**: Alternating image/text sections for services
3. **Marquee Movement**: Scrolling ticker for key benefits
4. **Tabbed Navigation**: Concept tabs for quick info access
5. **Grid Gallery**: Masonry-style photo display

## Page Structure (barnhouse.rent style)

1. **Hero** - Full viewport with dark overlay, marquee ticker at bottom
2. **Concept** - Tabbed cards (Digital Detox, Eco, SPA, Pet-friendly)
3. **Houses** - 2-column grid, large images, prominent pricing
4. **Features** - 3-column icon grid with descriptions
5. **Services** - Alternating image/text horizontal cards
6. **Promotions** - 3-column discount cards with badges
7. **Gallery** - Masonry photo grid
8. **FAQ** - Accordion questions
9. **Booking** - Form + contact info sidebar
10. **Footer** - Multi-column links

## Typography

**Font System**: 
- Primary: 'Playfair Display' (serif, elegant headings)
- Secondary: 'Inter' (sans-serif, body text)

**Hierarchy**:
- Hero H1: 3xl to 7xl, Playfair Display, font-bold
- Section H2: 3xl to 5xl, Playfair Display, font-semibold
- H3 Subheadings: 2xl to 3xl, Playfair Display, font-semibold
- Body: base to lg, Inter, font-normal, leading-relaxed
- Labels: xs to sm, Inter, tracking-widest, uppercase

## Layout & Spacing

**Spacing Scale**:
- Section padding: py-20 lg:py-28
- Container: max-w-7xl
- Grid gaps: gap-6 to gap-14

**Grid Patterns**:
- Houses: md:grid-cols-2 gap-10 lg:gap-14
- Features: sm:grid-cols-2 lg:grid-cols-3 gap-6
- Promotions: md:grid-cols-3 gap-6
- Gallery: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3

## Component Patterns

### Hero Section
- Full viewport, dark gradient overlay
- Centered large headline + subheadline
- Two CTA buttons (primary + outline with glass effect)
- Phone number below buttons
- Marquee ticker at bottom with icons
- Scroll indicator above ticker

### Concept Tabs
- Horizontal button tabs (mobile: flex-wrap)
- Card displays active concept with icon + description
- Smooth tab transitions

### House Cards
- Large 4:3 aspect image
- Gradient overlay at bottom
- Name + guest count on image
- Features checkmarks below
- Prominent "from X,XXX р." pricing
- Book button aligned right

### Services
- Full-width alternating sections
- Image on left/right (alternating)
- Service name + description
- Duration + capacity badges
- Extras list if available
- Large pricing + CTA

### Promotions
- Cards with badge in top-right corner
- Icon + title + description
- Three promotional offers

### Gallery
- Masonry grid layout
- Hover scale effect on images
- First and sixth images span 2 columns

### FAQ Accordion
- Radix Accordion component
- Question as trigger, answer as content
- Collapsible single mode

## Animations

**Framer Motion**:
- Fade in + slide up for sections (y: 30-50 to 0)
- Marquee: infinite horizontal scroll (30s duration)
- Stagger children: 0.05-0.15s delay
- Tab content: opacity + y transition

**Interactions**:
- Image hover: scale-105 (duration-500 or duration-700)
- Button hover: built-in elevate system
- Card click: opens modal

## Color Usage

Forest palette with CSS custom properties:
- Primary: Deep forest green (--primary)
- Background: Light cream/white (--background)
- Card: Slightly elevated surface (--card)
- Muted: Secondary text and icons
- Accents: Orange for fire/sauna, Blue for water/bath

## Responsive Behavior

**Breakpoints**:
- Mobile: < 640px (single column)
- Tablet: 640-1024px (2-column grids)
- Desktop: > 1024px (full layouts)

**Mobile Optimizations**:
- Hero: smaller text, stacked buttons
- Houses: single column
- Features: 2-column
- Services: stacked image above content
- Navigation: hamburger menu with slide-in panel

## Key Differences from Original

1. Replaced About section with Concept tabs
2. Added marquee ticker to hero
3. Larger house card images with overlay text
4. Added Features grid section
5. Added Promotions section
6. Added Gallery section
7. Added FAQ accordion
8. More nav items in header/mobile menu
