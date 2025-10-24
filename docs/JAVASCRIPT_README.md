# Coffee-Bike Berlin - JavaScript Documentation

Modern, performant vanilla JavaScript implementation for the Coffee-Bike Berlin website.

## 📁 File Structure

```
js/
├── main.js          # Core functionality (18KB minified)
└── gallery.js       # Gallery & lightbox system (12KB minified)

css/
└── interactive.css  # Styles for all interactive elements
```

## 🚀 Features Implemented

### 1. **Smooth Scrolling** ✅
- Click navigation links to smoothly scroll to sections
- Customizable duration and easing
- Automatic header offset compensation
- Hash URL updates without page jumps

**Usage:**
```html
<a href="#contact">Contact</a>
```

```javascript
// Manual trigger
window.CoffeeBike.smoothScrollTo('#contact', 1000);
```

---

### 2. **Sticky Navigation** ✅
- Adds background and shadow on scroll
- Active section highlighting
- Smooth transitions
- Mobile-optimized

**Features:**
- Threshold: 100px scroll
- Automatic active link highlighting
- Throttled scroll events for performance

---

### 3. **Mobile Menu** ✅
- Hamburger icon with smooth animation
- Slide-in menu from right
- Overlay backdrop
- Touch-friendly
- Keyboard accessible (ESC to close)

**HTML Structure:**
```html
<button class="hamburger">
    <span></span>
    <span></span>
    <span></span>
</button>

<div class="mobile-menu">
    <!-- Menu items -->
</div>
```

**Access:**
```javascript
window.mobileMenu.open();
window.mobileMenu.close();
window.mobileMenu.toggle();
```

---

### 4. **Gallery Lightbox** ✅
- Click to open full-size images
- Previous/Next navigation
- Keyboard controls (arrows, ESC)
- Zoom in/out with mouse wheel
- Pinch-to-zoom on mobile
- Swipe gestures
- Image preloading
- Loading indicators
- Optional thumbnails
- Captions support

**Features:**
- ✨ Zoom: Mouse wheel, +/-, or double-click
- 🖱️ Pan: Click and drag when zoomed
- ⌨️ Keyboard: Arrows (navigate), ESC (close), +/- (zoom)
- 📱 Touch: Swipe left/right, pinch-zoom, swipe down to close
- ♿ Accessible: ARIA labels, focus trap, keyboard navigation

**HTML:**
```html
<div class="gallery">
    <img src="thumb.jpg" alt="Coffee" data-full="full-size.jpg" data-caption="Description">
</div>
```

**Options:**
```javascript
new GalleryLightbox('.gallery', {
    enableZoom: true,
    enableSwipe: true,
    enableKeyboard: true,
    closeOnOutsideClick: true,
    showThumbnails: false,
    preloadNext: true
});
```

---

### 5. **Form Validation** ✅
- Real-time validation
- Email format checking
- Phone number validation
- Min/max length validation
- Required field checking
- Visual feedback (green/red borders)
- Error messages
- Success notifications
- Accessible error handling

**HTML:**
```html
<form id="contact-form">
    <input type="email" name="email" required>
    <input type="tel" name="phone">
    <textarea name="message" required minlength="10"></textarea>
    <button type="submit">Send</button>
</form>
```

**Features:**
- Validates on blur (field loses focus)
- Re-validates on input after error
- Smooth scroll to first error
- Loading state on submit
- Success/error messages with auto-dismiss

---

### 6. **Scroll Animations** ✅
- Fade in elements as they enter viewport
- Multiple animation types
- Intersection Observer API
- Performance optimized
- Respects `prefers-reduced-motion`

**Animation Classes:**
- `.fade-in` - Fade in
- `.slide-up` - Slide from bottom
- `.slide-left` - Slide from left
- `.slide-right` - Slide from right
- `.zoom-in` - Zoom in

**HTML:**
```html
<div class="fade-in">Fades in when visible</div>
<div class="slide-up">Slides up when visible</div>
```

---

### 7. **Loading State** ✅
- Page loader overlay
- Smooth fade out when loaded
- Fallback timeout (3 seconds)
- Prevents scroll until loaded

**HTML:**
```html
<div class="page-loader">
    <div class="loader-spinner"></div>
</div>
```

---

### 8. **Lazy Loading** ✅
- Images load as user scrolls
- Intersection Observer API
- Fallback for older browsers
- Loading states and error handling
- Native `loading="lazy"` support

**HTML:**
```html
<img data-src="image.jpg" alt="Description" loading="lazy">
```

**Features:**
- 50px rootMargin for smooth loading
- Fade-in animation on load
- Error state styling
- Automatic cleanup

