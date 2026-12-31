(() => {
  const section = document.querySelector('.home-closing');
  if (!section) return;
  const config = window.CAFE_CONFIG;
  const address = document.querySelector('#closing-address');
  if (config && address) {
    address.textContent = config.location.address.join(' ');
    if (config.location.mapsUrl) {
      address.href = config.location.mapsUrl;
      address.target = '_blank';
      address.rel = 'noopener noreferrer';
    }
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = section.querySelector('.closing-copy');
  let observer, frame = 0;
  function setup() {
    observer?.disconnect();
    section.classList.remove('closing-ready', 'closing-visible');
    if (!motion.matches && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.intersectionRatio >= .18) section.classList.add('closing-visible');
        else if (!entry.isIntersecting || entry.intersectionRatio <= .06) section.classList.remove('closing-visible');
      }), { threshold: [0, .06, .18] });
      observer.observe(copy);
      section.classList.add('closing-ready');
    }
    schedule();
  }
  function update() {
    frame = 0;
    if (motion.matches || innerWidth < 701) {
      section.style.removeProperty('--closing-drift');
      return;
    }
    const rect = section.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    const drift = Math.max(-14, Math.min(14, (innerHeight / 2 - rect.top - rect.height / 2) * .025));
    section.style.setProperty('--closing-drift', drift + 'px');
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', setup);
  setup();
})();
