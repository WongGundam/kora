/**
 * KORA Landing Page — Interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // =============================================
  // Screenshot tab switching
  // =============================================
  const tabs = document.querySelectorAll('.screenshot-tab');
  const panels = document.querySelectorAll('.screenshot-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const panel = document.querySelector(`[data-panel="${target}"]`);
      if (panel) panel.classList.add('active');
    });
  });

  // =============================================
  // Scroll-triggered animations
  // =============================================
  const animatedEls = document.querySelectorAll(
    '.pain-card, .feature-card, .step, .compare-row:not(.compare-row--head)'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -30px 0px'
    });

    animatedEls.forEach(el => observer.observe(el));
  } else {
    // Fallback: show everything if IntersectionObserver not supported
    animatedEls.forEach(el => el.classList.add('visible'));
  }

  // =============================================
  // Smooth scroll for CTA "看看能干嘛" button
  // =============================================
  const scrollLinks = document.querySelectorAll('a[href^="#"]');
  scrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
