// Lightweight progress indicator. Scroll work is coalesced to one frame.
(() => {
  const progress = document.querySelector('.reading-progress');
  if (!progress) return;
  let frame = 0;
  function update() {
    frame = 0;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const value = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    progress.style.transform = `scaleX(${value})`;
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  schedule();
})();
