/**
 * Coffee-Bike Berlin - Gallery & Lightbox
 * Advanced image gallery with lightbox, zoom, and keyboard navigation
 */

class GalleryLightbox {
  constructor(gallerySelector = '.gallery', options = {}) {
    this.gallery = document.querySelector(gallerySelector);
    if (!this.gallery) return;

    this.options = {
      animationDuration: 300,
      enableZoom: true,
      enableSwipe: true,
      enableKeyboard: true,
      closeOnOutsideClick: true,
      showThumbnails: false,
      preloadNext: true,
      ...options
    };

    this.images = [];
    this.currentIndex = 0;
    this.lightbox = null;
    this.isOpen = false;
    this.zoomLevel = 1;
    this.isDragging = false;

    this.init();
  }

  init() {
    this.collectImages();
    this.createLightbox();
    this.attachEventListeners();
  }

  collectImages() {
    const imageElements = this.gallery.querySelectorAll('img, [data-lightbox]');

    imageElements.forEach((element, index) => {
      const img = element.tagName === 'IMG' ? element : element.querySelector('img');
      if (!img) return;

      const imageData = {
        src: element.getAttribute('data-full') || img.src,
        thumb: img.src,
        alt: img.alt || '',
        caption: element.getAttribute('data-caption') || img.alt || '',
        element: element
      };

      this.images.push(imageData);

      // Make clickable
      element.style.cursor = 'pointer';
      element.addEventListener('click', (e) => {
        e.preventDefault();
        this.open(index);
      });
    });
  }

  createLightbox() {
    this.lightbox = document.createElement('div');
    this.lightbox.className = 'gallery-lightbox';
    this.lightbox.setAttribute('role', 'dialog');
    this.lightbox.setAttribute('aria-modal', 'true');
    this.lightbox.setAttribute('aria-label', 'Image lightbox');

    this.lightbox.innerHTML = `
      <div class="lightbox-overlay"></div>

      <div class="lightbox-container">
        <!-- Close button -->
        <button class="lightbox-close" aria-label="Close lightbox">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <!-- Navigation buttons -->
        <button class="lightbox-nav lightbox-prev" aria-label="Previous image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <button class="lightbox-nav lightbox-next" aria-label="Next image">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>

        <!-- Image container -->
        <div class="lightbox-content">
          <div class="lightbox-image-wrapper">
            <img class="lightbox-image" src="" alt="" />
            <div class="lightbox-loader">
              <div class="loader-spinner"></div>
            </div>
          </div>
        </div>

        <!-- Caption -->
        <div class="lightbox-caption"></div>

        <!-- Counter -->
        <div class="lightbox-counter">
          <span class="current-index">1</span> / <span class="total-images">${this.images.length}</span>
        </div>

        <!-- Zoom controls -->
        ${this.options.enableZoom ? `
          <div class="lightbox-zoom-controls">
            <button class="zoom-out" aria-label="Zoom out">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="8" y1="11" x2="14" y2="11"></line>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <span class="zoom-level">100%</span>
            <button class="zoom-in" aria-label="Zoom in">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </button>
            <button class="zoom-reset" aria-label="Reset zoom">Reset</button>
          </div>
        ` : ''}

        <!-- Thumbnails -->
        ${this.options.showThumbnails ? `
          <div class="lightbox-thumbnails">
            <div class="thumbnails-track"></div>
          </div>
        ` : ''}
      </div>
    `;

    document.body.appendChild(this.lightbox);

    // Cache elements
    this.elements = {
      overlay: this.lightbox.querySelector('.lightbox-overlay'),
      container: this.lightbox.querySelector('.lightbox-container'),
      image: this.lightbox.querySelector('.lightbox-image'),
      imageWrapper: this.lightbox.querySelector('.lightbox-image-wrapper'),
      caption: this.lightbox.querySelector('.lightbox-caption'),
      counter: this.lightbox.querySelector('.lightbox-counter'),
      currentIndex: this.lightbox.querySelector('.current-index'),
      closeBtn: this.lightbox.querySelector('.lightbox-close'),
      prevBtn: this.lightbox.querySelector('.lightbox-prev'),
      nextBtn: this.lightbox.querySelector('.lightbox-next'),
      loader: this.lightbox.querySelector('.lightbox-loader'),
      zoomIn: this.lightbox.querySelector('.zoom-in'),
      zoomOut: this.lightbox.querySelector('.zoom-out'),
      zoomReset: this.lightbox.querySelector('.zoom-reset'),
      zoomLevel: this.lightbox.querySelector('.zoom-level'),
      thumbnails: this.lightbox.querySelector('.thumbnails-track')
    };
  }

