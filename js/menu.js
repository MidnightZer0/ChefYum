// ChefYum – mobile menu toggle (keyboard accessible, Esc closes)
(function () {
  document.documentElement.classList.add('js');
  var nav = document.getElementById('site-nav');
  var btn = document.querySelector('.menu-btn');
  if (!nav || !btn) return;

  function setMenu(open) {
    nav.setAttribute('data-open', String(open));
    btn.setAttribute('aria-expanded', String(open));
  }

  btn.addEventListener('click', function () {
    setMenu(nav.getAttribute('data-open') !== 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.getAttribute('data-open') === 'true') {
      setMenu(false);
      btn.focus();
    }
  });
})();
