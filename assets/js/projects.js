/* ==========================================================================
   Foresight Associates — Portfolio Category Filtering
   ========================================================================== */

(function () {
  'use strict';

  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = button.getAttribute('data-filter');

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute('data-category') || '').split(/\s+/);
        const matches = selected === 'all' || categories.includes(selected);
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
})();
