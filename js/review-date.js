(function () {
  var el = document.getElementById('review-date');
  if (!el) return;

  var start = new Date(2026, 11, 6);
  var cycle = 14 * 24 * 60 * 60 * 1000;
  var now = new Date();

  var passed = Math.max(0, Math.floor((now - start) / cycle));
  var last = new Date(2026, 11, 6 + passed * 14, 12);

  el.textContent = last.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  el.setAttribute('datetime', last.toISOString().slice(0, 10));
})();
