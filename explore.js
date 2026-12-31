(() => {
  const section = document.querySelector('.blu-explore');
  if (!section) return;
  const panels = [...section.querySelectorAll('.explore-panel')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  function setup() {
    observer?.disconnect();
    section.classList.remove('explore-ready', 'explore-leaving');
    panels.forEach(panel => panel.classList.remove('is-visible'));
    if (motion.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.intersectionRatio >= .18) entry.target.classList.add('is-visible');
      else if (!entry.isIntersecting || entry.intersectionRatio <= .06) entry.target.classList.remove('is-visible');
    }), { threshold: [0, .06, .18] });
    panels.forEach((panel, index) => {
      panel.style.setProperty('--enter-delay', (index % 2) * 70 + 'ms');
      observer.observe(panel);
    });
    section.classList.add('explore-ready');
  }
  setup();
  motion.addEventListener('change', setup);
  let frame = 0;
  function updateImages() {
    frame = 0;
    if (motion.matches || innerWidth <= 700) {
      panels.forEach(panel => panel.style.removeProperty('--explore-drift'));
      return;
    }
    panels.forEach(panel => {
      const rect = panel.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) return;
      const drift = Math.max(-6, Math.min(6, (innerHeight / 2 - rect.top - rect.height / 2) * .012));
      panel.style.setProperty('--explore-drift', drift + 'px');
    });
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(updateImages);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  schedule();
  let navigating = false;
  section.querySelectorAll('.explore-link').forEach(link => link.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey || motion.matches) return;
    event.preventDefault();
    if (navigating) return;
    navigating = true;
    link.classList.add('is-navigating');
    section.classList.add('explore-leaving');
    setTimeout(() => location.assign(link.href), 180);
  }));
  // Restore the section when returning from the browser's page cache.
  addEventListener('pageshow', () => {
    navigating = false;
    section.classList.remove('explore-leaving');
    section.querySelectorAll('.is-navigating').forEach(link => link.classList.remove('is-navigating'));
  });
})();
