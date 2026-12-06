(function () {
  'use strict';

  var form = document.getElementById('plan-form');
  if (!form) return;
  form.setAttribute('novalidate', '');

  var license = document.getElementById('plan-license');
  var error = document.getElementById('plan-license-error');

  function checkLicense() {
    if (license.checked) {
      license.removeAttribute('aria-invalid');
      error.textContent = '';
      return true;
    }
    license.setAttribute('aria-invalid', 'true');
    error.textContent = 'Please accept the ChefYum License to continue.';
    return false;
  }

  license.addEventListener('change', function () {
    if (license.hasAttribute('aria-invalid')) checkLicense();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!checkLicense()) license.focus();
  });
})();
