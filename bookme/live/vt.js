/* Landing <-> customizer page change (see vt.css). pgGo(fn): fade the page out at once, then navigate. */
(() => {
  const r = document.documentElement;
  window.pgGo = (go) => { r.classList.add('pg-leave'); setTimeout(go, 180); };
  // Back/forward cache: the page comes back as it was left (faded out). Show it again with the fade-in.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    r.classList.remove('pg-leave', 'pg-enter'); void r.offsetWidth; r.classList.add('pg-enter');
  });
})();
