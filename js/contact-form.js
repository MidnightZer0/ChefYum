(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  form.setAttribute('novalidate', '');

  var EMAIL_REGEX = /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;

  var status = document.getElementById('form-status');

  var fields = [
    {
      id: 'cf-name',
      check: function (value) {
        return value ? '' : 'Please enter your name.';
      }
    },
    {
      id: 'cf-email',
      check: function (value) {
        if (!value) return 'Please enter your email address.';
        if (!EMAIL_REGEX.test(value)) return 'Please enter a valid email address, for example name@example.com.';
        return '';
      }
    },
    {
      id: 'cf-message',
      check: function (value) {
        return value ? '' : 'Please enter a message.';
      }
    }
  ];

  function validate(field) {
    var input = document.getElementById(field.id);
    var error = document.getElementById(field.id + '-error');
    var message = field.check(input.value.trim());
    error.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
    return message ? input : null;
  }

  fields.forEach(function (field) {
    var input = document.getElementById(field.id);
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') validate(field);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.textContent = '';

    var firstInvalid = null;
    fields.forEach(function (field) {
      var bad = validate(field);
      if (bad && !firstInvalid) firstInvalid = bad;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    form.reset();
    status.textContent = 'Thank you! Your message has been sent. (Demo only – no data was transmitted.)';
  });
})();
