/* OpenSeeds — small progressive enhancements. Everything works without this file except
   theme switching, copy/native share, QR rendering and library filtering. No tracking, no storage. */
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');

  /* Theme: follows the device setting; the toggle changes it for this page view only (nothing is stored). */
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var chosen = null;
  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  applyTheme(mq && mq.matches ? 'dark' : 'light');
  if (mq && mq.addEventListener) mq.addEventListener('change', function (e) { if (!chosen) applyTheme(e.matches ? 'dark' : 'light'); });

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) {
      applyTheme(root.getAttribute('data-theme'));
      toggle.addEventListener('click', function () {
        chosen = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(chosen);
      });
    }

    /* Mobile menu */
    var menuBtn = document.querySelector('[data-menu-toggle]');
    var nav = document.getElementById('site-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); }
      });
    }

    /* Header border on scroll */
    var header = document.querySelector('.site-header');
    function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* Reveal on scroll */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
      reveals.forEach(function (el) { io.observe(el); });
    } else { reveals.forEach(function (el) { el.classList.add('is-visible'); }); }

    initShare();
    initLibrary();
  });

  /* The address shared is the configured public address when one is set at build time,
     otherwise the address this page is actually being viewed at. Nothing is invented. */
  function pageUrl(el) {
    var configured = el && el.getAttribute('data-share-url');
    if (configured) return configured;
    var u = window.location.href.split('#')[0].split('?')[0];
    return u;
  }

  function initShare() {
    document.querySelectorAll('[data-share]').forEach(function (box) {
      var url = pageUrl(box);
      var title = box.getAttribute('data-share-title') || document.title;
      var text = box.getAttribute('data-share-text') || '';
      var status = box.querySelector('.share-status');
      var e = encodeURIComponent;
      var links = {
        facebook: 'https://www.facebook.com/sharer/sharer.php?u=' + e(url),
        linkedin: 'https://www.linkedin.com/sharing/share-offsite/?url=' + e(url),
        x: 'https://x.com/intent/post?text=' + e(title) + '&url=' + e(url),
        email: 'mailto:?subject=' + e(title) + '&body=' + e(text + '\n\n' + url)
      };
      box.querySelectorAll('[data-share-link]').forEach(function (a) {
        var k = a.getAttribute('data-share-link');
        if (links[k]) a.setAttribute('href', links[k]);
      });
      var input = box.querySelector('.share-url input');
      if (input) input.value = url;

      function say(msg) { if (status) { status.textContent = msg; } }

      var copyBtn = box.querySelector('[data-copy-link]');
      if (copyBtn) copyBtn.addEventListener('click', function () {
        function fallback() {
          if (input) { input.focus(); input.select(); }
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
          say(ok ? 'Link copied.' : 'Link selected. Press Ctrl+C or Cmd+C to copy it.');
        }
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(url).then(function () { say('Link copied.'); }, fallback);
        } else { fallback(); }
      });

      var nativeBtn = box.querySelector('[data-native-share]');
      if (nativeBtn) {
        if (navigator.share) {
          nativeBtn.hidden = false;
          nativeBtn.addEventListener('click', function () {
            navigator.share({ title: title, text: text, url: url }).catch(function () {});
          });
        } else { nativeBtn.hidden = true; }
      }

      var qrBox = box.querySelector('[data-qr]');
      if (qrBox && window.qrcode) renderQr(qrBox, url, box.getAttribute('data-qr-name') || 'openseeds');
    });
  }

  function renderQr(qrBox, url, name) {
    var qr = window.qrcode(0, 'M');
    qr.addData(url); qr.make();
    var n = qr.getModuleCount(), q = 4, size = n + q * 2, d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) d += 'M' + (c + q) + ' ' + (r + q) + 'h1v1h-1z';
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges" role="img" aria-label="QR code for ' + url.replace(/"/g, '') + '"><rect width="100%" height="100%" fill="#ffffff"/><path d="' + d + '" fill="#1f3b2d"/></svg>';
    var holder = qrBox.querySelector('.qr__code');
    holder.innerHTML = svg;
    var cap = qrBox.querySelector('[data-qr-url]');
    if (cap) cap.textContent = url;

    function download(blob, filename) {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    }
    var svgBtn = qrBox.querySelector('[data-qr-svg]');
    if (svgBtn) svgBtn.addEventListener('click', function () { download(new Blob([svg], { type: 'image/svg+xml' }), name + '-qr.svg'); });
    var pngBtn = qrBox.querySelector('[data-qr-png]');
    if (pngBtn) pngBtn.addEventListener('click', function () {
      var scale = 16, canvas = document.createElement('canvas');
      canvas.width = canvas.height = size * scale;
      var ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#1f3b2d';
      for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (qr.isDark(r, c)) ctx.fillRect((c + q) * scale, (r + q) * scale, scale, scale);
      canvas.toBlob(function (b) { if (b) download(b, name + '-qr.png'); }, 'image/png');
    });
  }

  /* Seed Library: client-side search over the published seed index embedded in the page. */
  function initLibrary() {
    var lib = document.querySelector('[data-library]');
    var dataEl = document.getElementById('seed-index');
    if (!lib || !dataEl) return;
    var seeds = JSON.parse(dataEl.textContent);
    var q = lib.querySelector('#seed-search');
    var cat = lib.querySelector('#seed-category');
    var st = lib.querySelector('#seed-status');
    var cards = Array.prototype.slice.call(lib.querySelectorAll('[data-seed-id]'));
    var count = lib.querySelector('.library-count');
    var empty = lib.querySelector('.empty-state');
    var params = new URLSearchParams(window.location.search);
    if (params.get('q')) q.value = params.get('q');
    if (params.get('category')) cat.value = params.get('category');
    if (params.get('status')) st.value = params.get('status');

    function norm(s) { return String(s || '').toLowerCase(); }
    function apply() {
      var terms = norm(q.value).split(/\s+/).filter(Boolean);
      var shown = 0;
      cards.forEach(function (card) {
        var s = seeds[card.getAttribute('data-seed-id')];
        var hay = norm([s.id, '#' + s.id, s.title, s.shortDescription, s.categories.join(' '), s.keywords.join(' '), s.beneficiaries.join(' '), s.contributor].join(' '));
        var ok = terms.every(function (t) { return hay.indexOf(t) !== -1; })
          && (!cat.value || s.categories.indexOf(cat.value) !== -1)
          && (!st.value || s.status === st.value);
        card.hidden = !ok; if (ok) shown++;
      });
      count.textContent = shown === 1 ? 'Showing 1 seed' : 'Showing ' + shown + ' seeds';
      empty.hidden = shown !== 0;
    }
    [q, cat, st].forEach(function (el) { el.addEventListener('input', apply); el.addEventListener('change', apply); });
    var reset = lib.querySelector('[data-reset]');
    if (reset) reset.addEventListener('click', function () { q.value = ''; cat.value = ''; st.value = ''; apply(); q.focus(); });
    apply();
  }
})();