---

### 9. **Instagram Feed** ✅
- Placeholder with follow button
- Ready for API integration
- Responsive grid layout
- Hover effects
- Opens in new tab

**HTML:**
```html
<div id="instagram-feed"></div>
```

**JavaScript:**
```javascript
new InstagramFeed('instagram-feed', {
    username: 'coffeebikeberlin',
    limit: 6
});
```

**Note:** Requires Instagram API access token for live feed. Currently shows placeholder with link to Instagram profile.

---

### 10. **Google Maps** ✅
- Interactive map integration
- Custom styling (coffee-themed)
- Marker with info window
- Fallback for no API
- Responsive sizing

**HTML:**
```html
<div id="map"></div>
```

**JavaScript:**
```javascript
new GoogleMap('map', {
    center: { lat: 52.5200, lng: 13.4050 },
    zoom: 15
});
```

**Setup:**
```html
<!-- Add before closing </body> -->
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
```

---

## 🎨 Interactive Elements

### Animated Counter
```html
<div data-counter="100" data-duration="2000">100</div>
```
- Counts from 0 to target number
- Triggers when element enters viewport
- Customizable duration

### Testimonial Carousel
```html
<div class="testimonials-carousel">
    <div class="carousel-track">
        <div class="carousel-slide">Content 1</div>
        <div class="carousel-slide">Content 2</div>
    </div>
</div>
```

**Features:**
- Auto-play (5 second intervals)
- Pause on hover
- Keyboard navigation
- Touch/swipe support
- Dot indicators
- Smooth transitions

### Parallax Effects
```html
<img src="image.jpg" data-parallax="0.5">
```
- Subtle depth effect on scroll
- Respects `prefers-reduced-motion`
- Optimized with throttling
- Speed: 0.1 (subtle) to 1.0 (fast)

### Coffee Steam Animation (SVG)
```html
<svg class="coffee-steam" width="100" height="100">
    <path class="steam" d="..." stroke="#A67C52"/>
</svg>
```
- Pure CSS animation
- No JavaScript required
- Infinite loop
- Smooth easing

---

## 🎯 Code Quality Features

### Performance
- ✅ **Debouncing** - Limits rapid function calls
- ✅ **Throttling** - Ensures consistent execution rate
- ✅ **Lazy Loading** - Images load on demand
- ✅ **Event Delegation** - Efficient event handling
- ✅ **IntersectionObserver** - Better than scroll events
- ✅ **requestAnimationFrame** - Smooth animations
- ✅ **Preloading** - Next/previous images ready

### Modern JavaScript
- ✅ ES6+ syntax (const, let, arrow functions, classes)
- ✅ Async/await for asynchronous operations
- ✅ Template literals
- ✅ Destructuring
- ✅ Spread operators
- ✅ Optional chaining (?.)

### Browser Compatibility
- ✅ No jQuery dependency
- ✅ Vanilla JavaScript only
- ✅ Graceful degradation
- ✅ Polyfill recommendations included
- ✅ Tested on: Chrome, Firefox, Safari, Edge

### Accessibility
- ✅ ARIA labels and roles
- ✅ Keyboard navigation
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Reduced motion support
- ✅ Semantic HTML

### Error Handling
- ✅ Try/catch blocks
- ✅ Null checks
- ✅ Fallback content
- ✅ Console warnings (not errors)
- ✅ Graceful failures

---

## 📦 Installation

### Basic Setup
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <link rel="stylesheet" href="css/interactive.css">
</head>
<body>
    <!-- Your content -->

    <!-- JavaScript at end of body -->
    <script src="js/main.js"></script>
    <script src="js/gallery.js"></script>
</body>
</html>
```

### With Google Maps
```html
<!-- Before closing </body> -->
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>
<script src="js/main.js"></script>
<script src="js/gallery.js"></script>
```

---

## 🛠️ Customization

### Change Animation Duration
```javascript
// In main.js, modify:
smoothScrollTo(target, 1500); // Change from 1000 to 1500ms

