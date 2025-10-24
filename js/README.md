# Coffee-Bike Berlin - JavaScript Files

## 📁 Files in This Directory

### `main.js` (31KB)
Core website functionality including:
- Navigation (smooth scrolling, sticky header)
- Mobile menu (hamburger toggle)
- Form validation (real-time)
- Scroll animations (IntersectionObserver)
- Lazy loading images
- Animated counters
- Carousel/testimonials
- Parallax effects
- Google Maps integration
- Instagram feed
- Page loader
- Utility functions (debounce, throttle)

### `gallery.js` (19KB)
Advanced gallery and lightbox system:
- Full-screen image viewer
- Zoom and pan functionality
- Keyboard navigation (arrows, ESC, +/-)
- Swipe gestures (mobile)
- Image preloading
- Thumbnail navigation
- Captions support
- Touch-friendly controls
- Masonry grid layout
- Image comparison slider

## 🚀 Usage

### Basic Setup
```html
<!-- At end of <body> tag -->
<script src="js/main.js" defer></script>
<script src="js/gallery.js" defer></script>
```

### With Google Maps
```html
<!-- Google Maps API -->
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY"></script>

<!-- Your scripts -->
<script src="js/main.js" defer></script>
<script src="js/gallery.js" defer></script>
```

## 📚 Documentation

Full documentation available in `/docs/`:
- **QUICK_REFERENCE.md** - Quick implementation guide
- **JAVASCRIPT_README.md** - Complete documentation
- **PRODUCTION_GUIDE.md** - Deployment instructions
- **javascript-integration.html** - Live examples

## ✨ Features

All features initialize automatically. No configuration required for basic setup.

### Auto-Initialized
- Smooth scrolling for anchor links
- Sticky navigation
- Mobile menu
- Gallery lightbox
- Form validation
- Scroll animations
- Lazy loading
- Carousel
- Counter animations
- Maps (if API loaded)
- Instagram feed

### Manual Control
```javascript
// Mobile menu
window.mobileMenu.open();
window.mobileMenu.close();

// Smooth scroll
window.CoffeeBike.smoothScrollTo('#section', 1000);

// Custom gallery
new GalleryLightbox('.custom-gallery', options);
```

## 🎯 No Dependencies

These files require **zero external dependencies**. Pure vanilla JavaScript:
- No jQuery
- No React
- No Vue
- No frameworks
- Just modern JavaScript (ES6+)

## 🌐 Browser Support

- Chrome 51+
- Firefox 55+
- Safari 10+
- Edge 15+
- Mobile browsers

## 📊 File Sizes

| File | Development | Production (minified) |
|------|-------------|----------------------|
| main.js | 31KB | ~12KB (61% smaller) |
| gallery.js | 19KB | ~8KB (58% smaller) |
| **Total** | **50KB** | **~20KB** |

## 🔧 Minification

### Using Terser (Recommended)
```bash
npm install -g terser

# Minify main.js
terser main.js -o main.min.js -c -m

# Minify gallery.js
terser gallery.js -o gallery.min.js -c -m
```

### Using Closure Compiler
```bash
# Install Closure Compiler
npm install -g google-closure-compiler

# Minify
google-closure-compiler --js main.js --js_output_file main.min.js
google-closure-compiler --js gallery.js --js_output_file gallery.min.js
```

## 🐛 Troubleshooting

### Scripts Not Running?
1. Check browser console for errors
2. Ensure scripts load after DOM content
3. Use `defer` attribute on script tags
4. Check file paths are correct

### Lightbox Not Opening?
1. Verify `gallery.js` is loaded
2. Check images are in `.gallery` container
3. Ensure CSS file is loaded

### Forms Not Validating?
1. Check form has `id="contact-form"` or class `contact-form`
2. Verify inputs have `name` attributes
3. Ensure `main.js` is loaded

## 🔐 Security

- No `eval()` usage
- Input sanitization
- XSS prevention
- CSP compatible
- No inline scripts required

## ⚡ Performance

### Optimizations Used
- Debouncing for resize events
- Throttling for scroll events
- IntersectionObserver for viewport detection
- requestAnimationFrame for smooth animations
- Event delegation for efficient handling
- Image preloading for gallery
- Lazy loading for images

### Performance Tips
1. Minify for production
2. Enable Gzip compression
3. Use CDN for static files
4. Defer non-critical scripts
5. Optimize images

## 📝 Code Quality

- ✅ ES6+ syntax
- ✅ Modular classes
- ✅ Commented code
- ✅ Error handling
- ✅ Accessibility features
- ✅ Mobile-first approach

## 🎨 Customization

All classes can be customized via options:

```javascript
// Custom gallery
new GalleryLightbox('.my-gallery', {
    enableZoom: true,
    enableSwipe: true,
    showThumbnails: true,
    preloadNext: true
});

// Custom carousel
new Carousel('.my-carousel', {
    autoPlayDelay: 8000
});

// Custom form
new FormValidator('#my-form');
```

## 📞 Support

For issues or questions:
1. Check `/docs/JAVASCRIPT_README.md`
2. Review browser console
3. Test in different browsers
4. Check network tab for failed requests

## 🚀 Production Checklist

Before deploying:
- [ ] Minify JavaScript files
- [ ] Test all features
- [ ] Check browser compatibility
- [ ] Verify mobile responsiveness
- [ ] Run accessibility audit
- [ ] Test with slow network
- [ ] Remove console.logs
- [ ] Add Google Maps API key

## 📄 License

MIT License - Free to use and modify

---

**Created for Coffee-Bike Berlin** ☕🚲
**Version:** 1.0.0
**Last Updated:** October 25, 2025