  attachEventListeners() {
    // Close button
    this.elements.closeBtn.addEventListener('click', () => this.close());

    // Overlay click
    if (this.options.closeOnOutsideClick) {
      this.elements.overlay.addEventListener('click', () => this.close());
    }

    // Navigation
    this.elements.prevBtn.addEventListener('click', () => this.prev());
    this.elements.nextBtn.addEventListener('click', () => this.next());

    // Keyboard navigation
    if (this.options.enableKeyboard) {
      document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    // Zoom controls
    if (this.options.enableZoom) {
      this.elements.zoomIn?.addEventListener('click', () => this.zoomIn());
      this.elements.zoomOut?.addEventListener('click', () => this.zoomOut());
      this.elements.zoomReset?.addEventListener('click', () => this.resetZoom());

      // Mouse wheel zoom
      this.elements.imageWrapper.addEventListener('wheel', (e) => {
        e.preventDefault();
        if (e.deltaY < 0) {
          this.zoomIn();
        } else {
          this.zoomOut();
        }
      }, { passive: false });

      // Double-click to zoom
      this.elements.image.addEventListener('dblclick', () => {
        if (this.zoomLevel === 1) {
          this.zoomTo(2);
        } else {
          this.resetZoom();
        }
      });

      // Pan when zoomed
      this.setupPanning();
    }

    // Swipe support
    if (this.options.enableSwipe) {
      this.setupSwipe();
    }
  }

  open(index = 0) {
    this.currentIndex = index;
    this.isOpen = true;
    this.zoomLevel = 1;

    this.lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    this.loadImage(index);
    this.updateUI();

    // Preload adjacent images
    if (this.options.preloadNext) {
      this.preloadImage(index + 1);
      this.preloadImage(index - 1);
    }

    // Trap focus
    this.trapFocus();
  }

  close() {
    this.isOpen = false;
    this.lightbox.classList.remove('active');
    document.body.style.overflow = '';
    this.resetZoom();

    // Return focus to trigger element
    if (this.images[this.currentIndex]?.element) {
      this.images[this.currentIndex].element.focus();
    }
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.loadImage(this.currentIndex);
    this.updateUI();
    this.resetZoom();

    if (this.options.preloadNext) {
      this.preloadImage(this.currentIndex - 1);
    }
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.loadImage(this.currentIndex);
    this.updateUI();
    this.resetZoom();

    if (this.options.preloadNext) {
      this.preloadImage(this.currentIndex + 1);
    }
  }

  loadImage(index) {
    if (index < 0 || index >= this.images.length) return;

    const imageData = this.images[index];

    // Show loader
    this.elements.loader.classList.add('active');
    this.elements.image.style.opacity = '0';

    // Create new image to preload
    const img = new Image();

    img.onload = () => {
      this.elements.image.src = imageData.src;
      this.elements.image.alt = imageData.alt;
      this.elements.loader.classList.remove('active');
      this.elements.image.style.opacity = '1';
    };

    img.onerror = () => {
      this.elements.loader.classList.remove('active');
      this.elements.image.alt = 'Failed to load image';
      console.error(`Failed to load image: ${imageData.src}`);
    };

    img.src = imageData.src;
  }

  preloadImage(index) {
    if (index < 0 || index >= this.images.length) return;

    const img = new Image();
    img.src = this.images[index].src;
  }

  updateUI() {
    const imageData = this.images[this.currentIndex];

    // Update caption
    this.elements.caption.textContent = imageData.caption;
    this.elements.caption.style.display = imageData.caption ? 'block' : 'none';

    // Update counter
    this.elements.currentIndex.textContent = this.currentIndex + 1;

    // Update navigation buttons visibility
    if (this.images.length <= 1) {
      this.elements.prevBtn.style.display = 'none';
      this.elements.nextBtn.style.display = 'none';
    }

    // Update thumbnails if enabled
    if (this.options.showThumbnails && this.elements.thumbnails) {
      this.updateThumbnails();
    }
  }

  updateThumbnails() {
    if (!this.elements.thumbnails) return;

    // Generate thumbnails only once
    if (this.elements.thumbnails.children.length === 0) {
      this.images.forEach((image, index) => {
        const thumb = document.createElement('button');
        thumb.className = 'lightbox-thumbnail';
        thumb.innerHTML = `<img src="${image.thumb}" alt="${image.alt}">`;
        thumb.addEventListener('click', () => {
          this.currentIndex = index;
          this.loadImage(index);
          this.updateUI();
        });
        this.elements.thumbnails.appendChild(thumb);
      });
    }

    // Update active thumbnail
    const thumbnails = this.elements.thumbnails.querySelectorAll('.lightbox-thumbnail');
    thumbnails.forEach((thumb, index) => {
      thumb.classList.toggle('active', index === this.currentIndex);
    });
  }

  handleKeyboard(e) {
    if (!this.isOpen) return;

    switch (e.key) {
      case 'Escape':
        this.close();
        break;
      case 'ArrowLeft':
        this.prev();
        break;
      case 'ArrowRight':
        this.next();
        break;
      case '+':
      case '=':
        if (this.options.enableZoom) this.zoomIn();
        break;
      case '-':
      case '_':
        if (this.options.enableZoom) this.zoomOut();
        break;
      case '0':
        if (this.options.enableZoom) this.resetZoom();
        break;
    }
  }

  zoomIn() {
    this.zoomTo(Math.min(this.zoomLevel + 0.25, 3));
  }

  zoomOut() {
    this.zoomTo(Math.max(this.zoomLevel - 0.25, 1));
  }

  zoomTo(level) {
    this.zoomLevel = level;
    this.elements.image.style.transform = `scale(${this.zoomLevel})`;
    this.elements.imageWrapper.style.cursor = this.zoomLevel > 1 ? 'move' : 'default';

    if (this.elements.zoomLevel) {
      this.elements.zoomLevel.textContent = `${Math.round(this.zoomLevel * 100)}%`;
    }

    // Reset position when zooming out to 1x
    if (this.zoomLevel === 1) {
      this.elements.image.style.left = '0';
      this.elements.image.style.top = '0';
    }
  }

  resetZoom() {
    this.zoomTo(1);
    this.elements.image.style.left = '0';
    this.elements.image.style.top = '0';
  }

  setupPanning() {
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    this.elements.imageWrapper.addEventListener('mousedown', (e) => {
      if (this.zoomLevel <= 1) return;

      this.isDragging = true;
      startX = e.clientX;
      startY = e.clientY;

      const currentTransform = window.getComputedStyle(this.elements.image).transform;
      const matrix = new DOMMatrix(currentTransform);
      initialLeft = matrix.m41;
      initialTop = matrix.m42;

      this.elements.imageWrapper.style.cursor = 'grabbing';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!this.isDragging) return;

      const deltaX = e.clientX - startX;
      const deltaY = e.clientY - startY;

      this.elements.image.style.left = `${initialLeft + deltaX}px`;
      this.elements.image.style.top = `${initialTop + deltaY}px`;
    });

    document.addEventListener('mouseup', () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.elements.imageWrapper.style.cursor = this.zoomLevel > 1 ? 'move' : 'default';
      }
    });
  }

  setupSwipe() {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    this.elements.imageWrapper.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    this.elements.imageWrapper.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      this.handleSwipe(touchStartX, touchStartY, touchEndX, touchEndY);
    }, { passive: true });
  }

  handleSwipe(startX, startY, endX, endY) {
    const diffX = startX - endX;
    const diffY = startY - endY;
    const threshold = 50;

    // Only trigger if horizontal swipe is dominant
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
      if (diffX > 0) {
        this.next();
      } else {
        this.prev();
      }
    }

    // Swipe down to close
    if (diffY < -threshold && Math.abs(diffX) < threshold) {
      this.close();
    }
  }

  trapFocus() {
    const focusableElements = this.lightbox.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    this.lightbox.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    });

    // Focus close button initially
    this.elements.closeBtn.focus();
  }
}

