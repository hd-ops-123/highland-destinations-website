/* Highlights the tab of the section you are reading. Clicking a tab scrolls with the page's normal anchor behaviour. */
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.trip-tabs .tab'));
  if (!tabs.length) return;
  var items = tabs.map(function (t) {
    return { tab: t, sec: document.getElementById((t.getAttribute('href') || '').slice(1)) };
  }).filter(function (i) { return i.sec; });
  var bar = document.querySelector('.tabs-inner'), ticking = false, current = null;

  function update() {
    ticking = false;
    var active = items[0];
    items.forEach(function (i) { if (i.sec.getBoundingClientRect().top <= 140) active = i; });
    if (active === current) return;
    current = active;
    items.forEach(function (i) { i.tab.classList.toggle('active', i === active); });
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollLeft = active.tab.offsetLeft - (bar.clientWidth - active.tab.offsetWidth) / 2;
    }
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
