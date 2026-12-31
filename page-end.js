(() => {
  const section = document.querySelector('.page-explore');
  if (!section) return;
  const address = document.querySelector('#closing-address');
  const config = window.CAFE_CONFIG;
  if (address && config) {
    address.textContent = config.location.address.join(' ');
    if (config.location.mapsUrl) {
      address.href = config.location.mapsUrl;
      address.target = '_blank';
      address.rel = 'noopener noreferrer';
    }
  }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  function setup() {
    observer?.disconnect();
    document.documentElement.classList.remove('page-end-ready');
    section.classList.remove('is-visible');
    if (motion.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= .15) section.classList.add('is-visible');
      else if (!entry.isIntersecting || entry.intersectionRatio <= .05) section.classList.remove('is-visible');
    }), { threshold: [0, .05, .15] });
    observer.observe(section);
    document.documentElement.classList.add('page-end-ready');
  }
  setup();
  motion.addEventListener('change', setup);
})();
