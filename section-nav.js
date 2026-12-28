// The homepage rail includes Links, while the shorter header ends at Skills.
// Measure each section once so both menus change at the same scroll position.
(() => {
  const menu = document.querySelector('.home-side-rail, .proto-toc');
  if (!menu) return;
  const items = Array.from(menu.querySelectorAll('a[href^="#"]'), (link) => ({
    link, section: document.getElementById(link.hash.slice(1))
  })).filter((item) => item.section);
  if (!items.length) return;

  const header = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const root = document.documentElement;
  let requested = location.hash;
  let landed = false;
  let active;

  function measure() {
    const maxScroll = Math.max(0, root.scrollHeight - innerHeight);
    const padding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const marker = Math.max(140, Math.min(400, innerHeight * 0.42));
    // Work backwards so short sections near the end still get a scroll interval.
    let limit = maxScroll;
    for (let i = items.length - 1; i >= 0; i--) {
      const item = items[i];
      const rect = item.section.getBoundingClientRect();
      const margin = parseFloat(getComputedStyle(item.section).scrollMarginTop) || 0;
      const top = rect.top + scrollY;
      item.destination = Math.min(maxScroll, Math.max(0, top - padding - margin));
      item.start = Math.min(limit, item.destination, top - marker);
      const gap = Math.min(260, rect.height / 2, maxScroll / items.length);
      limit = Math.max(0, item.start - gap);
    }
    update();
  }

  function highlight(link, current) {
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }

  function update() {
    // Several anchors can share one destination. Keep the requested one until
    // the reader scrolls away, including when clicking the same hash twice.
    const target = items.find(({ link, destination }) =>
      link.hash === requested && Math.abs(scrollY - destination) <= 1);
    if (landed && !target) requested = '';
    landed = Boolean(target);

    let current = target || items[0];
    if (!target && scrollY > 0) {
      for (const item of items) {
        if (scrollY >= item.start - 1) current = item;
      }
    }
    if (active === current) return;
    active = current;
    items.forEach((item) => highlight(item.link, item === active));
    const topLink = header.find((link) => link.hash === active.link.hash) || header[header.length - 1];
    header.forEach((link) => highlight(link, link === topLink));
  }

  function select(hash) {
    requested = hash;
    landed = false;
    update();
  }

  for (const link of [...header, ...items.map((item) => item.link)]) {
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      select(link.hash);
    });
  }
  window.addEventListener('hashchange', () => select(location.hash));
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('pageshow', measure);
  new ResizeObserver(measure).observe(document.body);
  measure();
})();
