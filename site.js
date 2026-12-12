// Theme toggle (light is the default)
(function () {
  const root = document.documentElement, b = document.getElementById('theme');
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const paint = () => {
    const dark = root.dataset.theme !== 'light';
    b.innerHTML = (dark ? sun : moon) + `<span class="theme-label">${dark ? 'Light mode' : 'Dark mode'}</span>`;
    b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  };
  b.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    paint();
  });
  paint();
})();


// Back to top
(function () {
  const btn = document.getElementById('toTop');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  addEventListener('scroll', () => btn.classList.toggle('show', scrollY > 400), { passive: true });
})();
