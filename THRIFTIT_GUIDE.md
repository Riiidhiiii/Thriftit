# Thriftit - Pinterest-Style Thrifting Platform

## Project Overview

Thriftit is a modern, aesthetic e-commerce platform for sustainable fashion. Users can rent, buy, and share pre-loved clothing in a Pinterest-inspired masonry grid layout with full dark/light theme support.

## Design System

### Color Palette
- **Light Mode**: Baby Blue (#b3e5fc) + Coral Accent (#ff9a9e)
- **Dark Mode**: Darker Blue (#5ba3d0) + Vibrant Coral (#ff7a7d)
- **Neutrals**: Light grays and white backgrounds

### Typography
- **Font**: Geist (default), with Geist Mono for code
- **Sizes**: Responsive scaling (mobile-first approach)

### Spacing & Border Radius
- **Border Radius**: 1rem (16px) default
- **Gap/Padding**: Tailwind spacing scale (4px, 8px, 12px, 16px, etc.)

## Folder Structure

```
app/
├── page.tsx                    # Home page with hero & masonry grid
├── layout.tsx                  # Root layout with ThemeProvider
├── globals.css                 # Design tokens & theme variables
├── product/[id]/page.tsx       # Product detail page
├── dashboard/
│   ├── layout.tsx             # Dashboard sidebar layout
│   ├── page.tsx               # Dashboard overview
│   ├── listings/page.tsx      # My listings
│   ├── saved/page.tsx         # Saved items & boards
│   └── orders/page.tsx        # Order tracking
├── signin/page.tsx             # Sign in page
└── signup/page.tsx             # Sign up page

components/
├── Navbar.tsx                  # Sticky navbar with search & categories
├── Hero.tsx                    # Landing page hero section
├── ProductCard.tsx             # Individual product card
├── MasonryGrid.tsx             # Pinterest-style grid container

lib/
├── types.ts                    # TypeScript type definitions
├── mockData.ts                 # Mock data for 12+ items
└── utils.ts                    # Utility functions
```

## Key Features Built

### 1. Design System
- Dual theme support (light/dark) using next-themes
- Custom color tokens in CSS variables
- Responsive design with mobile-first approach
- Smooth animations and transitions

### 2. Navigation
- Sticky navbar with search functionality
- Category dropdown menus (Women, Men, Jewelry, Accessories, Footwear)
- Theme toggle button
- Mobile responsive menu

### 3. Product Browse
- Pinterest-style masonry grid (1-4 columns based on screen size)
- Product cards with:
  - Image gallery
  - Save/heart functionality
  - Quick rent/buy buttons
  - Owner info with ratings
  - Pricing for both rent and buy
- Infinite scroll loading indicator

### 4. Product Detail
- Large image gallery with thumbnails
- Detailed specifications (brand, size, material, condition)
- Pricing breakdown
- Seller information & contact
- Related items section
- Reviews tab

### 5. Dashboard
- User profile overview with stats
- **Listings**: View & manage shared items
- **Saved Items**: Organized into boards
- **Orders**: Track rentals and purchases with status timeline

### 6. Authentication Pages
- Sign In page
- Sign Up page
- Social login options (GitHub, Google)

## Component Usage

### Using the Masonry Grid
```tsx
import MasonryGrid from '@/components/MasonryGrid';
import { mockClothingItems } from '@/lib/mockData';

<MasonryGrid 
  items={mockClothingItems}
  onSaveItem={(id) => console.log('Saved:', id)}
  onLoadMore={() => console.log('Load more')}
/>
```

### Creating a Product Card
```tsx
import ProductCard from '@/components/ProductCard';

<ProductCard 
  item={mockClothingItems[0]}
  isSaved={false}
  onSave={(id) => console.log('Saved:', id)}
/>
```

## Mock Data

Located in `lib/mockData.ts`:
- **12 sample clothing items** with full details
- **4 mock users** with ratings and reviews
- **2 saved boards** example
- Helper functions for categories and subcategories

## Next Steps for Production

1. **Database Integration**
   - Connect to Supabase or Neon PostgreSQL
   - Set up user authentication with Supabase Auth
   - Create database schema for items, users, orders

2. **Image Storage**
   - Integrate Vercel Blob for image uploads
   - Set up image optimization pipeline

3. **Payment Processing**
   - Integrate Stripe for checkout
   - Handle rental period selection
   - Create invoice system

4. **Features to Add**
   - Real user authentication
   - Upload clothing items form
   - Search functionality
   - Advanced filtering
   - Reviews & ratings system
   - Messaging between users
   - Credit/subscription system

## Styling & Customization

All colors are defined as CSS variables in `app/globals.css`. To customize:

1. Update color values in `:root` for light mode
2. Update colors in `.dark` for dark mode
3. Border radius can be adjusted via `--radius` variable
4. All components use semantic design tokens (e.g., `bg-primary`, `text-accent`)

## Performance Optimizations

- Next.js Image component for lazy loading
- Responsive image sizing
- CSS animations with GPU acceleration
- Debounced scroll events
- Mobile-optimized touch targets

## Accessibility

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Color contrast meets WCAG standards
- Focus visible states on interactive elements

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design works on all screen sizes

---

**Status**: Visual foundation complete with mock data. Ready for backend integration and real authentication.
