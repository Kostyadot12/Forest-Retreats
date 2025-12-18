# Design Guidelines: Forest Retreat Website

## Design Approach: Reference-Based (Airbnb + Minimalist Nature Aesthetic)

Drawing inspiration from Airbnb's hospitality UX patterns combined with Scandinavian minimalism and natural aesthetics. The design emphasizes spaciousness, natural imagery, and serene atmosphere.

## Core Design Principles

1. **Nature-First**: Let forest imagery and natural textures dominate
2. **Breathing Space**: Generous whitespace creates calm, retreat-like feeling
3. **Tactile Minimalism**: Simple, organic shapes with subtle depth
4. **Seamless Journey**: Smooth scroll-triggered animations guide discovery

## Typography

**Font System**: 
- Primary: 'Playfair Display' (serif, elegant headings)
- Secondary: 'Inter' (sans-serif, body text)
- Load via Google Fonts CDN

**Hierarchy**:
- Hero H1: 4xl to 6xl, Playfair Display, font-bold
- Section H2: 3xl to 5xl, Playfair Display, font-semibold  
- H3 Subheadings: xl to 2xl, Inter, font-medium
- Body: base to lg, Inter, font-normal, leading-relaxed
- Small Text: sm, Inter, tracking-wide (for labels, captions)

## Layout & Spacing

**Spacing Scale**: Use Tailwind units of 4, 8, 12, 16, 20, 24, 32
- Section padding: py-20 (desktop), py-12 (mobile)
- Container max-width: max-w-7xl
- Content blocks: space-y-8 to space-y-16
- Grid gaps: gap-8 (desktop), gap-6 (mobile)

**Grid System**:
- House catalog: 2 columns (lg:grid-cols-2)
- Features/Benefits: 3 columns (lg:grid-cols-3)
- Services: 2 columns with image-text split

## Component Library

### Navigation
- Fixed transparent header with blur backdrop (backdrop-blur-md)
- Smooth scroll anchors to sections
- Logo left, menu center, CTA button right
- Mobile: Hamburger menu with slide-in drawer

### Hero Section
- Full viewport height (min-h-screen)
- Large background image with subtle overlay
- Centered headline + subheadline + primary CTA
- Scroll indicator at bottom
- Buttons on images: Use backdrop-blur-sm bg-white/20 for glass effect

### House Cards
- Large image with 16:10 aspect ratio
- Overlay gradient on hover revealing details
- Title, capacity icon, size, price
- "View Details" CTA appears on hover
- Border-radius: rounded-2xl
- Shadow: shadow-lg on hover (transition-all duration-300)

### Service Sections (Sauna, Bath Tub)
- Split layout: Image 50% / Content 50%
- Alternate image left/right between sections
- Include pricing, duration, capacity prominently
- Icons for key features

### Benefits Grid
- Icon + Heading + Short description
- Icons: Use Lucide React (Trees, MapPin, PawPrint, etc.)
- Centered text alignment
- Hover: subtle scale transform (scale-105)

### Booking Form
- Clean, spacious inputs with labels
- Date picker, guest selector, textarea for requests
- Large submit button
- Contact info sidebar (phone, email)

### Footer
- Multi-column: About, Navigation, Contact, Social
- Simple, text-focused
- Copyright and legal links

## Animations

**Scroll Animations** (Framer Motion):
- Fade in + slide up for sections (y: 50 to 0, opacity: 0 to 1)
- Stagger children in grids (0.1s delay between items)
- Parallax on hero background (subtle, slow)

**Micro-interactions**:
- Button hover: scale-105, shadow increase
- Card hover: shadow-2xl, subtle lift
- Image hover: slight zoom (scale-110) within container
- Link underline: expand from center (transition-all)

**Keep animations subtle** - duration: 500-700ms, ease-out timing

## Images

### Hero Section
Large, cinematic forest/cabin image:
- High-quality photo of cabins in forest setting at golden hour
- Slightly desaturated for text legibility
- Dimensions: 1920x1080 minimum
- Position: center, cover

### House Galleries
Each house needs 6-8 photos:
- Exterior shots (forest view, terrace)
- Interior living spaces (cozy, warm lighting)
- Bedroom close-ups
- Sauna/bath facilities
- Outdoor amenities (fire pit, BBQ area)

### Service Sections
- Lifestyle imagery: People enjoying sauna, bath tub in forest
- Close-ups of wood textures, steam, natural materials
- Dimensions: 800x600 minimum

### Benefits/Features
- Optional: Icon-based (no photos needed)
- Or small circular images (400x400) for visual interest

## Responsive Behavior

**Breakpoints**:
- Mobile: < 640px (stack everything)
- Tablet: 640-1024px (2-column grids)
- Desktop: > 1024px (full layouts)

**Mobile Optimizations**:
- Hero: 70vh height, smaller text
- House cards: Full width, vertical stack
- Services: Image above content
- Forms: Single column
- Navigation: Hamburger menu

## Accessibility

- Focus states: ring-2 ring-offset-2 (forest green)
- Alt text for all images
- ARIA labels for icon buttons
- Sufficient contrast ratios (AA standard)
- Keyboard navigation support

## Key Pages Structure

**Homepage Flow**:
1. Hero (with booking CTA)
2. About/Philosophy (2 columns: text + image)
3. Houses Overview (grid of 4 cards)
4. Services (Sauna + Bath sections)
5. Benefits (3-column grid)
6. Booking Form
7. Footer

**House Detail Pages**:
1. Image gallery (large main + thumbnails)
2. Specifications grid
3. Amenities list with icons
4. Pricing table
5. Booking widget (sticky sidebar)

This creates a luxurious yet accessible forest retreat experience that feels modern, peaceful, and inviting.