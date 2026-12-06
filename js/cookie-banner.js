(function () {
  'use strict';

  var STORAGE_KEY = 'cy_consent';
  var MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

  var banner, details, settingsBtn, analyticsBox, statusEl, opener;

  function readConsent() {
    try {
      var data = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (data && Date.now() - data.date < MAX_AGE_MS) return data;
    } catch (e) {  }
    return null;
  }

  function saveConsent(analytics) {
    var data = { necessary: true, analytics: analytics, date: Date.now() };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch (e) {}
    applyConsent(data);
    closeBanner();
    announce(analytics
      ? 'Your cookie settings have been saved: all cookies accepted.'
      : 'Your cookie settings have been saved: only necessary cookies.');
  }

  function applyConsent(data) {
    if (data.analytics) {
      console.info('[ChefYum mock] Analytics would be loaded now.');
    } else {
      console.info('[ChefYum mock] Analytics disabled – nothing is loaded.');
    }
  }

  function buildBanner() {
    banner = document.createElement('section');
    banner.className = 'cookie-banner';
    banner.setAttribute('aria-labelledby', 'cookie-title');
    banner.hidden = true;
    banner.innerHTML =
      '<div class="wrap cookie-inner">' +
        '<h2 id="cookie-title" class="cookie-title">Cookie settings</h2>' +
        '<p>ChefYum uses necessary cookies to keep you logged in. With your consent, we also want to use ' +
          'analytics cookies to analyze how our website is used. You can change your choice at any ' +
          'time via “Cookie settings” at the bottom of every page. More in our ' +
          '<a href="privacy.html#privacy-s5">Privacy Policy</a>.</p>' +
        '<div id="cookie-details" class="cookie-details" hidden>' +
          '<fieldset>' +
            '<legend>Choose which cookies we may use</legend>' +
            '<div class="cookie-option">' +
              '<input type="checkbox" id="cookie-necessary" checked disabled aria-describedby="cookie-necessary-desc">' +
              '<label for="cookie-necessary">Necessary cookies (always active)</label>' +
              '<p id="cookie-necessary-desc" class="hint">Keep you logged in and save your cookie choice.</p>' +
            '</div>' +
            '<div class="cookie-option">' +
              '<input type="checkbox" id="cookie-analytics" aria-describedby="cookie-analytics-desc">' +
              '<label for="cookie-analytics">Analytics cookies</label>' +
              '<p id="cookie-analytics-desc" class="hint">Help us improve the website with anonymous usage statistics.</p>' +
            '</div>' +
          '</fieldset>' +
          '<button type="button" class="btn cookie-btn" data-action="save">Save my choice</button>' +
        '</div>' +
        '<div class="cookie-actions">' +
          '<button type="button" class="btn cookie-btn" data-action="accept">Accept all</button>' +
          '<button type="button" class="btn cookie-btn" data-action="reject">Reject all</button>' +
          '<button type="button" class="cookie-btn cookie-btn-outline" data-action="settings" ' +
            'aria-expanded="false" aria-controls="cookie-details">Customize</button>' +
        '</div>' +
      '</div>';

    var skip = document.querySelector('.skip');
    if (skip) skip.after(banner); else document.body.prepend(banner);

    details = banner.querySelector('#cookie-details');
    settingsBtn = banner.querySelector('[data-action="settings"]');
    analyticsBox = banner.querySelector('#cookie-analytics');

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-action]');
      if (!btn) return;
      switch (btn.dataset.action) {
        case 'accept': saveConsent(true); break;
        case 'reject': saveConsent(false); break;
        case 'save': saveConsent(analyticsBox.checked); break;
        case 'settings': toggleDetails(); break;
      }
    });

    banner.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !details.hidden) {
        toggleDetails();
        settingsBtn.focus();
      }
    });

    statusEl = document.createElement('p');
    statusEl.className = 'sr-only';
    statusEl.setAttribute('role', 'status');
    document.body.appendChild(statusEl);
  }

  function toggleDetails() {
    var open = details.hidden;
    details.hidden = !open;
    settingsBtn.setAttribute('aria-expanded', String(open));
    settingsBtn.textContent = open ? 'Hide options' : 'Customize';
    updateSpace();
  }

  function openBanner(fromButton) {
    opener = fromButton || null;
    var saved = readConsent();
    analyticsBox.checked = !!(saved && saved.analytics);
    banner.hidden = false;
    updateSpace();
    if (opener) {
      if (details.hidden) toggleDetails();
      banner.querySelector('#cookie-title').setAttribute('tabindex', '-1');
      banner.querySelector('#cookie-title').focus();
    }
  }

  function closeBanner() {
    var hadFocus = banner.contains(document.activeElement);
    banner.hidden = true;
    if (!details.hidden) toggleDetails();
    updateSpace();
    if (hadFocus) {
      if (opener) opener.focus();
      else document.getElementById('main').focus();
    }
  }

  function announce(text) {
    statusEl.textContent = '';
    setTimeout(function () { statusEl.textContent = text; }, 50);
  }

  function updateSpace() {
    var h = banner.hidden ? 0 : banner.offsetHeight;
    document.body.style.paddingBottom = h ? h + 'px' : '';
    document.documentElement.style.scrollPaddingBottom = h ? (h + 16) + 'px' : '';
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildBanner();
    window.addEventListener('resize', updateSpace);

    document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
      btn.hidden = false;
      btn.addEventListener('click', function () { openBanner(btn); });
    });

    var saved = readConsent();
    if (saved) applyConsent(saved);
    else openBanner(null);
  });
})();
