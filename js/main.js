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
        r.textContent = 'That’s a bit outside our usual patch, but get in touch and we’ll let you know.';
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
      if (res.ok) { form.reset(); show(ok, 'Thanks! Tommy will be in touch, usually the same or next day. For a faster price, WhatsApp photos to 07715 820326.'); }
      else { show(err, 'Something went wrong sending that. Please call or WhatsApp us on 07715 820326.'); }
    }).catch(function () {
      show(err, 'Couldn’t send that. Please check your connection, or call or WhatsApp us on 07715 820326.');
    }).then(function () { btn.disabled = false; });
  });
})();
