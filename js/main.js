/**
 * Coffee-Bike Berlin - Main JavaScript
 * Modern, performant vanilla JavaScript
 * No dependencies required
 */

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

/**
 * Debounce function - limits function execution rate
 */
const debounce = (func, wait = 20) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Throttle function - ensures function runs at most once per interval
 */
const throttle = (func, limit = 100) => {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Check if element is in viewport
 */
const isInViewport = (element, offset = 0) => {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
    rect.bottom >= offset
  );
};

/**
 * Smooth scroll to element
 */
const smoothScrollTo = (target, duration = 1000) => {
  const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
  if (!targetElement) return;

  const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  const headerOffset = 80; // Account for sticky header
  let startTime = null;

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);

    // Easing function (ease-in-out)
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    window.scrollTo(0, startPosition + distance * ease - headerOffset);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};

/* ============================================
   NAVIGATION - SMOOTH SCROLLING & STICKY
   ============================================ */

class Navigation {
  constructor() {
    this.nav = document.querySelector('.navbar, nav, header');
    this.navLinks = document.querySelectorAll('a[href^="#"]');
    this.scrollThreshold = 100;
    this.init();
  }

  init() {
    this.setupSmoothScrolling();
    this.setupStickyNav();
    this.highlightActiveSection();
  }

  setupSmoothScrolling() {
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          smoothScrollTo(targetElement, 800);

          // Close mobile menu if open
          if (window.mobileMenu) {
            window.mobileMenu.close();
          }

          // Update URL without jumping
          history.pushState(null, null, targetId);
        }
      });
    });
  }

  setupStickyNav() {
    if (!this.nav) return;

    const handleScroll = throttle(() => {
      if (window.pageYOffset > this.scrollThreshold) {
        this.nav.classList.add('scrolled', 'shadow-lg');
      } else {
        this.nav.classList.remove('scrolled', 'shadow-lg');
      }
    }, 100);

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
  }

  highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    if (sections.length === 0) return;

    const highlightNav = throttle(() => {
      const scrollPos = window.pageYOffset + 150;

      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, 100);

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // Initial check
  }
}

/* ============================================
   MOBILE MENU
   ============================================ */

class MobileMenu {
  constructor() {
    this.hamburger = document.querySelector('.hamburger, .menu-toggle, .mobile-menu-btn');
    this.mobileMenu = document.querySelector('.mobile-menu, .nav-menu');
    this.overlay = document.querySelector('.menu-overlay');
    this.body = document.body;
    this.isOpen = false;
    this.init();
  }

  init() {
    if (!this.hamburger) return;

    // Create overlay if it doesn't exist
    if (!this.overlay) {
      this.overlay = document.createElement('div');
      this.overlay.className = 'menu-overlay';
      this.body.appendChild(this.overlay);
    }

    this.hamburger.addEventListener('click', () => this.toggle());
    this.overlay.addEventListener('click', () => this.close());

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });

    // Close when clicking menu links
    if (this.mobileMenu) {
      const menuLinks = this.mobileMenu.querySelectorAll('a');
      menuLinks.forEach(link => {
        link.addEventListener('click', () => {
          this.close();
        });
      });
    }
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.hamburger?.classList.add('active');
    this.mobileMenu?.classList.add('active', 'open');
    this.overlay?.classList.add('active');
    this.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen = false;
    this.hamburger?.classList.remove('active');
    this.mobileMenu?.classList.remove('active', 'open');
    this.overlay?.classList.remove('active');
    this.body.style.overflow = '';
  }
}

/* ============================================
   FORM VALIDATION
   ============================================ */

class FormValidator {
  constructor(formSelector) {
    this.form = document.querySelector(formSelector);
    if (!this.form) return;

    this.fields = {};
    this.init();
  }

