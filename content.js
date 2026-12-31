/* Render client content as text and DOM elements. Edit config.js for customization. */
(() => {
  const config = window.CAFE_CONFIG;
  const words = config.name.trim().split(/\s+/);
  const city = config.location.city.trim();
  const country = config.location.country.trim();
  const place = [city, country].filter(Boolean).join(', ');
  const tokens = {
    name: config.name,
    shortName: words[0],
    shortNameLower: words[0].toLocaleLowerCase(),
    city,
    cityUpper: city.toLocaleUpperCase(),
    country
  };
  const resolve = value => String(value ?? '').replace(/\{(\w+)\}/g, (match, key) => tokens[key] ?? match);
  const view = {
    ...config,
    location: { ...config.location, short: place || 'Lokasi belum dikonfirmasi' },
    footer: { ...config.footer, location: place }
  };
  const get = path => path.split('.').reduce((value, key) => value?.[key], view);
  const byId = id => document.getElementById(id);
  // Resolve local assets against the page directory.
  const assetUrl = path => new URL(path.replace(/^\/(?!\/)/, ''), document.baseURI).href;
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = resolve(text);
    if (className) node.className = className;
    return node;
  };
  const image = (data, lazy = true) => {
    const node = element('img');
    setImage(node, data);
    if (lazy) node.loading = 'lazy';
    return node;
  };
  function setImage(node, data) {
    if (data.sizes) node.sizes = data.sizes;
    if (data.srcset) node.srcset = data.srcset;
    node.src = assetUrl(data.src);
    node.alt = resolve(data.alt);
    if (data.width) node.width = data.width;
    if (data.height) node.height = data.height;
  }
  const isMenuPage = document.body.dataset.page === 'menu';
  const page = document.body.dataset.page;
  document.title = page === 'home' ? `${config.name} — ${resolve(config.tagline)}`
    : `${page[0].toUpperCase() + page.slice(1)} — ${config.name}`;
  const descriptions = {
    home: config.hero.description,
    about: config.about.paragraphs.join(' '),
    gallery: config.galleryDescription,
    visit: config.visit.description,
    menu: config.menuDescription
  };
  document.querySelector('meta[name="description"]').content = resolve(descriptions[page]);
  byId('favicon').href = assetUrl(config.logo);
  document.querySelectorAll('[data-field]').forEach(node => {
    node.textContent = resolve(get(node.dataset.field));
  });
  document.querySelectorAll('[data-logo]').forEach(node => { node.src = assetUrl(config.logo); });
  document.querySelectorAll('[data-brand]').forEach(node => {
    node.setAttribute('aria-label', `${config.name}, beranda`);
    node.querySelector('[data-brand-primary]').textContent = words[0];
    const secondary = node.querySelector('[data-brand-secondary]');
    secondary.textContent = words.slice(1).join(' ');
    secondary.hidden = !secondary.textContent;
  });
  document.querySelectorAll('[data-image]').forEach(node => setImage(node, get(node.dataset.image)));
  if (byId('about-paragraphs')) {
    config.about.paragraphs.forEach(text => byId('about-paragraphs').append(element('p', text)));
  }
  function menuCard(item) {
    const card = element('article', undefined, 'menu-card');
    const title = element('div', undefined, 'card-title');
    title.append(element('h3', item.name));
    if (item.price) title.append(element('span', item.price));
    card.append(image(item.image), title);
    if (item.description) card.append(element('p', item.description));
    return card;
  }
  const menuItems = byId('menu-items');
  if (menuItems) {
    if (!config.menu.length) menuItems.append(element('p', config.menuEmpty, 'menu-placeholder'));
    config.menuCategories.forEach(category => {
      const items = config.menu.filter(item => item.category === category.id);
      if (!items.length) return;
      const section = element('section', undefined, 'menu-category');
      const heading = element('h2', category.label);
      heading.id = `category-${category.id}`;
      section.setAttribute('aria-labelledby', heading.id);
      const grid = element('div', undefined, 'menu-grid');
      items.forEach(item => grid.append(menuCard(item)));
      section.append(heading, grid);
      menuItems.append(section);
    });
  }
  if (byId('gallery-items')) config.gallery.forEach(item => {
    const link = element('a', undefined, 'gallery-item');
    link.href = assetUrl(item.src);
    link.dataset.caption = resolve(item.caption);
    link.setAttribute('aria-label', `Perbesar foto ${resolve(item.caption)}`);
    link.append(image(item));
    byId('gallery-items').append(link);
  });
  function lines(id, values) {
    const target = byId(id);
    if (!target) return;
    values.forEach((value, index) => {
      if (index) target.append(element('br'));
      target.append(document.createTextNode(resolve(value)));
    });
  }
  lines('address', config.location.address.length ? config.location.address : ['Alamat belum dikonfirmasi.']);
  lines('hours', config.hours.length
    ? config.hours.map(row => `${row.days} · ${row.time}`)
    : [config.hoursPlaceholder]);

  // Blank or invalid URLs never produce a misleading live button.
  function httpsUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' ? url.href : '';
    } catch { return ''; }
  }
  const maps = httpsUrl(config.location.mapsUrl);
  const address = byId('address');
  if (address && maps && config.location.address.length) {
    const link = element('a');
    link.href = maps;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(...address.childNodes);
    link.append(element('span', ' (Google Maps, tab baru)', 'visually-hidden'));
    address.append(link);
  }
  if (byId('maps-link') && maps) {
    const link = element('a', 'Open Maps ↗', 'button button-light');
    link.href = maps;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(element('span', ' (tab baru)', 'visually-hidden'));
    byId('maps-link').append(link);
  } else if (byId('maps-link')) {
    byId('maps-link').append(element('span', 'Maps belum tersedia', 'unavailable'));
  }
  const contacts = [];
  const { email, whatsapp, instagramUrl } = config.contact;
  const visitWhatsApp = byId('visit-whatsapp');
  if (visitWhatsApp && /^\d{8,15}$/.test(whatsapp)) {
    const link = element('a', config.contact.whatsappDisplay || whatsapp);
    link.href = `https://wa.me/${whatsapp}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(element('span', ' (WhatsApp, tab baru)', 'visually-hidden'));
    visitWhatsApp.append(link);
  }
  if (email) contacts.push([email, `mailto:${email}`]);
  if (/^\d{8,15}$/.test(whatsapp)) contacts.push(['WhatsApp', `https://wa.me/${whatsapp}`]);
  const instagram = httpsUrl(instagramUrl);
  if (instagram) contacts.push(['Instagram', instagram]);
  contacts.forEach(([label, href]) => {
    const link = element('a', label);
    link.href = href;
    if (href.startsWith('https:')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.append(element('span', ' (tab baru)', 'visually-hidden'));
    }
    byId('contact-links').append(link);
  });
  if (!contacts.length) byId('contact-links').append(element('span', 'Kontak belum tersedia'));
})();