/* ============================================
   MASONRY GRID LAYOUT (Optional Enhancement)
   ============================================ */

class MasonryGrid {
  constructor(gridSelector, options = {}) {
    this.grid = document.querySelector(gridSelector);
    if (!this.grid) return;

    this.options = {
      columns: options.columns || 3,
      gap: options.gap || 20,
      ...options
    };

    this.init();
  }

  init() {
    this.layout();
    window.addEventListener('resize', window.CoffeeBike?.debounce(() => this.layout(), 250) || (() => this.layout()));
  }

  layout() {
    const items = Array.from(this.grid.children);
    const columns = this.getColumns();
    const columnHeights = new Array(columns).fill(0);
    const gap = this.options.gap;

    items.forEach((item, index) => {
      const columnIndex = columnHeights.indexOf(Math.min(...columnHeights));
      const left = columnIndex * (100 / columns);
      const top = columnHeights[columnIndex];

      item.style.position = 'absolute';
      item.style.left = `${left}%`;
      item.style.top = `${top}px`;
      item.style.width = `calc(${100 / columns}% - ${gap}px)`;

      columnHeights[columnIndex] += item.offsetHeight + gap;
    });

    this.grid.style.height = `${Math.max(...columnHeights)}px`;
    this.grid.style.position = 'relative';
  }