  init() {
    const inputs = this.form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      this.fields[input.name] = input;

      // Real-time validation
      input.addEventListener('blur', () => this.validateField(input));
      input.addEventListener('input', debounce(() => {
        if (input.classList.contains('error')) {
          this.validateField(input);
        }
      }, 300));
    });

    // Form submission
    this.form.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const name = field.name;
    let isValid = true;
    let errorMessage = '';

    // Remove previous error
    this.clearError(field);

    // Required check
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'This field is required';
    }

    // Email validation
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address';
      }
    }

    // Phone validation (flexible format)
    if (type === 'tel' && value) {
      const phoneRegex = /^[\d\s\-\+\(\)]{8,}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number';
      }
    }

    // Min length
    if (field.hasAttribute('minlength')) {
      const minLength = parseInt(field.getAttribute('minlength'));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Minimum ${minLength} characters required`;
      }
    }

    // Display error or success
    if (!isValid) {
      this.showError(field, errorMessage);
    } else if (value) {
      this.showSuccess(field);
    }

    return isValid;
  }

  showError(field, message) {
    field.classList.add('error');
    field.classList.remove('success');

    let errorDiv = field.parentElement.querySelector('.error-message');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.className = 'error-message';
      field.parentElement.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
  }

  showSuccess(field) {
    field.classList.remove('error');
    field.classList.add('success');
    this.clearError(field);
  }

  clearError(field) {
    const errorDiv = field.parentElement.querySelector('.error-message');
    if (errorDiv) {
      errorDiv.style.display = 'none';
    }
  }

  async handleSubmit(e) {
    e.preventDefault();

    // Validate all fields
    let isFormValid = true;
    Object.values(this.fields).forEach(field => {
      if (!this.validateField(field)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      const firstError = this.form.querySelector('.error');
      if (firstError) {
        smoothScrollTo(firstError, 500);
        firstError.focus();
      }
      return;
    }

    // Show loading state
    const submitBtn = this.form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      // Simulate API call (replace with actual endpoint)
      await this.submitForm();

      // Success message
      this.showSuccessMessage();
      this.form.reset();

      // Clear validation classes
      Object.values(this.fields).forEach(field => {
        field.classList.remove('success', 'error');
      });
    } catch (error) {
      this.showErrorMessage(error.message);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }

  async submitForm() {
    // Simulate API delay
    return new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });

    // In production, replace with:
    // const formData = new FormData(this.form);
    // const response = await fetch('/api/contact', {
    //   method: 'POST',
    //   body: formData
    // });
    // if (!response.ok) throw new Error('Submission failed');
  }

  showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'form-message success-message';
    message.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
      </svg>
      <span>Message sent successfully! We'll get back to you soon.</span>
    `;
    this.form.insertBefore(message, this.form.firstChild);

    setTimeout(() => {
      message.style.opacity = '0';
      setTimeout(() => message.remove(), 300);
    }, 5000);
  }

  showErrorMessage(error) {
    const message = document.createElement('div');
    message.className = 'form-message error-message';
    message.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
      </svg>
      <span>Error sending message. Please try again.</span>
    `;
    this.form.insertBefore(message, this.form.firstChild);

    setTimeout(() => {
      message.style.opacity = '0';
      setTimeout(() => message.remove(), 300);
    }, 5000);
  }
}

/* ============================================
   SCROLL ANIMATIONS (INTERSECTION OBSERVER)
   ============================================ */

class ScrollAnimations {
  constructor() {
    this.animatedElements = document.querySelectorAll(
      '.fade-in, .slide-up, .slide-left, .slide-right, .zoom-in, [data-animate]'
    );
    this.init();
  }

  init() {
    if (!('IntersectionObserver' in window)) {
      // Fallback for older browsers
      this.animatedElements.forEach(el => el.classList.add('animated'));
      return;
    }

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated', 'visible');

          // Optional: unobserve after animation
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    this.animatedElements.forEach(element => {
      observer.observe(element);
    });
  }
}

/* ============================================
   LAZY LOADING IMAGES
   ============================================ */

class LazyLoader {
  constructor() {
    this.images = document.querySelectorAll('img[data-src], img[loading="lazy"]');
    this.init();
  }

  init() {
    if ('IntersectionObserver' in window) {
      this.observerMethod();
    } else {
      this.fallbackMethod();
    }
  }

  observerMethod() {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          this.loadImage(img);
          imageObserver.unobserve(img);
        }
      });
    }, {
      rootMargin: '50px 0px'
    });

    this.images.forEach(img => imageObserver.observe(img));
  }

  fallbackMethod() {
    this.images.forEach(img => this.loadImage(img));
  }

  loadImage(img) {
    const src = img.getAttribute('data-src');
    if (!src) return;

    img.src = src;
    img.removeAttribute('data-src');

    img.addEventListener('load', () => {
      img.classList.add('loaded');
    });

    img.addEventListener('error', () => {
      console.error(`Failed to load image: ${src}`);
      img.classList.add('error');
    });
  }
}

/* ============================================
   ANIMATED COUNTER
   ============================================ */

class Counter {
  constructor(element, target, duration = 2000) {
    this.element = element;
    this.target = target;
    this.duration = duration;
    this.hasAnimated = false;
  }

  animate() {
    if (this.hasAnimated) return;
    this.hasAnimated = true;

    const start = 0;
    const increment = this.target / (this.duration / 16);
    let current = start;

    const updateCounter = () => {
      current += increment;
      if (current < this.target) {
        this.element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        this.element.textContent = this.target;
      }
    };

    updateCounter();
  }

  static initAll() {
    const counters = document.querySelectorAll('[data-counter]');
    const counterInstances = [];

    counters.forEach(element => {
      const target = parseInt(element.getAttribute('data-counter') || element.textContent);
      const duration = parseInt(element.getAttribute('data-duration') || '2000');
      counterInstances.push(new Counter(element, target, duration));
    });

    // Trigger animation when in viewport
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            const counter = counterInstances[Array.from(counters).indexOf(entry.target)];
            counter?.animate();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      counters.forEach(counter => observer.observe(counter));
    } else {
      counterInstances.forEach(counter => counter.animate());
    }
  }
}

/* ============================================
   TESTIMONIAL CAROUSEL
   ============================================ */

class Carousel {
  constructor(selector) {
    this.container = document.querySelector(selector);
    if (!this.container) return;

    this.track = this.container.querySelector('.carousel-track, .testimonials-track');
    this.slides = this.container.querySelectorAll('.carousel-slide, .testimonial-item');
    this.prevBtn = this.container.querySelector('.carousel-prev, .prev-btn');
    this.nextBtn = this.container.querySelector('.carousel-next, .next-btn');
    this.dotsContainer = this.container.querySelector('.carousel-dots');

    this.currentIndex = 0;
    this.autoPlayInterval = null;
    this.autoPlayDelay = 5000;

    this.init();
  }

  init() {
    if (this.slides.length === 0) return;

    this.createDots();
    this.setupEventListeners();
    this.updateCarousel();
    this.startAutoPlay();

    // Pause on hover
    this.container.addEventListener('mouseenter', () => this.stopAutoPlay());
    this.container.addEventListener('mouseleave', () => this.startAutoPlay());
  }

  createDots() {
    if (!this.dotsContainer && this.slides.length > 1) {
      this.dotsContainer = document.createElement('div');
      this.dotsContainer.className = 'carousel-dots';
      this.container.appendChild(this.dotsContainer);
    }

    if (this.dotsContainer) {
      this.dotsContainer.innerHTML = '';
      this.slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
        dot.addEventListener('click', () => this.goToSlide(index));
        this.dotsContainer.appendChild(dot);
      });
    }
  }

  setupEventListeners() {
    this.prevBtn?.addEventListener('click', () => this.prev());
    this.nextBtn?.addEventListener('click', () => this.next());

    // Keyboard navigation
    this.container.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Touch/swipe support
    let touchStartX = 0;
    let touchEndX = 0;

    this.track?.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    });

    this.track?.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) this.next();
      if (touchEndX - touchStartX > 50) this.prev();
    });
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.slides.length) % this.slides.length;
    this.updateCarousel();
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.slides.length;
    this.updateCarousel();
  }

  goToSlide(index) {
    this.currentIndex = index;
    this.updateCarousel();
  }

  updateCarousel() {
    // Update slides
    this.slides.forEach((slide, index) => {
      slide.classList.remove('active', 'prev', 'next');
      slide.style.transform = `translateX(${(index - this.currentIndex) * 100}%)`;

      if (index === this.currentIndex) {
        slide.classList.add('active');
      }
    });

    // Update dots
    const dots = this.dotsContainer?.querySelectorAll('.carousel-dot');
    dots?.forEach((dot, index) => {
      dot.classList.toggle('active', index === this.currentIndex);
    });
  }

  startAutoPlay() {
    this.stopAutoPlay();
    this.autoPlayInterval = setInterval(() => this.next(), this.autoPlayDelay);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }
}

/* ============================================
   PARALLAX EFFECT
   ============================================ */

class Parallax {
  constructor() {
    this.elements = document.querySelectorAll('[data-parallax]');
    this.init();
  }

  init() {
    if (this.elements.length === 0) return;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleScroll = throttle(() => {
      this.elements.forEach(element => {
        const speed = parseFloat(element.getAttribute('data-parallax') || '0.5');
        const rect = element.getBoundingClientRect();
        const scrolled = window.pageYOffset;

        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const yPos = -(scrolled * speed);
          element.style.transform = `translateY(${yPos}px)`;
        }
      });
    }, 10);

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial position
  }
}

/* ============================================
   GOOGLE MAPS INTEGRATION
   ============================================ */

class GoogleMap {
  constructor(elementId, options = {}) {
    this.elementId = elementId;
    this.element = document.getElementById(elementId);
    if (!this.element) return;

    this.options = {
      center: options.center || { lat: 52.5200, lng: 13.4050 }, // Berlin default
      zoom: options.zoom || 14,
      styles: options.styles || this.getCustomStyles(),
      ...options
    };

    this.map = null;
    this.marker = null;
    this.init();
  }

  init() {
    // Check if Google Maps API is loaded
    if (typeof google === 'undefined' || !google.maps) {
      console.warn('Google Maps API not loaded');
      this.showFallback();
      return;
    }

    this.initMap();
  }

  initMap() {
    this.map = new google.maps.Map(this.element, this.options);

    // Add marker
    this.marker = new google.maps.Marker({
      position: this.options.center,
      map: this.map,
      title: 'Coffee-Bike Berlin',
      animation: google.maps.Animation.DROP
    });

    // Add info window
    const infoWindow = new google.maps.InfoWindow({
      content: `
        <div style="padding: 10px;">
          <h3 style="margin: 0 0 5px 0;">Coffee-Bike Berlin</h3>
          <p style="margin: 0;">Serving premium mobile coffee</p>
        </div>
      `
    });

    this.marker.addListener('click', () => {
      infoWindow.open(this.map, this.marker);
    });
  }

  getCustomStyles() {
    // Custom map styling (coffee-themed)
    return [
      {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [{"color": "#e9e9e9"}, {"lightness": 17}]
      },
      {
        "featureType": "landscape",
        "elementType": "geometry",
        "stylers": [{"color": "#f5f5f5"}, {"lightness": 20}]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [{"color": "#ffffff"}, {"lightness": 17}]
      },
      {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [{"color": "#ffffff"}, {"lightness": 29}, {"weight": 0.2}]
      },
      {
        "featureType": "poi",
        "elementType": "geometry",
        "stylers": [{"color": "#f5f5f5"}, {"lightness": 21}]
      }
    ];
  }

  showFallback() {
    this.element.innerHTML = `
      <div style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: #f5f5f5;">
        <div style="text-align: center; padding: 20px;">
          <p>📍 Coffee-Bike Berlin</p>
          <a href="https://maps.google.com/?q=52.5200,13.4050" target="_blank" style="color: #6B4423;">View on Google Maps</a>
        </div>
      </div>
    `;
  }
}

/* ============================================
   INSTAGRAM FEED
   ============================================ */

class InstagramFeed {
  constructor(containerId, options = {}) {
    this.container = document.getElementById(containerId);
    if (!this.container) return;

    this.options = {
      username: options.username || 'coffeebikeberlin',
      limit: options.limit || 6,
      ...options
    };

    this.init();
  }

  async init() {
    try {
      // Note: Instagram's API requires authentication and official access
      // This is a placeholder implementation
      this.showPlaceholder();

      // In production, you would:
      // 1. Use Instagram Basic Display API with access token
      // 2. Or use a backend proxy to fetch posts
      // 3. Or use a third-party service like Juicer.io

      // Example with backend proxy:
      // const response = await fetch('/api/instagram?username=' + this.options.username);
      // const posts = await response.json();
      // this.renderPosts(posts);
    } catch (error) {
      console.error('Instagram feed error:', error);
      this.showError();
    }
  }

  showPlaceholder() {
    // Show placeholder with link to Instagram
    this.container.innerHTML = `
      <div class="instagram-placeholder">
        <div class="instagram-grid">
          ${Array(this.options.limit).fill(0).map((_, i) => `
            <div class="instagram-placeholder-item" style="background: linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%); aspect-ratio: 1; border-radius: 8px; display: flex; align-items: center; justify-content: center;">
              <svg width="40" height="40" fill="#999" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </div>
          `).join('')}
        </div>
        <div style="text-align: center; margin-top: 20px;">
          <a href="https://instagram.com/${this.options.username}" target="_blank" rel="noopener noreferrer" class="instagram-link" style="display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; background: linear-gradient(135deg, #833AB4 0%, #E1306C 50%, #FD1D1D 100%); color: white; text-decoration: none; border-radius: 25px; font-weight: 600;">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Follow @${this.options.username}
          </a>
        </div>
      </div>
    `;
  }

  renderPosts(posts) {
    if (!posts || posts.length === 0) {
      this.showPlaceholder();
      return;
    }

    const html = posts.slice(0, this.options.limit).map(post => `
      <a href="${post.permalink}" target="_blank" rel="noopener noreferrer" class="instagram-post">
        <img src="${post.media_url}" alt="${post.caption || 'Instagram post'}" loading="lazy">
        <div class="instagram-overlay">
          <span>❤️ ${post.like_count || 0}</span>
          <span>💬 ${post.comments_count || 0}</span>
        </div>
      </a>
    `).join('');

    this.container.innerHTML = `<div class="instagram-grid">${html}</div>`;
  }

  showError() {
    this.container.innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <p>Unable to load Instagram feed</p>
        <a href="https://instagram.com/${this.options.username}" target="_blank">
          Visit our Instagram
        </a>
      </div>
    `;
  }
}

