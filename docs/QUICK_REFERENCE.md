# Coffee-Bike Berlin - JavaScript Quick Reference Card

## 🎯 Essential File Paths

```
/Users/m./berlinwebsites/290_Coff'e-Bike/js/main.js
/Users/m./berlinwebsites/290_Coff'e-Bike/js/gallery.js
/Users/m./berlinwebsites/290_Coff'e-Bike/css/interactive.css
```

## 🚀 Quick Implementation Guide

### 1. Smooth Scrolling (Auto-enabled)
```html
<a href="#contact">Contact</a>
```

### 2. Sticky Navigation (Auto-enabled)
```html
<nav class="navbar">...</nav>
```

### 3. Mobile Menu
```html
<button class="hamburger">
    <span></span>
    <span></span>
    <span></span>
</button>
<div class="mobile-menu">...</div>
```

### 4. Gallery Lightbox
```html
<div class="gallery">
    <img src="thumb.jpg" data-full="large.jpg" data-caption="Text">
</div>
```

### 5. Form Validation
```html
<form id="contact-form">
    <input type="email" name="email" required>
    <button type="submit">Send</button>
</form>
```

### 6. Scroll Animations
```html
<div class="fade-in">...</div>
<div class="slide-up">...</div>
<div class="slide-left">...</div>
<div class="slide-right">...</div>
<div class="zoom-in">...</div>
```

### 7. Lazy Loading
```html
<img data-src="image.jpg" loading="lazy" alt="...">
```

### 8. Animated Counter
```html
<div data-counter="100" data-duration="2000">100</div>
```

### 9. Testimonial Carousel
```html
<div class="testimonials-carousel">
    <div class="carousel-track">
        <div class="carousel-slide">Item 1</div>
        <div class="carousel-slide">Item 2</div>
    </div>
</div>
```

### 10. Parallax Effect
```html
<img src="image.jpg" data-parallax="0.5">
```

### 11. Google Maps
```html
<div id="map"></div>
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_KEY"></script>
```

### 12. Instagram Feed
```html
<div id="instagram-feed"></div>
```

## 🎨 CSS Classes Reference

### Animation Classes
- `.fade-in` - Fade in when visible
- `.slide-up` - Slide up from bottom
- `.slide-left` - Slide in from left
- `.slide-right` - Slide in from right
- `.zoom-in` - Zoom in effect

### State Classes
- `.scrolled` - Added to nav on scroll
- `.active` - Active navigation link
- `.loaded` - Image loaded successfully
- `.error` - Form field with error
- `.success` - Form field validated

### Layout Classes
- `.gallery` - Gallery container
- `.lightbox` - Lightbox overlay
- `.carousel` - Carousel container
- `.mobile-menu` - Mobile navigation
- `.page-loader` - Loading screen

## ⌨️ Keyboard Shortcuts

### Lightbox
- `←` / `→` - Previous/Next image
- `Esc` - Close lightbox
- `+` / `-` - Zoom in/out
- `0` - Reset zoom

### Mobile Menu
- `Esc` - Close menu

### Carousel
- `←` / `→` - Previous/Next slide

## 🛠️ JavaScript API

### Global Access
```javascript
// Smooth scroll
window.CoffeeBike.smoothScrollTo('#section', 1000);

// Mobile menu
window.mobileMenu.open();
window.mobileMenu.close();
window.mobileMenu.toggle();

// Utilities
window.CoffeeBike.debounce(fn, 300);
window.CoffeeBike.throttle(fn, 100);
window.CoffeeBike.isInViewport(element);
```

### Custom Initialization
```javascript
// Custom gallery
new GalleryLightbox('.my-gallery', {
    enableZoom: true,
    showThumbnails: true
});

// Custom carousel
new Carousel('.my-carousel');

// Custom form
new FormValidator('#my-form');

// Custom map
new GoogleMap('my-map', {
    center: { lat: 52.5200, lng: 13.4050 },
    zoom: 15
});
```

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) { }

/* Tablet */
@media (min-width: 768px) and (max-width: 1024px) { }

/* Desktop */
@media (min-width: 1024px) { }
```

## 🎨 CSS Variables

```css
:root {
    --coffee-brown: #6B4423;
    --coffee-light: #A67C52;
    --coffee-dark: #3E2723;
    --cream: #F5E6D3;
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

## ✅ Checklist for New Pages

- [ ] Include `interactive.css`
- [ ] Include `main.js` and `gallery.js`
- [ ] Add navigation with `.navbar` class
- [ ] Add mobile menu structure
- [ ] Add animation classes to elements
- [ ] Use `loading="lazy"` on images
- [ ] Add form validation to forms
- [ ] Test keyboard navigation
- [ ] Test on mobile devices
- [ ] Check accessibility

## 🐛 Common Issues

### Lightbox not opening?
✓ Check `.gallery` class on container
✓ Verify `gallery.js` is loaded

### Form not validating?
✓ Check `id="contact-form"` or class
✓ Ensure inputs have `name` attribute

### Animations not working?
✓ Verify `interactive.css` is loaded
✓ Check animation classes are applied

### Maps not showing?
✓ API key is valid
✓ Billing enabled in Google Cloud
✓ Script loads before `main.js`

## 📊 Performance Checklist

- [ ] Minify JavaScript files
- [ ] Optimize and compress images
- [ ] Use `defer` on script tags
- [ ] Enable Gzip compression
- [ ] Use lazy loading for images
- [ ] Test on mobile networks
- [ ] Check Lighthouse score

## 🔐 Security Checklist

- [ ] No inline scripts (CSP-friendly)
- [ ] Input sanitization enabled
- [ ] HTTPS only for production
- [ ] API keys in environment variables
- [ ] CORS properly configured

## 📞 Need Help?

1. Check browser console for errors
2. Review full documentation: `JAVASCRIPT_README.md`
3. Test in incognito mode
4. Try different browser
5. Check network tab for failed requests

---

**Last Updated:** 2025-10-25
**Version:** 1.0.0
