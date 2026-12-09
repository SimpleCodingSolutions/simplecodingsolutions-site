/* Simple Coding Solutions site script.
   Fill these two in when ready; everything that needs them stays hidden/off until then. */
var SCS = {
  GA_ID: '',        // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'
  BOOKING_URL: ''   // Calendly or Google booking page, e.g. 'https://calendly.com/yourname/15min'
};

(function () {
  // Analytics (only loads when GA_ID is set)
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  if (SCS.GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(SCS.GA_ID);
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', SCS.GA_ID);
  }
  function track(name, params) { if (SCS.GA_ID) gtag('event', name, params || {}); }

  // Booking buttons
  document.querySelectorAll('[data-book]').forEach(function (a) {
    if (SCS.BOOKING_URL) {
      a.href = SCS.BOOKING_URL; a.target = '_blank'; a.rel = 'noopener'; a.hidden = false;
      a.addEventListener('click', function () { track('book_call_click', { location: a.dataset.book }); });
    }
  });

  // Click tracking
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('phone_click'); });
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('email_click'); });
  });
  document.querySelectorAll('a[href*="apps.apple.com"]').forEach(function (a) {
    a.addEventListener('click', function () { track('app_store_click', { app: a.dataset.app || '' }); });
  });

  // Lead forms: send to Formspree without leaving the page, then show a thank-you
  document.querySelectorAll('form.lead').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = f.querySelector('button[type=submit]'), err = f.querySelector('.err');
      if (err) err.textContent = '';
      btn.disabled = true; var label = btn.textContent; btn.textContent = 'Sending…';
      fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error('bad');
          f.classList.add('sent');
          track('generate_lead', { form: f.dataset.form || 'contact' });
          f.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function () {
          if (err) err.textContent = "That didn't go through. Please call or text (408) 832-7672, or email jonathan.simplecodingsolutions@outlook.com.";
          btn.disabled = false; btn.textContent = label;
        });
    });
  });

  // Footer year
  document.querySelectorAll('[data-year]').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