/* ============================================
   LOADING STATE
   ============================================ */

class PageLoader {
  constructor() {
    this.loader = document.querySelector('.page-loader, .loading-screen');
    this.init();
  }

  init() {
    window.addEventListener('load', () => {
      this.hide();
    });

    // Fallback timeout
    setTimeout(() => this.hide(), 3000);
  }

  hide() {
    if (this.loader) {
      this.loader.classList.add('loaded');
      setTimeout(() => {
        this.loader.style.display = 'none';
      }, 300);
    }
    document.body.classList.add('loaded');
  }
}

/* ============================================
   INITIALIZATION
   ============================================ */

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}

function initializeApp() {
  // Core functionality
  const navigation = new Navigation();
  window.mobileMenu = new MobileMenu(); // Global for navigation access

  // Visuals
  new ScrollAnimations();
  new LazyLoader();
  new Parallax();
  new PageLoader();

  // Interactive elements
  Counter.initAll();

  // Forms
  const contactForm = new FormValidator('#contact-form, .contact-form');

  // Carousels
  new Carousel('.testimonials-carousel, .carousel');

  // Map (will auto-fallback if API not loaded)
  new GoogleMap('map', {
    center: { lat: 52.5200, lng: 13.4050 }, // Update with actual coordinates
    zoom: 15
  });

  // Instagram feed
  new InstagramFeed('instagram-feed', {
    username: 'coffeebikeberlin',
    limit: 6
  });

  // Log initialization
  console.log('☕ Coffee-Bike Berlin website initialized');
}

// Export for gallery.js usage
window.CoffeeBike = {
  smoothScrollTo,
  debounce,
  throttle,
  isInViewport
};