  getColumns() {
    const width = this.grid.offsetWidth;
    if (width < 768) return 1;
    if (width < 1024) return 2;
    return this.options.columns;
  }
}

/* ============================================
   IMAGE COMPARISON SLIDER (Bonus Feature)
   ============================================ */

class ImageComparison {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    if (!this.container) return;

    this.slider = this.container.querySelector('.comparison-slider');
    this.beforeImage = this.container.querySelector('.before-image');
    this.afterImage = this.container.querySelector('.after-image');

    this.init();
  }

  init() {
    let isDragging = false;

    const updatePosition = (x) => {
      const rect = this.container.getBoundingClientRect();
      const position = Math.max(0, Math.min(x - rect.left, rect.width));
      const percentage = (position / rect.width) * 100;

      this.slider.style.left = `${percentage}%`;
      this.afterImage.style.clipPath = `inset(0 0 0 ${percentage}%)`;
    };

    this.slider.addEventListener('mousedown', () => isDragging = true);
    document.addEventListener('mouseup', () => isDragging = false);

    this.container.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updatePosition(e.clientX);
    });

    this.container.addEventListener('click', (e) => {
      updatePosition(e.clientX);
    });

    // Touch support
    this.container.addEventListener('touchmove', (e) => {
      updatePosition(e.touches[0].clientX);
    }, { passive: true });
  }
}

/* ============================================
   INITIALIZATION
   ============================================ */

// Initialize gallery when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeGallery);
} else {
  initializeGallery();
}

function initializeGallery() {
  // Main gallery lightbox
  const gallery = new GalleryLightbox('.gallery', {
    enableZoom: true,
    enableSwipe: true,
    enableKeyboard: true,
    closeOnOutsideClick: true,
    showThumbnails: false,
    preloadNext: true
  });

  // Additional galleries (menu items, team photos, etc.)
  const menuGallery = new GalleryLightbox('.menu-gallery', {
    enableZoom: true,
    showThumbnails: true
  });

  // Masonry layout (if needed)
  const masonryGrid = new MasonryGrid('.masonry-grid', {
    columns: 3,
    gap: 20
  });

  // Image comparison (before/after coffee bike setup)
  const comparison = new ImageComparison('.image-comparison');

  console.log('📸 Gallery system initialized');
}

// Export for external use
window.GalleryLightbox = GalleryLightbox;
window.MasonryGrid = MasonryGrid;
window.ImageComparison = ImageComparison;
