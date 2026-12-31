// Optional hero parallax for the experimental design.
// The shared reveal system handles section and card entrances.
(() => {
  const hero = document.querySelector('.hero');
  const photo = hero?.querySelector('.hero-photo');
  if (!hero || !photo) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  function update() {
    frame = 0;
    if (motion.matches) {
      photo.style.removeProperty('--hero-parallax');
      return;
    }
    const bounds = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
    photo.style.setProperty('--hero-parallax', `${progress * 20}px`);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  schedule();
})();
