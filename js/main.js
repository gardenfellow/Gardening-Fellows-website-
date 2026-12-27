(function () {
  var cfg = window.GF_CONFIG || {};

  /* mobile menu */
  var mb = document.getElementById('menu-btn'), mn = document.getElementById('mobile-nav');
  if (mb && mn) {
    mb.addEventListener('click', function () {
      var open = mn.classList.toggle('open');
      mb.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mn.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { mn.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* "Quote for this" buttons pre-select the service */
  var svc = document.getElementById('svc');
  document.querySelectorAll('[data-svc]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!svc) return;
      for (var i = 0; i < svc.options.length; i++) {
        if (svc.options[i].value === a.getAttribute('data-svc')) { svc.selectedIndex = i; }
      }
    });
  });

  /* postcode checker: matches the outward code only */
  function outward(pc) {
    var v = pc.toUpperCase().replace(/\s+/g, '');
    var m = v.match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})?$/);
    return m ? m[1] : null;
  }
  var pcb = document.getElementById('pcb');
  if (pcb) {
    pcb.addEventListener('click', function () {
      var input = document.getElementById('pc'), r = document.getElementById('pcr');
      var raw = input.value.trim();
      r.style.color = 'var(--ink)';
      if (!raw) { r.textContent = 'Pop your postcode in first.'; return; }
      var oc = outward(raw);
      if (!oc) { r.textContent = 'That doesn’t look like a UK postcode. Try something like S11 8BU.'; return; }
      var list = cfg.coveredOutwardCodes || [];
      if (list.indexOf(oc) !== -1) {
        r.style.color = 'var(--green-dark)';
        r.textContent = 'Yes, we cover ' + raw.toUpperCase() + '. Get your free quote below.';
      } else {
        r.textContent = 'We cover anywhere within about 45 minutes’ drive of Sheffield. You may well be in range, so get in touch and we’ll confirm.';
      }
    });
  }

  /* quote form */
  var form = document.getElementById('qf');
  if (!form) return;
  var ok = document.getElementById('form-ok'), err = document.getElementById('form-err');

  function show(el, msg) {
    ok.style.display = 'none'; err.style.display = 'none';
    el.textContent = msg; el.style.display = 'block'; el.focus && el.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements['name'].value.trim();
    var phone = form.elements['phone'].value.trim();
    var email = form.elements['email'].value.trim();
    var pc = form.elements['postcode'].value.trim();
    var reply = form.querySelector('input[name="reply"]:checked').value;

    if (!name || !phone || !pc) { show(err, 'Please fill in your name, phone number and postcode.'); return; }
    if (reply === 'Email' && !email) { show(err, 'You picked email as the best way to reply, so please add your email address.'); return; }
    if (!form.elements['consent'].checked) { show(err, 'Please tick the box so we can use your details to reply.'); return; }
    if (form.elements['_gotcha'].value) { return; } /* spam trap */

    var endpoint = cfg.formEndpoint;
    if (!endpoint || endpoint.indexOf('[' + '[') !== -1) { show(err, 'The form isn’t switched on yet. Please call or WhatsApp us on 07715 820326.'); return; }

    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (res.ok) { form.reset(); document.dispatchEvent(new Event('gf-form-sent')); show(ok, 'Thanks! Tommy will be in touch, usually the same or next day. For a faster price, WhatsApp photos to 07715 820326.'); }
      else { show(err, 'Something went wrong sending that. Please call or WhatsApp us on 07715 820326.'); }
    }).catch(function () {
      show(err, 'Couldn’t send that. Please check your connection, or call or WhatsApp us on 07715 820326.');
    }).then(function () { btn.disabled = false; });
  });
})();


/* Analytics: cookieless Umami, only loads if a Website ID is set in js/config.js. */
(function () {
  var a = (window.GF_CONFIG || {}).analytics;
  if (!a || !a.websiteId) return;
  var el = document.createElement('script');
  el.defer = true; el.src = a.scriptUrl; el.setAttribute('data-website-id', a.websiteId);
  document.head.appendChild(el);
  function track(name) { if (window.umami && window.umami.track) window.umami.track(name); }
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('a[href]'); if (!l) return;
    var h = l.getAttribute('href');
    if (h.indexOf('tel:') === 0) track('click-call');
    else if (h.indexOf('wa.me') !== -1) track('click-whatsapp');
    else if (h.indexOf('instagram.com') !== -1) track('click-instagram');
  });
  document.addEventListener('gf-form-sent', function () { track('quote-form-sent'); });
})();


/* Shows which advert a lead came from. No cookies, nothing saved on the visitor's device.
   Reads the tags on the advert's link (utm_source, utm_medium, utm_campaign), carries them
   from page to page in the links, and adds them to the quote form and WhatsApp message. */
(function () {
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign'];
  var NAMES = { google: 'Google', facebook: 'Facebook', fb: 'Facebook', instagram: 'Instagram', ig: 'Instagram' };
  var here = new URLSearchParams(location.search), tags = {};
  KEYS.forEach(function (k) {
    var v = (here.get(k) || '').toLowerCase().replace(/[^a-z0-9 _-]/g, '').slice(0, 60);
    if (v) tags[k] = v;
  });
  var from = tags.utm_source;
  var name = from ? (NAMES[from] || from) : '';
  var label = from
    ? name + ' ad' + (tags.utm_campaign ? ' (' + tags.utm_campaign + ')' : '')
    : 'Not from a tagged ad';

  /* quote form: extra lines in the Formspree email, and the source in its subject */
  var form = document.getElementById('qf');
  if (form) {
    var add = function (field, value) {
      var i = document.createElement('input');
      i.type = 'hidden'; i.name = field; i.value = value;
      form.appendChild(i);
    };
    add('lead_source', label);
    KEYS.forEach(function (k) { if (tags[k]) add(k, tags[k]); });
    if (from && form.elements['_subject']) {
      form.elements['_subject'].value = 'New quote enquiry: ' + label;
    }
  }
  if (!from) return;

  document.querySelectorAll('a[href]').forEach(function (a) {
    var u;
    try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
    if (u.hostname === 'wa.me') {
      /* WhatsApp: start the message with where they saw you */
      if (!u.searchParams.has('text')) {
        a.href = u.origin + u.pathname + '?text=' +
          encodeURIComponent('Hi Tommy, I saw your ' + name + ' ad and I\'d like a quote.');
      }
    } else if (u.origin === location.origin && a.getAttribute('href').charAt(0) !== '#') {
      /* links to your own pages: keep the tags on */
      KEYS.forEach(function (k) { if (tags[k]) u.searchParams.set(k, tags[k]); });
      a.href = u.href;
    }
  });
})();
