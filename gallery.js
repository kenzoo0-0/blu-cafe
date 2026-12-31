// Gallery-only editorial collection. All photographs remain labeled as references.
(() => {
  const mount = document.querySelector('#gallery-collections');
  const config = window.CAFE_CONFIG;
  if (!mount || !config) return;
  const interiors = [
    { ...config.hero.image, caption: 'Referensi ruang dan meja' },
    { ...config.gallery[2], caption: 'Referensi area duduk' },
    { ...config.gallery[0], caption: 'Referensi pencahayaan interior' }
  ];
  const exteriorReference = (id, width, height, caption, alt, source, photographer) => ({
    src: `gallery-assets/exterior/pexels-${id}.jpg`,
    srcset: `gallery-assets/exterior/pexels-${id}-960.webp 960w, gallery-assets/exterior/pexels-${id}-1600.webp 1600w`,
    width, height, caption: `Referensi konsep · ${caption} · Bukan foto BLU`,
    alt, credit: `Foto oleh ${photographer} / Pexels`, source
  });
  const exteriors = [
    exteriorReference('39974051', 1600, 1067, 'Pintu masuk',
      'Referensi konsep pintu masuk kafe dengan bingkai kayu dan cahaya hangat',
      'https://www.pexels.com/photo/charming-evening-facade-of-cozy-cafe-39974051/', 'Dan Wright'),
    exteriorReference('40654991', 1600, 900, 'Fasad saat senja',
      'Referensi konsep fasad kaca kafe dengan pencahayaan hangat saat senja',
      'https://www.pexels.com/photo/modern-cafe-exterior-with-warm-lighting-at-dusk-40654991/', 'jim'),
    exteriorReference('37157250', 1800, 1200, 'Teras malam',
      'Referensi konsep teras kafe dengan kursi dan lampu gantung pada malam hari',
      'https://www.pexels.com/photo/cozy-outdoor-cafe-at-night-with-string-lights-37157250/', 'Nikita Kulikov')
  ];
  const groups = [
    { id: 'interior', title: 'Interior', note: 'Referensi ruang, area duduk, dan pencahayaan.', photos: interiors },
    { id: 'exterior', title: 'Exterior', note: 'Referensi konsep eksterior. Foto ini bukan foto lokasi BLU.', photos: exteriors }
  ];
  const all = groups.flatMap(group => group.photos);
  const frames = [];
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  groups.forEach((group, groupIndex) => {
    const section = make('section', `gallery-collection collection-${group.id}`);
    section.setAttribute('aria-labelledby', group.id);
    const heading = make('div', 'collection-heading wrap');
    heading.append(make('span', 'collection-number', String(groupIndex + 1).padStart(2, '0') + ' / COLLECTION'));
    const title = make('h2', '', group.title);
    title.id = group.id;
    heading.append(title, make('p', '', group.note));
    const spread = make('div', 'collection-spread');
    if (group.empty) {
      section.append(heading, make('p', 'exterior-note wrap', group.empty));
      mount.append(section);
      return;
    }
    group.photos.forEach((item, index) => {
      const figure = make('figure', 'gallery-figure');
      figure.style.setProperty('--stagger', (index % 3) * 55 + 'ms');
      const link = make('a', 'gallery-frame');
      link.href = item.src;
      link.setAttribute('aria-label', `Perbesar foto: ${item.caption || item.alt}`);
      const img = make('img', '');
      img.alt = item.alt;
      img.width = item.width || 1800;
      img.height = item.height || 1200;
      img.loading = 'lazy';
      img.decoding = 'async';
      if (item.srcset) {
        img.sizes = groupIndex === 0 || groupIndex === 2 ? '100vw' : '(max-width: 700px) 90vw, 45vw';
        img.srcset = item.srcset;
      }
      img.src = item.src;
      link.append(img);
      const caption = make('figcaption', 'gallery-caption', item.caption || 'Referensi suasana interior');
      if (item.source) {
        const credit = make('a', 'gallery-credit', item.credit);
        credit.href = item.source;
        credit.target = '_blank';
        credit.rel = 'noopener noreferrer';
        caption.append(document.createElement('br'), credit);
      }
      figure.append(link, caption);
      spread.append(figure);
      frames.push(figure);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
        event.preventDefault();
        open(all.indexOf(item), link);
      });
    });
    section.append(heading, spread);
    mount.append(section);
  });

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let observer;
  function setupReveals() {
    observer?.disconnect();
    document.documentElement.classList.remove('gallery-motion');
    frames.forEach(frame => frame.classList.remove('frame-visible'));
    if (motion.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.intersectionRatio >= .1) entry.target.classList.add('frame-visible');
      else if (!entry.isIntersecting || entry.intersectionRatio <= .1) entry.target.classList.remove('frame-visible');
    }), { threshold: [0, .04, .1], rootMargin: '-5% 0px 0px 0px' });
    frames.forEach(frame => observer.observe(frame));
    document.documentElement.classList.add('gallery-motion');
  }
  setupReveals();
  motion.addEventListener('change', setupReveals);
  // Only the large interior photograph moves, and only while near the viewport.
  const feature = frames[0]?.querySelector('img');
  let scheduled = false;
  function updateParallax() {
    scheduled = false;
    if (!feature) return;
    if (motion.matches || innerWidth < 701) { feature.style.removeProperty('--drift'); return; }
    const rect = frames[0].getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    const offset = Math.max(-8, Math.min(8, (innerHeight / 2 - rect.top - rect.height / 2) * .025));
    feature.style.setProperty('--drift', offset + 'px');
  }
  function schedule() {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateParallax); }
  }
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  motion.addEventListener('change', schedule);
  schedule();

  const dialog = document.querySelector('.gallery-viewer');
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('.viewer-caption');
  const status = dialog.querySelector('.viewer-status');
  let current = 0, trigger = null, closing = false, touchStart = null;
  function show(index) {
    current = (index + all.length) % all.length;
    const item = all[current];
    status.hidden = true;
    image.hidden = false;
    image.alt = item.alt;
    image.onerror = () => { image.hidden = true; status.hidden = false; };
    image.src = item.src;
    caption.textContent = `${current + 1} / ${all.length} · ${item.caption || 'Referensi suasana interior'}`;
  }
  function open(index, link) {
    trigger = link;
    closing = false;
    show(index);
    dialog.showModal();
    document.body.classList.add('dialog-open');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (dialog.open && !closing) dialog.classList.add('viewer-open');
    }));
    dialog.querySelector('.viewer-close').focus();
  }
  function close() {
    if (closing) return;
    closing = true;
    dialog.classList.remove('viewer-open');
    setTimeout(() => { if (dialog.open) dialog.close(); }, motion.matches ? 0 : 260);
  }
  dialog.querySelector('.viewer-close').addEventListener('click', close);
  dialog.querySelector('.viewer-prev').addEventListener('click', () => show(current - 1));
  dialog.querySelector('.viewer-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('cancel', event => { event.preventDefault(); close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  const stage = dialog.querySelector('.viewer-stage');
  stage.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (touchStart === null) return;
    const delta = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(delta) > 50) show(current + (delta < 0 ? 1 : -1));
    touchStart = null;
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchStart = null; });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    dialog.classList.remove('viewer-open');
    image.removeAttribute('src');
    trigger?.focus({ preventScroll: true });
    trigger = null;
  });
})();
