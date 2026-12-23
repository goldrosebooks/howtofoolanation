(() => {
  'use strict';

  // The Learning Room also opens the quiz and Congress reader inside its own page.
  // The enclosing page owns the choice. Never start another set of tags in a frame.
  if (window.self !== window.top || document.getElementById('htfan-privacy')) return;

  const services = document.currentScript.dataset;
  const key = 'htfan.privacy.v1';
  const opener = document.querySelector('[data-privacy-choices]');
  if (!opener) return; // Missing controls must never enable optional scripts.
  const formButton = document.getElementById('htfan-open-form');
  const form = document.getElementById('htfan-form');
  const panel = document.createElement('section');
  panel.id = 'htfan-privacy';
  panel.hidden = true;
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-labelledby', 'htfan-privacy-title');
  panel.innerHTML = `
    <div class="htfan-copy">
      <h2 id="htfan-privacy-title">Your privacy choices</h2>
      <p>May we use Google and Metricool to measure visits and Google to show personalized ads? These services may use cookies. You can change your choice anytime. <a href="/privacy.html">Privacy Policy</a></p>
      <p id="htfan-status" hidden></p>
    </div>
    <div class="htfan-actions">
      <button type="button" id="htfan-reject">Reject</button>
      <button type="button" id="htfan-accept">Accept</button>
    </div>
    <button type="button" id="htfan-close" aria-label="Close without changing your choice">×</button>`;
  document.body.appendChild(panel);
  const status = document.getElementById('htfan-status');
  const reject = document.getElementById('htfan-reject');
  const accept = document.getElementById('htfan-accept');
  const close = document.getElementById('htfan-close');

  let running = false;
  let choice = null;
  let pageOnly = false;
  let returnFocus = false;

  function readChoice() {
    try {
      const value = localStorage.getItem(key);
      return value === 'accept' || value === 'reject' ? value : null;
    } catch {
      return null;
    }
  }

  function show(fromLink) {
    returnFocus = fromLink;
    status.textContent = choice === 'accept' ? 'You’ve accepted. Rejecting now reloads open pages on this site.' :
      choice === 'reject' ? 'You’ve rejected optional tracking.' : '';
    if (pageOnly) status.textContent = choice === 'accept' ? 'Accepted for this page only. Rejecting now reloads it.' : 'Rejected for this page only.';
    status.hidden = !choice;
    panel.hidden = false;
    opener.setAttribute('aria-expanded', 'true');
    if (fromLink) reject.focus({preventScroll:true});
  }

  function hide() {
    panel.hidden = true;
    opener.setAttribute('aria-expanded', 'false');
    if (returnFocus) opener.focus({preventScroll:true});
    returnFocus = false;
  }

  function loadScript(url, options) {
    const tag = document.createElement('script');
    tag.async = true;
    Object.assign(tag, options);
    tag.src = url;
    document.head.appendChild(tag);
  }

  function startServices() {
    if (running || choice !== 'accept' || !services.container) return;
    running = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    loadScript('https://www.googletagmanager.com/gtm.js?id=' + services.container);
    if (services.adsense) {
      loadScript('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' +
        services.adsense, {crossOrigin:'anonymous'});
    }
    if (services.metricool) {
      loadScript('https://tracker.metricool.com/resources/be.js', {
        onload() {
          if (choice === 'accept' && window.beTracker) {
            window.beTracker.t({hash:services.metricool});
          }
        }
      });
    }
  }

  function clearTrackingCookies() {
    // Only known, script-accessible first-party analytics and advertising cookies.
    try {
      const tracker = /^(?:_ga(?:_[\w-]+)?|_gid|_gat(?:_[\w-]+)?|_gcl_[\w-]+|_gac_[\w-]+|_dc_gtm_[\w-]+|__gads|__gpi|__eoi)$/;
      for (const entry of document.cookie.split(';')) {
        const name = entry.split('=')[0].trim();
        if (!tracker.test(name)) continue;
        const expiry = name + '=; Path=/; Max-Age=0; SameSite=Lax';
        document.cookie = expiry;
        if (location.hostname.endsWith('.howtofoolanation.com')) {
          document.cookie = expiry + '; Domain=howtofoolanation.com';
        }
      }
    } catch { /* Cookies may be disabled. */ }
  }

  function openForm() {
    if (!form || form.hasAttribute('src')) return;
    form.src = form.dataset.src;
    form.hidden = false;
    formButton.hidden = true;
  }

  function apply(next) {
    choice = next;
    if (choice !== 'accept') {
      if (choice === 'reject' || running) clearTrackingCookies();
      if (running) {
        // A third-party script already running cannot be unloaded by removing its tag.
        // Start a clean document with the new choice in place.
        location.reload();
        return;
      }
    } else {
      startServices();
      if (form) openForm();
    }
    if (choice) hide();
    else if (services.container) show(false);
  }

  function choose(next) {
    try {
      localStorage.setItem(key, next);
      pageOnly = false;
    } catch {
      // Keep the page usable in browsers that block site storage.
      pageOnly = true;
      try { localStorage.removeItem(key); } catch { /* Storage is blocked. */ }
    }
    apply(next);
  }

  function sync() {
    if (pageOnly) return;
    const saved = readChoice();
    if (saved !== choice) apply(saved);
  }

  opener.hidden = false;
  opener.addEventListener('click', () => show(true));
  accept.addEventListener('click', () => choose('accept'));
  reject.addEventListener('click', () => choose('reject'));
  close.addEventListener('click', hide);
  document.addEventListener('keydown', event => {
    if (!panel.hidden && event.key === 'Escape') hide();
  });
  if (formButton) {
    formButton.hidden = false;
    formButton.addEventListener('click', openForm);
  }
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) sync();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  apply(readChoice());
})();
