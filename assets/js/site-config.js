/* ==========================================================================
   Foresight Associates — Site & Media Configuration
   ========================================================================== */

window.FORESIGHT_CONFIG = {
  studio: {
    name: 'Foresight Associates',
    phone: '+91 98988 77734',
    whatsappNumber: '919898877734',
    email: 'foresightassociates19@gmail.com'
  },

  /**
   * Real Contact Form Submission Endpoint.
   * Uses FormSubmit AJAX endpoint targeting foresightassociates19@gmail.com.
   * On first live submission, FormSubmit sends a one-time activation email
   * to foresightassociates19@gmail.com to confirm delivery.
   * You may also swap this URL for a Formspree or custom backend endpoint.
   */
  contactForm: {
    endpoint: 'https://formsubmit.co/ajax/foresightassociates19@gmail.com',
    method: 'POST'
  },

  /**
   * Authentic Studio Photography Manifest.
   * Sourced from Foresight Associates' published architectural features
   * on Volume Zero and The Architects Diary.
   * Note: Pages inside `/projects/` automatically resolve relative paths.
   */
  media: {
    // Homepage & Studio
    'home-hero': 'assets/images/projects/vairaag/hero.jpg',
    'home-studio': 'assets/images/studio/studio-study.jpg',
    'home-shayonam': 'assets/images/projects/shayonam/int-02.webp',
    'home-pramukh': 'assets/images/projects/pramukh-villa/hero.jpg',
    'home-ig-1': 'assets/images/projects/vairaag/int-01.jpg',
    'home-ig-2': 'assets/images/projects/shayonam/int-04.webp',
    'home-ig-3': 'assets/images/projects/pramukh-villa/int-03.jpg',
    'home-ig-4': 'assets/images/projects/the-stria-house/ext-02.jpg',

    // About & Philosophy
    'about-studio': 'assets/images/studio/studio-study.jpg',
    'about-founders': 'assets/images/studio/founders.jpg',
    'about-practice': 'assets/images/studio/material-detail.jpg',
    'philosophy-banner': 'assets/images/projects/pramukh-villa/ext-02.jpg',

    // Services
    'service-residential': 'assets/images/projects/pramukh-villa/hero-wide.jpg',
    'service-interior': 'assets/images/services/interior-design.jpg',
    'service-commercial': 'assets/images/services/commercial-architecture.jpg',
    'service-retail': 'assets/images/services/retail-design.jpg',
    'service-planning': 'assets/images/services/space-planning.webp',
    'service-consultation': 'assets/images/services/design-consultation.jpg',

    // Vairaag (Bill Road, Vadodara)
    'vairaag-hero': 'assets/images/projects/vairaag/hero.jpg',
    'vairaag-ext-1': 'assets/images/projects/vairaag/ext-01.jpg',
    'vairaag-ext-2': 'assets/images/projects/vairaag/ext-02.jpg',
    'vairaag-int-1': 'assets/images/projects/vairaag/int-01.jpg',
    'vairaag-int-2': 'assets/images/projects/vairaag/int-02.jpg',
    'vairaag-int-3': 'assets/images/projects/vairaag/int-03.jpg',
    'vairaag-int-4': 'assets/images/projects/vairaag/int-05.jpg',
    'vairaag-int-5': 'assets/images/projects/vairaag/int-06.jpg',

    // Shayonam (Bill, Vadodara)
    'shayonam-hero': 'assets/images/projects/shayonam/hero.webp',
    'shayonam-ext-1': 'assets/images/projects/shayonam/ext-01.webp',
    'shayonam-ext-2': 'assets/images/projects/shayonam/ext-02.webp',
    'shayonam-int-1': 'assets/images/projects/shayonam/int-01.webp',
    'shayonam-int-2': 'assets/images/projects/shayonam/int-02.webp',
    'shayonam-int-3': 'assets/images/projects/shayonam/int-03.webp',
    'shayonam-int-4': 'assets/images/projects/shayonam/int-04.webp',
    'shayonam-int-5': 'assets/images/projects/shayonam/int-05.webp',

    // Pramukh Villa (Atladra, Vadodara)
    'pramukh-hero': 'assets/images/projects/pramukh-villa/hero-wide.jpg',
    'pramukh-ext-1': 'assets/images/projects/pramukh-villa/ext-01.jpg',
    'pramukh-ext-2': 'assets/images/projects/pramukh-villa/hero.jpg',
    'pramukh-ext-3': 'assets/images/projects/pramukh-villa/ext-02.jpg',
    'pramukh-int-1': 'assets/images/projects/pramukh-villa/int-01.jpg',
    'pramukh-int-2': 'assets/images/projects/pramukh-villa/int-03.jpg',
    'pramukh-int-3': 'assets/images/projects/pramukh-villa/int-02.jpg',
    'pramukh-int-4': 'assets/images/projects/pramukh-villa/int-04.jpg',
    'pramukh-int-5': 'assets/images/projects/pramukh-villa/int-05.jpg',
    'pramukh-int-6': 'assets/images/projects/pramukh-villa/int-06.jpg',

    // The Stria House (Bill, Vadodara)
    'stria-hero': 'assets/images/projects/the-stria-house/hero.jpg',
    'stria-ext-1': 'assets/images/projects/the-stria-house/ext-01.jpg',
    'stria-ext-2': 'assets/images/projects/the-stria-house/ext-02.jpg',
    'stria-int-1': 'assets/images/projects/the-stria-house/int-01.jpg',
    'stria-int-2': 'assets/images/projects/the-stria-house/int-02.jpg',
    'stria-int-3': 'assets/images/projects/the-stria-house/int-03.jpg',
    'stria-int-4': 'assets/images/projects/the-stria-house/int-04.jpg',
    'stria-int-5': 'assets/images/projects/the-stria-house/int-05.jpg',

    // Sopan 55 (Bhayli, Vadodara)
    'sopan-hero': 'assets/images/projects/sopan-55/hero.jpg',
    'sopan-ext-1': 'assets/images/projects/sopan-55/ext-01.jpg',
    'sopan-int-1': 'assets/images/projects/sopan-55/int-01.jpg',
    'sopan-int-2': 'assets/images/projects/sopan-55/int-02.jpg',
    'sopan-int-3': 'assets/images/projects/sopan-55/int-03.jpg',
    'sopan-int-4': 'assets/images/projects/sopan-55/int-04.jpg',
    'sopan-int-5': 'assets/images/projects/sopan-55/int-05.jpg',
    'sopan-int-6': 'assets/images/projects/sopan-55/int-06.jpg',

    // Darshnam Ocean (Instagram & Facebook Studio Archive)
    'darshnam-hero': null,
    'darshnam-int-1': null,
    'darshnam-int-2': null
  }
};