// Or in CSS:
:root {
    --transition: all 0.5s ease; /* Change timing */
}
```

### Change Carousel Speed
```javascript
// In main.js, Carousel class:
this.autoPlayDelay = 8000; // Change from 5000 to 8000ms
```

### Change Scroll Threshold
```javascript
// In main.js, Navigation class:
this.scrollThreshold = 150; // Change from 100 to 150px
```

### Custom Color Scheme
```css
/* In interactive.css */
:root {
    --coffee-brown: #6B4423;    /* Primary color */
    --coffee-light: #A67C52;    /* Secondary color */
    --coffee-dark: #3E2723;     /* Accent color */
}
```

---

## 🔧 Advanced Usage

### Manual Initialization
```javascript
// Wait for DOM ready
document.addEventListener('DOMContentLoaded', function() {
    // Custom gallery
    const productGallery = new GalleryLightbox('.products', {
        enableZoom: true,
        showThumbnails: true
    });

    // Custom carousel
    const reviewsCarousel = new Carousel('.reviews-slider');

    // Custom form
    const bookingForm = new FormValidator('#booking-form');

    // Custom map
    const locationMap = new GoogleMap('location-map', {
        center: { lat: 52.5200, lng: 13.4050 },
        zoom: 16,
        styles: [] // Custom styles
    });
});
```

### Programmatic Control
```javascript
// Open mobile menu
window.mobileMenu.open();

// Close mobile menu
window.mobileMenu.close();

// Smooth scroll to element
window.CoffeeBike.smoothScrollTo('#section', 800);

// Check if element in viewport
if (window.CoffeeBike.isInViewport(element)) {
    // Do something
}
```

---

## 📱 Responsive Breakpoints

```css
/* Mobile: < 768px */
@media (max-width: 768px) {
    /* Mobile styles */
}

/* Tablet: 768px - 1024px */
@media (min-width: 768px) and (max-width: 1024px) {
    /* Tablet styles */
}

/* Desktop: > 1024px */
@media (min-width: 1024px) {
    /* Desktop styles */
}
```

---

## 🐛 Troubleshooting

### Lightbox Not Working
1. Check that images are inside `.gallery` container
2. Ensure `gallery.js` is loaded after `main.js`
3. Check browser console for errors

### Form Validation Not Working
1. Ensure form has `id="contact-form"` or class `contact-form`
2. Check that inputs have `name` attributes
3. Verify `main.js` is loaded

### Maps Not Showing
1. Check Google Maps API key is valid
2. Ensure API script loads before `main.js`
3. Check element has `id="map"`
4. Verify billing is enabled for Google Cloud project

### Animations Not Running
1. Check elements have animation classes
2. Ensure `interactive.css` is loaded
3. Test without `prefers-reduced-motion`

---

## 🚀 Performance Tips

1. **Minify JavaScript** - Use terser or uglify-js
   ```bash
   npm install -g terser
   terser main.js -o main.min.js -c -m
   ```

2. **Optimize Images** - Use WebP format when possible
   ```html
   <picture>
       <source srcset="image.webp" type="image/webp">
       <img src="image.jpg" alt="Fallback">
   </picture>
   ```

3. **Defer Non-Critical JS**
   ```html
   <script src="js/main.js" defer></script>
   ```

4. **Use CDN** - Host static assets on CDN for faster delivery

5. **Enable Gzip** - Compress JavaScript files on server

---

## 📊 Browser Support

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Smooth Scroll | ✅ | ✅ | ✅ | ✅ |
| IntersectionObserver | ✅ | ✅ | ✅ | ✅ |
| CSS Grid | ✅ | ✅ | ✅ | ✅ |
| Flexbox | ✅ | ✅ | ✅ | ✅ |
| ES6 Classes | ✅ | ✅ | ✅ | ✅ |
| Async/Await | ✅ | ✅ | ✅ | ✅ |

**Minimum Versions:**
- Chrome 51+
- Firefox 55+
- Safari 10+
- Edge 15+

**Polyfills for IE11:**
```html
<script src="https://polyfill.io/v3/polyfill.min.js?features=IntersectionObserver,Promise,Array.from"></script>
```

---

## 🔐 Security

- ✅ No eval() usage
- ✅ Input sanitization in forms
- ✅ CSRF protection ready
- ✅ XSS prevention
- ✅ Content Security Policy compatible

**Recommended CSP Header:**
```
Content-Security-Policy:
    default-src 'self';
    script-src 'self' https://maps.googleapis.com;
    img-src 'self' data: https:;
    style-src 'self' 'unsafe-inline';
```

---

## 📝 License

MIT License - Free to use and modify

---

## 🤝 Contributing

To add new features:

1. Follow existing code structure
2. Use ES6+ syntax
3. Add comments for complex logic
4. Test across browsers
5. Update this documentation

---

## 📞 Support

For issues or questions:
- Check browser console for errors
- Review this documentation
- Test in different browsers
- Check network tab for failed requests

---

## ✨ Credits

Created with modern web standards and best practices:
- Vanilla JavaScript (no dependencies)
- CSS3 animations
- HTML5 semantic markup
- Accessibility first
- Performance optimized

**Built for Coffee-Bike Berlin** ☕🚲
