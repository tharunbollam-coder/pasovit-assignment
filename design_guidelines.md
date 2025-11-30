# E-Commerce Clothing Store - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from established e-commerce platforms like Shopify, ASOS, and Zara for proven product browsing and checkout patterns. Focus on clean, functional design that prioritizes product discovery and conversion.

## Core Design Principles
1. **Product-First**: Visual hierarchy emphasizes product imagery and clear pricing
2. **Frictionless Navigation**: Intuitive filtering and search with minimal clicks to purchase
3. **Trust & Clarity**: Clean layouts that build confidence in the buying process
4. **Responsive Grid Systems**: Flexible product grids that adapt across devices

---

## Typography System

**Font Stack**: 
- Primary: 'Inter' or 'Roboto' from Google Fonts for clean readability
- Fallback: system-ui, sans-serif

**Hierarchy**:
- Hero/Page Titles: text-4xl to text-5xl, font-semibold
- Section Headers: text-2xl to text-3xl, font-semibold
- Product Names: text-lg, font-medium
- Body Text: text-base, font-normal
- Small Text (labels, metadata): text-sm
- Price Display: text-xl to text-2xl, font-bold

---

## Layout System

**Spacing Units**: Use Tailwind spacing primitives consistently
- Primary spacing: 4, 6, 8, 12, 16 (p-4, mb-8, gap-6, etc.)
- Section padding: py-12 to py-16 for desktop, py-8 for mobile
- Container: max-w-7xl mx-auto px-4

**Grid System**:
- Product Grid: grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6
- Category Filter Sidebar: Desktop uses 1/4 width sidebar + 3/4 products grid
- Mobile: Stack filters above products with collapse/expand

---

## Component Library

### Navigation
- **Header**: Sticky top navigation with logo left, search center, cart/account icons right
- **Search Bar**: Prominent with icon, min-w-[300px] on desktop
- **Category Menu**: Horizontal list on desktop, hamburger menu on mobile
- **User Actions**: Login/Register buttons or user avatar dropdown

### Product Components
- **Product Card**: 
  - Image (aspect-ratio-square or 3:4)
  - Product name (truncate after 2 lines)
  - Price (prominent)
  - Size indicator or "View Details" link
  - Hover: Subtle scale or border effect
  
- **Product Detail Page**:
  - Two-column layout: Image gallery (60%) + Product info (40%)
  - Image Gallery: Main image with thumbnail strip below
  - Size Selector: Button group with active state
  - Stock Indicator: Small badge
  - Add to Cart: Large primary button
  - Product Description: Expandable accordion sections

### Filters & Search
- **Filter Panel**:
  - Category checkboxes
  - Size multi-select buttons
  - Price range slider or min/max inputs
  - "Apply Filters" and "Clear All" buttons
  - Active filter tags with remove icons

### Cart & Checkout
- **Cart Page**:
  - Line items with thumbnail, name, size, quantity selector, price
  - Subtotal summary in sidebar (desktop) or bottom (mobile)
  - "Continue Shopping" and "Proceed to Checkout" CTAs
  
- **Checkout**:
  - Single-column form with clear sections (Contact, Shipping, Payment)
  - Order summary sidebar (desktop) or collapsible section (mobile)
  - Progress indicator (Cart → Checkout → Confirmation)

### Forms
- **Input Fields**:
  - Border: border rounded-md
  - Padding: px-4 py-2
  - Focus: ring-2 focus state
  - Error states: border-red with error message below
  - Labels: text-sm font-medium mb-1

### Buttons
- **Primary CTA**: px-6 py-3, rounded-md, font-medium
- **Secondary**: Border variant with transparent background
- **Icon Buttons**: Square or circular for cart, favorites, close actions

### Feedback Elements
- **Loading States**: Skeleton screens for product grids, spinners for actions
- **Empty States**: Centered with icon, message, and action button
- **Toast Notifications**: Top-right corner for cart additions, errors
- **Badges**: Small pills for "Out of Stock", "New", sale tags

---

## Page-Specific Layouts

### Home Page
1. **Hero Section**: Full-width banner (h-[500px]) with seasonal collection image and CTA overlay
2. **Featured Categories**: 3-column grid with category cards
3. **New Arrivals**: Horizontal scrollable product carousel or 4-column grid
4. **Call to Action**: Email signup or promo banner

### Product Listing Page
- Filter sidebar (desktop) or drawer (mobile)
- Results header with count and sort dropdown
- Product grid with pagination or infinite scroll
- "Back to top" button for long pages

### Product Detail Page
- Breadcrumb navigation at top
- Gallery + Info two-column split
- Related products section at bottom
- Customer reviews (optional placeholder)

### Cart Page
- Header: "Shopping Cart (X items)"
- Cart items list
- Summary card with subtotal
- Promo code input field
- CTAs: Continue Shopping (secondary) + Checkout (primary)

### Checkout Page
- Multi-step or single-page form
- Order summary always visible
- Form sections with clear headings
- Place Order button (large, primary)

### Order Confirmation
- Success icon/illustration
- Order number prominently displayed
- Order details summary
- "Continue Shopping" CTA

---

## Images

**Hero Image**: 
- Large full-width banner (1920x600px minimum) showcasing clothing collection
- Use high-quality fashion photography with models or lifestyle shots
- Placement: Homepage hero section with semi-transparent overlay for text readability

**Product Images**:
- Square or portrait aspect ratio (3:4 recommended)
- Placeholder URLs from Unsplash (search: "clothing", "fashion", "apparel")
- Multiple angles for product detail page (front, back, detail shots)

**Category Images**:
- Featured category cards with representative product photos
- 400x500px minimum for category tiles

**No Images Needed For**: Forms, cart items (use thumbnails), checkout, authentication pages

---

## Animations & Interactions

**Minimal Approach** (per assignment guidelines):
- Product card hover: Subtle scale (scale-105) or border highlight only
- Button states: Standard hover/active with no custom animations
- Page transitions: None or instant
- Loading: Simple spinners, no elaborate animations
- Avoid: Auto-playing carousels, parallax effects, complex scroll animations

---

## Accessibility

- All form inputs have associated labels
- Buttons have clear focus states (ring-2)
- Images have alt text descriptions
- Color contrast meets WCAG AA standards
- Keyboard navigation support for all interactive elements
- Error messages are descriptive and helpful

---

## Mobile Responsiveness

- Navigation collapses to hamburger menu
- Product grid adjusts: 1 column mobile, 2 tablet, 4 desktop
- Filters become drawer/modal on mobile
- Touch-friendly tap targets (min 44x44px)
- Simplified checkout form layout for mobile