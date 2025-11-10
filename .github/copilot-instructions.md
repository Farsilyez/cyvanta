# Cyvanta Project AI Instructions

## Project Overview
Cyvanta is a frontend-focused cybersecurity content and e-commerce platform. The project uses vanilla JavaScript, CSS, and HTML with a modular structure focused on maintainability and security.

## Key Architecture Points

### Frontend Structure
- `index.html` - Single page application with section-based navigation
- `css/styles.css` - CSS using CSS variables for theming and glass-morphism design
- `js/scripts.js` - Client-side rendering and cart management

### Data Flow
- Content (posts/products) currently uses static data in `scripts.js`
- Cart state persists in localStorage (`CART_KEY = 'cyvanta_cart_v1'`)
- Forms (newsletter, checkout) are placeholder implementations

## Development Patterns

### CSS Architecture
- Uses CSS variables in `:root` for consistent theming:
  ```css
  :root {
    --glass-alpha: 0.12;
    --glass-border: rgba(255,255,255,0.05);
    --max-width: 1100px;
  }
  ```
- Glass morphism implementation via base `.glass` class:
  ```css
  .glass {
    background: rgba(var(--maroon-rgb), var(--glass-alpha));
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(8px) saturate(1.1);
  }
  ```

### Responsive Design System

#### Breakpoint Strategy
```css
/* Tablet and smaller */
@media (max-width: 1000px) {
  .hero-inner { grid-template-columns: 1fr }
  .glass-grid { grid-template-columns: repeat(2, 1fr) }
}

/* Mobile phones */
@media (max-width: 600px) {
  .glass-grid { grid-template-columns: 1fr }
  .hero-content h1 { font-size: 1.6rem }
}
```

#### Layout Transformations
1. Grid Systems
   - Desktop: 3-column layout with gap: 1rem
   - Tablet: 2-column adaptive grid
   - Mobile: Single column for readability
   - Classes: `.glass-grid`, `.posts-grid`, `.products-grid`

2. Navigation Pattern
   - Desktop: Horizontal flex nav with ghost buttons
   - Tablet/Mobile: 
     - Hamburger toggle (☰) appears
     - Nav transforms to vertical stack
     - Smooth show/hide with display: flex/none

3. Component Adaptations
   - Hero Section:
     ```css
     .hero-inner {
       display: grid;
       grid-template-columns: 1fr 420px; /* Desktop */
       gap: 2rem;
     }
     ```
   - Cart Drawer:
     - Fixed width: 340px
     - Transform-based animation
     - Full-height overlay on mobile
     - Hardware-accelerated transitions

4. Touch Optimizations
   - Larger tap targets on mobile (min 44px)
   - Cart drawer swipe gesture ready
   - Adequate spacing for touch accuracy

#### Performance Patterns
- `backdrop-filter` with selective blur
- Transform-based animations
- Responsive images with loading="lazy"
- Mobile-first CSS organization

### JavaScript Patterns
- Event delegation for dynamic content (e.g., add-to-cart buttons)
- HTML escaping required for user-facing content via `escapeHtml()`
- Client-side only prototype - server integration TODOs marked in comments

## Integration Points
- Payment processing: Placeholder for Stripe/PayPal integration
- Newsletter: Ready for Mailchimp/ConvertKit integration
- Ad slots: Prepared for AdSense/ad partner integration
- Content: Structured for API/CMS integration

## Common Tasks

### Adding New Products
Add to products array in `scripts.js`:
```js
{ id: 'unique-id', title: "Product Name", price: 99.99, img: "image-url" }
```

### Adding Blog Posts
Add to posts array in `scripts.js`:
```js
{ id: nextId, title: "Post Title", excerpt: "Brief summary", date: "YYYY-MM-DD" }
```

### Security Considerations
- Always escape HTML content using `escapeHtml()` function
- Use HTTPS URLs for external resources (images, fonts)
- Implement server-side validation before adding payment processing

## Production TODOs
See comments in `scripts.js` for:
- Server-side implementation requirements
- Payment processing integration
- Newsletter service integration
- Analytics and ad partner setup