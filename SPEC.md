# Himalayan Homestay Booking App - SPEC.md

## Concept & Vision

A warm, inviting platform for booking authentic homestays in the misty hills of Darjeeling and Sikkim. The app captures the ethereal beauty of the Himalayas—where tea gardens meet snow-capped peaks, and every stay feels like coming home to a friend's house in the mountains. Users should feel the mist, smell the pine, and taste the mountain air before they even arrive.

## Design Language

### Aesthetic Direction
**"Mountain Mist Modern"** — Soft, muted earth tones layered with crisp whites, evoking morning mists descending through pine forests. Photography-forward design where the homestays themselves are the heroes. Organic shapes and gentle gradients suggest rolling hills and cloud layers.

### Color Palette
- **Primary**: `#2D5A4A` (Deep Forest Green) — buttons, headers, CTAs
- **Secondary**: `#8B7355` (Warm Bark Brown) — accents, borders
- **Accent**: `#D4A574` (Golden Sunrise) — highlights, badges, hover states
- **Background**: `#FAFAF8` (Morning Mist White) — main background
- **Surface**: `#FFFFFF` (Pure White) — cards, modals
- **Text Primary**: `#1F2937` (Mountain Shadow)
- **Text Secondary**: `#6B7280` (Morning Fog)
- **Success**: `#059669` (Valley Green)
- **Error**: `#DC2626` (Sunset Red)

### Typography
- **Headings**: `DM Serif Display` — elegant, editorial feel with mountain character
- **Body**: `Plus Jakarta Sans` — modern, highly readable, warm geometric
- **Fallback**: `Georgia, serif` / `system-ui, sans-serif`

### Spatial System
- Base unit: 8px
- Card padding: 24px
- Section spacing: 64px (desktop), 48px (mobile)
- Max content width: 1280px
- Grid: 12-column on desktop, 4-column on mobile

### Motion Philosophy
- **Page transitions**: Gentle fade + slide up (300ms ease-out)
- **Card hovers**: Lift + shadow deepen (200ms spring)
- **Image reveals**: Scale from 1.02 → 1 with fade (400ms ease-out)
- **Form interactions**: Smooth label float, subtle input glow on focus
- **Loading states**: Pulsing skeleton with gradient shimmer
- **Calendar**: Day cells scale slightly on hover, booked dates have distinct muted state

### Visual Assets
- **Icons**: Lucide React — consistent 1.5px stroke, rounded caps
- **Photography**: Unsplash Himalayan/mountain photography with warm filters
- **Decorative**: Subtle topographic line patterns, cloud-shaped SVG dividers
- **Maps**: Stylized region map as hero background element

## Layout & Structure

### Page Architecture

#### 1. Landing Page (`/`)
- **Hero Section**: Full-width with misty mountain background, tagline overlay, search bar (location dropdown + date range + guest count)
- **Region Quick Links**: Two large cards for Darjeeling & Sikkim with region preview images
- **Featured Homestays**: Horizontal scroll carousel of 6 highlighted properties
- **Why Choose Us**: Three-column feature grid (Authentic Stays, Verified Hosts, Best Prices)
- **Testimonials**: Guest reviews carousel
- **Footer**: Contact, links, social

#### 2. Homestay Listing (`/homestays`)
- **Filters Sidebar** (desktop) / **Filter Sheet** (mobile): Location (district), Price range, Amenities (WiFi, meals included, fireplace, etc.), Capacity
- **Results Grid**: 2-column desktop, 1-column mobile, infinite scroll
- **Sort Options**: Relevance, Price (low/high), Rating, Newest
- **Map Toggle**: Optional map view showing locations

#### 3. Homestay Detail (`/homestay/:id`)
- **Image Gallery**: Hero carousel + thumbnail strip
- **Quick Info Bar**: Location, capacity, price/night, rating
- **Description**: Host introduction, property highlights,当地体验
- **Amenities Grid**: Icon-based amenity list
- **Availability Calendar**: Interactive month view, booked dates grayed
- **Booking Card**: Sticky on desktop, bottom sheet on mobile — date selection, guest count, price calculation, "Book Now" CTA
- **Reviews Section**: Guest ratings & comments
- **Location Map**: Embedded map with nearby attractions
- **House Rules**: Check-in/out times, pet policy, cancellation policy

#### 4. Booking Confirmation (`/booking/:id`)
- **Success Animation**: Confetti or checkmark animation
- **Booking Summary**: Property details, dates, total amount
- **Next Steps**: What to expect, contact host button
- **Actions**: Download receipt, add to calendar, share

#### 5. My Bookings (`/bookings`)
- **Upcoming Tab**: Active/future bookings with modify/cancel options
- **Past Tab**: Completed stays with review prompts
- **Empty State**: Illustrated prompt to explore homestays

#### 6. Host Dashboard (`/host`) — Future Phase
- Listing management, booking calendar, guest communication

### Responsive Strategy
- Mobile-first implementation
- Breakpoints: 640px (sm), 768px (md), 1024px (lg), 1280px (xl)
- Bottom navigation on mobile for key actions
- Touch-friendly date picker with swipe gestures

## Features & Interactions

### Core Features

#### 1. Search & Discovery
- **Location Filter**: Dropdown with regions (Darjeeling district, Sikkim districts: Gangtok, Pelling, Lachung, etc.)
- **Date Range Picker**: Calendar UI with check-in/check-out selection, minimum 1 night
- **Guest Count**: Adults, children, infants selector
- **Instant Search**: Results update as filters change (debounced 300ms)

