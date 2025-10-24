# Coffee-Bike Berlin - Premium Mobile Coffee Website

## Overview
A stunning, professional, fully responsive HTML5 website for Coffee-Bike Berlin, operated by Claudia Brose. This website showcases a premium mobile coffee service with a retro/vintage aesthetic inspired by Berlin's coffee culture.

## Features

### Design
- Modern, beautiful, professional aesthetic
- Retro/vintage Berlin coffee culture vibe
- Color scheme: Deep green (#1a4d2e), earthy orange (#d97706), warm gold (#f59e0b)
- Fully responsive: 320px mobile to 4K desktop
- Smooth animations and transitions
- Accessibility-focused (ARIA labels, semantic HTML)

### Technology Stack
- Pure HTML5, CSS3, and Vanilla JavaScript
- No frameworks or dependencies required
- Google Fonts: Playfair Display (headings) + Inter (body text)
- Font Awesome 6.5.1 for icons
- Schema.org structured data for SEO
- Open Graph and Twitter Card meta tags

### Sections

1. **Hero Section**
   - Full-screen stunning hero with gradient overlay
   - Elegant heading and tagline
   - CTA buttons (Menu, Contact)
   - Location and hours info
   - Smooth scroll indicator

2. **About Section**
   - Claudia's 10-year journey story
   - Unique mobile coffee concept
   - Community service highlights
   - Feature grid with icons

3. **Menu Section**
   - Coffee specialties (Espresso, Cappuccino, Flat White, Latte, etc.)
   - Seasonal specials with badges
   - Food items
   - Alternative milk options note
   - Beautiful card-based layout

4. **Services Section**
   - Fixed location at Helios Klinikum
   - Event catering services
   - Weekly market presence
   - Feature lists with checkmarks

5. **Gallery Section**
   - Beautiful responsive grid layout
   - Image hover effects
   - Instagram feed integration placeholder
   - Call-to-action to social media

6. **Testimonials Section**
   - Real customer quotes
   - 5-star ratings
   - Professional avatars
   - Responsive card grid

7. **Location Section**
   - Helios Klinikum address details
   - Google Maps embed
   - Weekly market information
   - Contact details with icons
   - Route planning button

8. **Contact Section**
   - Contact form with validation
   - Phone, email, social media links
   - Form fields: name, email, phone, subject, message
   - Privacy checkbox
   - Success/error messaging

### SEO & Technical Features
- Semantic HTML5 markup
- Meta tags optimized for search engines
- Schema.org LocalBusiness markup
- Canonical URLs
- Favicon support (placeholder links)
- Google Maps integration
- Mobile-first responsive design
- Print stylesheet
- Performance optimized

## File Structure

```
290_Coff'e-Bike/
├── index.html              # Main HTML file
├── css/
│   ├── style.css          # Main stylesheet (existing, retro theme)
│   └── interactive.css    # Additional styles (existing)
├── js/
│   └── main.js            # Main JavaScript (existing, full features)
├── images/                # Image assets
│   ├── hero-coffee-bike.jpg
│   ├── claudia-brose.jpg
│   ├── gallery-1.jpg to gallery-6.jpg
│   ├── favicon-32x32.png
│   ├── favicon-16x16.png
│   └── apple-touch-icon.png
└── docs/
    └── README.md          # This file
```

## Business Information

**Coffee-Bike Berlin**
- **Operator**: Claudia Brose
- **Since**: 2015 (10 years of service)
- **Type**: Premium mobile coffee franchise
- **Brand**: Retro/vintage three-wheeled bike

**Main Location**:
- Helios Klinikum Emil von Behring
- Walterhöferstraße 11
- 14165 Berlin-Zehlendorf
- Hours: Monday-Friday 9:00 AM - 5:00 PM
- Closed weekends

**Contact**:
- Phone: +49 (0) 172 5271644
- Email: claudia.brose@coffee-bike.partners
- Instagram: @coffeebikeberlin

**Services**:
- Fixed location at hospital
- Event catering
- Weekly market (Fridays in Zehlendorf)

## Setup Instructions

### Basic Setup
1. No build process required - pure HTML/CSS/JS
2. Open `index.html` in any modern web browser
3. For local development, use a local server:
   ```bash
   python -m http.server 8000
   # or
   npx serve
   ```

### Adding Images
Replace placeholder images with actual photos:
1. `images/hero-coffee-bike.jpg` - Hero background (1920x1080px recommended)
2. `images/claudia-brose.jpg` - Owner photo for About section
3. `images/gallery-1.jpg` through `gallery-6.jpg` - Gallery photos (square format)
4. Add favicon files to `/images/` directory

### Google Maps Integration
Update the Google Maps embed in `index.html`:
1. Get actual coordinates for Walterhöferstraße 11, 14165 Berlin
2. Replace the placeholder Google Maps iframe URL
3. Update coordinates in JavaScript (main.js) if using API version

### Instagram Feed
The Instagram section currently shows a placeholder with a "Follow" button:
1. To integrate real feed, you need Instagram Basic Display API credentials
2. Update the Instagram username in `main.js` (currently: coffeebikeberlin)
3. Implement backend proxy for API calls or use third-party service

### Contact Form
The contact form currently uses client-side validation only:
1. Implement backend endpoint to receive form submissions
2. Update form action in `main.js` submitForm() method
3. Consider adding spam protection (reCAPTCHA)

## Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints
- Mobile: 320px - 480px
- Tablet: 481px - 768px
- Desktop: 769px - 1024px
- Large Desktop: 1025px - 1440px
- 4K: 1441px+

## Accessibility Features
- ARIA labels on interactive elements
- Semantic HTML structure
- Keyboard navigation support
- Focus visible states
- Screen reader friendly
- Reduced motion support
- High contrast mode support

## Performance
- Lazy loading for images
- Optimized CSS with CSS variables
- Debounced/throttled scroll events
- Intersection Observer for animations
- Minimal JavaScript dependencies

## Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
  --primary-green: #1a4d2e;
  --secondary-orange: #d97706;
  --accent-gold: #f59e0b;
  /* etc. */
}
```

### Content
All content is in `index.html` - update text, prices, menu items directly in HTML.

### Fonts
Google Fonts are loaded from CDN. To change fonts:
1. Update Google Fonts link in `<head>`
2. Update CSS variables: `--font-heading` and `--font-body`

## Deployment

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Set source to main branch

### Netlify
1. Connect repository to Netlify
2. No build command needed
3. Publish directory: root

### Traditional Hosting
1. Upload all files via FTP/SFTP
2. Ensure proper file permissions
3. Set `index.html` as directory index

## Next Steps
1. Add actual business photos to `/images/` folder
2. Update Google Maps with correct coordinates
3. Implement backend for contact form
4. Add Google Analytics tracking code
5. Set up Instagram API integration
6. Add favicon files
7. Test on multiple devices
8. Configure SSL certificate
9. Submit to search engines
10. Set up Google My Business

## License
This website is created for Coffee-Bike Berlin operated by Claudia Brose.

## Support
For technical support or customization inquiries, contact the developer.

---

**Built with care and craftsmanship for Coffee-Bike Berlin**
*Authentic coffee, authentic website* ☕
