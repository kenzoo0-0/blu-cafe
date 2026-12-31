document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
const links = [...document.querySelectorAll('.nav-link')];

function closeNavigation() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Buka navigasi');
  navigation.classList.remove('open');
}

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Tutup navigasi' : 'Buka navigasi');
  navigation.classList.toggle('open', open);
});
links.forEach(link => link.addEventListener('click', closeNavigation));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeNavigation();
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !toggle.contains(event.target)) closeNavigation();
});
window.matchMedia('(min-width: 821px)').addEventListener('change', closeNavigation);

const sectionLinks = links.filter(link => link.dataset.section);
const sections = sectionLinks.map(link => document.getElementById(link.dataset.section));
function updateActiveLink() {
  if (document.body.dataset.page !== 'home') return;
  const marker = window.scrollY + 130;
  let current = sections[0];
  sections.forEach(section => {
    if (section.offsetTop <= marker) current = section;
  });
  const pageHeight = document.documentElement.scrollHeight;
  if (pageHeight > window.innerHeight && window.scrollY + window.innerHeight >= pageHeight - 2) {
    current = sections[sections.length - 1];
  }
  sectionLinks.forEach((link, index) => {
    const active = sections[index] === current;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
window.addEventListener('resize', updateActiveLink);
updateActiveLink();

const lightbox = document.querySelector('.lightbox');
if (lightbox) {
const preview = lightbox.querySelector('img');
const imageStatus = lightbox.querySelector('.image-status');
let galleryTrigger = null;
document.querySelectorAll('.gallery-item').forEach(link => {
  link.addEventListener('click', event => {
    // Preserve normal link behavior for modified clicks.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (typeof lightbox.showModal !== 'function') return;
    event.preventDefault();
    galleryTrigger = link;
    const image = link.querySelector('img');
    preview.hidden = true;
    imageStatus.hidden = true;
    preview.alt = image.alt;
    preview.onload = () => { preview.hidden = false; imageStatus.hidden = true; };
    preview.onerror = () => { preview.hidden = true; imageStatus.hidden = false; };
    lightbox.querySelector('p').textContent = link.dataset.caption;
    preview.src = link.href;
    lightbox.showModal();
    document.body.classList.add('dialog-open');
  });
});
lightbox.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  preview.onload = null;
  preview.onerror = null;
  preview.removeAttribute('src');
  if (galleryTrigger) galleryTrigger.focus();
  galleryTrigger = null;
});
lightbox.querySelector('.close-lightbox').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const rect = lightbox.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close();
  }
});
}
document.querySelector('#year').textContent = new Date().getFullYear();

// Observe an inset viewport so exits are visible before an element leaves
// the screen. Content stays visible when motion or observers are unavailable.
const revealMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver = null;
let revealResizeFrame = 0;
let revealTargets = [];

function observeRevealTargets() {
  revealObserver?.disconnect();
  const height = window.innerHeight;
  const topInset = Math.round(height * 0.10);
  const bottomInset = Math.round(height * 0.16);
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      // Hysteresis keeps the state stable while crossing the inset boundary.
      if (entry.isIntersecting && entry.intersectionRatio >= 0.31) {
        entry.target.classList.add('is-revealed');
      } else if (!entry.isIntersecting || entry.intersectionRatio <= 0.13) {
        entry.target.classList.remove('is-revealed');
      }
    });
  }, {
    root: document,
    threshold: [0, 0.12, 0.32],
    rootMargin: `-${topInset}px 0px -${bottomInset}px 0px`
  });
  revealTargets.forEach(target => revealObserver.observe(target));
}

function initializeScrollReveals() {
  revealObserver?.disconnect();
  if (revealMotion.matches || !('IntersectionObserver' in window) ||
      !window.CSS?.supports('translate', '0 1px')) {
    document.documentElement.classList.remove('reveal-ready');
    return;
  }

  revealTargets = [...document.querySelectorAll([
    '.hero-copy > *', '.hero-visual', '.strip-inner', '.about-image',
    '.about-copy > .eyebrow', '.about-copy > h2', '#about-paragraphs > p',
    '.section-heading', '.gallery-item', '.visit-inner > div:first-child > *',
    '.visit-details > div', '.menu-intro > .wrap > *', '.menu-category > h2',
    '.menu-card', '.footer-main', '.footer-bottom'
  ].join(','))];
  revealTargets.forEach(target => {
    target.dataset.reveal = 'up';
    const group = target.parentElement;
    if (group.matches([
      '.menu-grid', '.gallery-grid', '.visit-details', '.hero-copy',
      '.about-copy', '#about-paragraphs', '.menu-intro > .wrap',
      '.visit-inner > div:first-child'
    ].join(','))) {
      const index = [...group.children].indexOf(target);
      target.style.setProperty('--reveal-delay', `${Math.min(index * 55, 200)}ms`);
    }
  });
  observeRevealTargets();
  document.documentElement.classList.add('reveal-ready');
}
initializeScrollReveals();
revealMotion.addEventListener('change', initializeScrollReveals);
window.addEventListener('resize', () => {
  if (!document.documentElement.classList.contains('reveal-ready') || revealResizeFrame) return;
  revealResizeFrame = requestAnimationFrame(() => {
    revealResizeFrame = 0;
    observeRevealTargets();
  });
});
document.addEventListener('focusin', event => {
  const target = event.target.closest('[data-reveal]');
  if (target && document.documentElement.classList.contains('reveal-ready')) {
    target.classList.add('is-revealed');
  }
});
