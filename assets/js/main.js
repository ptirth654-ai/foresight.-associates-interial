/* ==========================================================================
   Foresight Associates — Core Interactive Behavior
   Navigation, Scroll Effects, Media Hydration, Lightbox & Reveal Animations
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Sticky Header Scroll State ---------- */
  const header = document.querySelector('.site-header--transparent');
  if (header) {
    const syncHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  /* ---------- Mobile Navigation Drawer ---------- */
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');

  if (navToggle && mobileDrawer) {
    const setMenuOpen = (isOpen) => {
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.classList.toggle('is-open', isOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealElements.forEach((el) => el.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );
      revealElements.forEach((el) => observer.observe(el));
    }
  }

  /* ---------- Authentic Studio Media Hydration ---------- */
  const config = window.FORESIGHT_CONFIG || {};
  const mediaMap = config.media || {};
  const pathPrefix = document.body.dataset.rootPrefix || '';

  document.querySelectorAll('[data-media-id]').forEach((plate) => {
    const mediaId = plate.getAttribute('data-media-id');
    const configuredSrc = mediaMap[mediaId];
    if (!configuredSrc) return;

    const resolvedSrc = /^(https?:)?\//.test(configuredSrc)
      ? configuredSrc
      : pathPrefix + configuredSrc;

    const altText = plate.getAttribute('data-media-alt') || 'Foresight Associates architectural photography';
    const img = document.createElement('img');
    img.className = 'media-plate__img';
    img.alt = altText;
    img.loading = plate.hasAttribute('data-eager') ? 'eager' : 'lazy';
    img.decoding = 'async';

    const markLoaded = () => {
      img.classList.add('is-loaded');
      plate.classList.add('has-photo');
      const placeholder = plate.querySelector('.media-placeholder');
      if (placeholder) {
        window.setTimeout(() => placeholder.remove(), 350);
      }
    };

    img.addEventListener('load', markLoaded, { once: true });
    img.addEventListener('error', () => {
      img.remove();
    }, { once: true });

    img.src = resolvedSrc;
    plate.prepend(img);

    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    }
  });

  /* ---------- Editorial Lightbox (Activated for Loaded Photographs) ---------- */
  const lightboxTriggers = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (lightboxTriggers.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Project photography viewer');
    lightbox.innerHTML = `
      <div class="lightbox__bar">
        <span class="lightbox__counter" data-lb-counter></span>
        <button type="button" class="lightbox__close" data-lb-close>Close (Esc)</button>
      </div>
      <div class="lightbox__stage">
        <button type="button" class="lightbox__nav" data-lb-prev aria-label="Previous photograph">&#8592;</button>
        <div class="lightbox__img-wrap">
          <img class="lightbox__img" data-lb-img alt="">
        </div>
        <button type="button" class="lightbox__nav" data-lb-next aria-label="Next photograph">&#8594;</button>
      </div>
      <p class="lightbox__caption" data-lb-caption></p>
    `;
    document.body.appendChild(lightbox);

    const lbImg = lightbox.querySelector('[data-lb-img]');
    const lbCaption = lightbox.querySelector('[data-lb-caption]');
    const lbCounter = lightbox.querySelector('[data-lb-counter]');
    const closeBtn = lightbox.querySelector('[data-lb-close]');
    const prevBtn = lightbox.querySelector('[data-lb-prev]');
    const nextBtn = lightbox.querySelector('[data-lb-next]');

    let activeItems = [];
    let currentIndex = 0;
    let touchStartX = 0;

    const getAvailablePhotos = () =>
      lightboxTriggers
        .map((el) => {
          const img = el.querySelector('img.media-plate__img');
          if (!img) return null;
          return {
            src: img.src,
            alt: img.alt,
            caption: el.getAttribute('data-lightbox-caption') || img.alt
          };
        })
        .filter(Boolean);

    const renderSlide = () => {
      const item = activeItems[currentIndex];
      if (!item) return;
      lbImg.classList.remove('is-ready');
      lbImg.onload = () => lbImg.classList.add('is-ready');
      lbImg.src = item.src;
      lbImg.alt = item.alt;
      if (lbImg.complete) lbImg.classList.add('is-ready');
      lbCaption.textContent = item.caption;
      lbCounter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(activeItems.length).padStart(2, '0')}`;
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    const stepSlide = (delta) => {
      if (!activeItems.length) return;
      currentIndex = (currentIndex + delta + activeItems.length) % activeItems.length;
      renderSlide();
    };

    lightboxTriggers.forEach((plate) => {
      plate.addEventListener('click', () => {
        const clickedImg = plate.querySelector('img.media-plate__img');
        if (!clickedImg) return;
        activeItems = getAvailablePhotos();
        currentIndex = Math.max(0, activeItems.findIndex((i) => i.src === clickedImg.src));
        renderSlide();
        lightbox.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    prevBtn.addEventListener('click', () => stepSlide(-1));
    nextBtn.addEventListener('click', () => stepSlide(1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox || event.target.classList.contains('lightbox__img-wrap')) {
        closeLightbox();
      }
    });

    lightbox.addEventListener('touchstart', (event) => {
      touchStartX = event.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (event) => {
      const diff = event.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 48) {
        stepSlide(diff < 0 ? 1 : -1);
      }
    }, { passive: true });

    document.addEventListener('keydown', (event) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') stepSlide(-1);
      if (event.key === 'ArrowRight') stepSlide(1);
    });
  }

  /* ---------- Footer Current Year ---------- */
  const yearEl = document.querySelector('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