#### 2. Availability Calendar
- **Month View**: Navigate between months
- **Date States**: Available (clickable), Booked (grayed, strikethrough), Selected (highlighted)
- **Price Display**: Per-night price on each date
- **Range Selection**: Click check-in, click check-out, visual range highlight
- **Real-time Updates**: Booked dates sync across sessions (localStorage)

#### 3. Booking Flow
1. Select dates & guests → Price calculation
2. Review booking details → Confirm
3. Guest Information Form → Name, email, phone, special requests
4. Booking Confirmation → Success state with booking ID

#### 4. Booking Management
- **View Bookings**: List of all user bookings
- **Booking Status**: Confirmed, Pending, Cancelled
- **Cancel Booking**: Confirmation modal, refund policy display
- **Modify Dates**: Open calendar for date changes (subject to availability)

#### 5. Homestay Data
- Pre-populated with 12 realistic homestays across Darjeeling and Sikkim
- Each includes: Name, location, description, amenities, photos, host info, pricing
- Availability seeded with realistic blocked dates

### Interaction Details

#### Search Bar
- Click: Opens location dropdown
- Type: Live filter locations
- Submit: Navigate to `/homestays` with params

#### Homestay Card Hover
- Scale to 1.02
- Shadow deepens
- Image slight zoom (1.05)
- "View Details" button appears

#### Calendar Day Click
- First click: Set check-in (green highlight)
- Second click: Set check-out (range highlight)
- Invalid range: Shake animation, toast error

#### Book Now Button
- Loading state: Spinner + "Processing..."
- Success: Checkmark + redirect to confirmation
- Error: Shake + error toast

### Edge Cases & Error Handling
- **No Results**: Illustrated empty state with suggestions
- **Network Error**: Retry button + cached results if available
- **Invalid Dates**: Toast notification, auto-correct suggestion
- **Booking Conflict**: "Dates no longer available" modal with alternatives
- **Form Validation**: Inline errors, field highlighting

## Component Inventory

### 1. SearchBar
- **Default**: Three inputs (location, dates, guests) in horizontal layout
- **Focus**: Active input expands, others collapse
- **Mobile**: Stacked inputs, full-width dropdowns

### 2. HomestayCard
- **Default**: Image, name, location, price, rating badge
- **Hover**: Lift effect, image zoom, CTA appears
- **Loading**: Skeleton with shimmer
- **Booked**: Optional "Fully Booked" overlay badge

### 3. AvailabilityCalendar
- **Default**: Month grid with navigation arrows
- **Day States**: Available, Unavailable, Selected, Range, Today
- **Disabled**: Past dates grayed out

### 4. BookingCard
- **Default**: Date summary, guest count, price breakdown, CTA
- **Sticky**: Fixed position on scroll (desktop)
- **Loading**: Calculating price spinner

### 5. BookingListItem
- **Default**: Property thumbnail, dates, status badge, actions
- **Upcoming**: Cancel button visible
- **Past**: "Leave Review" prompt

### 6. RegionCard
- **Default**: Large image, region name, homestay count
- **Hover**: Image zoom, overlay darken

### 7. AmenityBadge
- **Default**: Icon + label in pill shape
- **Variants**: Check-in type (included, extra cost, not available)

### 8. Toast Notifications
- **Success**: Green accent, checkmark icon
- **Error**: Red accent, alert icon
- **Info**: Blue accent, info icon
- **Auto-dismiss**: 4 seconds

## Technical Approach

### Architecture
- **Framework**: React 19 with TypeScript
- **Styling**: TailwindCSS 4.x with custom theme
- **Routing**: React Router v7
- **State**: React Context + useReducer for global state (bookings, auth)
- **Storage**: localStorage for bookings persistence (IndexedDB for offline)
- **Forms**: React Hook Form with Zod validation

### Data Model

```typescript
interface Homestay {
  id: string;
  name: string;
  location: {
    region: 'darjeeling' | 'sikkim';
    district: string;
    village: string;
    coordinates: { lat: number; lng: number };
  };
  description: string;
  highlights: string[];
  amenities: string[];
  images: string[];
  host: {
    name: string;
    image: string;
    responseTime: string;
  };
  pricing: {
    basePrice: number;
    currency: 'INR';
    cleaningFee: number;
  };
  capacity: {
    guests: number;
    bedrooms: number;
    beds: number;
    bathrooms: number;
  };
  rules: {
    checkIn: string;
    checkOut: string;
    petsAllowed: boolean;
    smokingAllowed: boolean;
  };
  rating: number;
  reviewCount: number;
}

interface Booking {
  id: string;
  homestayId: string;
  guestInfo: {
    name: string;
    email: string;
    phone: string;
    specialRequests?: string;
  };
  dates: {
    checkIn: string; // ISO date
    checkOut: string;
  };
  guests: {
    adults: number;
    children: number;
    infants: number;
  };
  pricing: {
    nights: number;
    pricePerNight: number;
    subtotal: number;
    cleaningFee: number;
    total: number;
  };
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}
```

### Storage Strategy
- **Homestays**: Static data file (JSON)
- **Bookings**: localStorage with JSON serialization
- **Search Filters**: URL search params
- **User Preferences**: localStorage

### Key Implementation Notes
- All monetary values in INR (₹)
- Dates stored as ISO strings, displayed in IST
- Responsive images with lazy loading
- Debounced search for performance
- Optimistic UI updates for booking actions
