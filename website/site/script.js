// Generated from src/scripts/site.js by `npm run build`. Do not edit directly.
(() => {
// Site behaviour. Runs on the shipped pages and, through .storybook/preview.js, on every story.
function initSite(root) {
  // Case rail: previous / next buttons and a counter.
  root.querySelectorAll('.case-rail').forEach((rail) => {
    const cards = [...rail.children];
    const controls = document.createElement('nav');
    controls.className = 'case-controls';
    controls.setAttribute('aria-label', 'Project gallery navigation');
    controls.innerHTML = '<button type="button" aria-label="Previous project">←</button><span class="case-counter" aria-live="polite"></span><button type="button" aria-label="Next project">→</button>';
    const [prev, counter, next] = controls.children;
    rail.after(controls);
    const current = () => cards.reduce((best, c, i) => (Math.abs(c.offsetLeft - rail.scrollLeft) < Math.abs(cards[best].offsetLeft - rail.scrollLeft) ? i : best), 0);
    const update = () => {
      counter.textContent = `${current() + 1} / ${cards.length}`;
      prev.disabled = rail.scrollLeft <= 2;
      next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
    };
    const move = (step) => {
      const target = cards[Math.min(cards.length - 1, Math.max(0, current() + step))];
      rail.scrollTo({ left: target.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    rail.addEventListener('scroll', update, { passive: true });
    new ResizeObserver(update).observe(rail);
    update();
  });

  // Mobile menu: close on link click and on Escape.
  root.querySelectorAll('.site-menu').forEach((menu) => {
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { menu.open = false; }));
    menu.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  });

  // Header turns solid once the hero has scrolled past.
  const header = root.querySelector('.site-header');
  const hero = root.querySelector('.hero, .offer-hero');
  if (header && hero) {
    let pending = false;
    const update = () => { header.classList.toggle('is-scrolled', hero.getBoundingClientRect().bottom <= header.offsetHeight); pending = false; };
    const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
    addEventListener('scroll', schedule, { passive: true });
    addEventListener('resize', schedule);
    update();
  }
}

initSite(document);
})();
