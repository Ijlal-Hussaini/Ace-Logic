/**
 * Ace Logic Pvt Ltd — Site Interactions
 */

var ACE_SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=61596912921176',
  instagram: 'https://www.instagram.com/acelogicofc/',
  indeed: 'https://pk.indeed.com/job/customer-sales-representatives-eed4baaf70643c29'
};

/* GOOGLE APPS SCRIPT: Web App URL connected to hr@acelogicgroup.com.
   Leave empty ('') to fall back to mailto:. */
var ACE_FORM_URL = 'https://script.google.com/macros/s/AKfycbz1Ec1Q_EeUGBbrDdVPzSUdhpZNlOxtx4MNkNRLgbs1U_jKGI-HyNyGUSszl1nPWLpESQ/exec';

(function () {
  'use strict';

  var body = document.body;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Social links */
  document.querySelectorAll('[data-s]').forEach(function (el) {
    var url = ACE_SOCIAL[el.getAttribute('data-s')];
    if (url) {
      el.href = url;
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
    } else {
      (el.closest('li') || el).style.display = 'none';
    }
  });

  /* Theme */
  var tgl = document.getElementById('tgl');
  var KEY = 'ace-theme';

  function setTheme(t, save) {
    body.setAttribute('data-theme', t);
    tgl.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    if (save) try { localStorage.setItem(KEY, t); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  setTheme(saved === 'dark' ? 'dark' : 'light', false);

  tgl.addEventListener('click', function () {
    body.classList.add('thm');
    setTheme(body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    setTimeout(function () { body.classList.remove('thm'); }, 500);
  });

  /* Scroll: shadow + progress bar + active nav + floating to-top */
  var nav = document.querySelector('.nav');
  var bar = document.getElementById('scrollBar');
  var toTop = document.getElementById('toTop');
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
  var sections = links.map(function (a) {
    return { link: a, el: document.getElementById(a.getAttribute('href').slice(1)) };
  }).filter(function (o) { return o.el; });

  var ticking = false;
  function onScroll() {
    ticking = false;
    var scrollY = window.pageYOffset || 0;
    var total = document.documentElement.scrollHeight - window.innerHeight;
    if (nav) nav.classList.toggle('scrolled', scrollY > 12);
    if (bar) bar.style.width = (total > 0 ? Math.min(100, (scrollY / total) * 100) : 0).toFixed(1) + '%';
    if (toTop) toTop.classList.toggle('show', scrollY > 360);

    var current = null;
    var mark = scrollY + 140;
    sections.forEach(function (s) { if (s.el.offsetTop <= mark) current = s.link; });
    links.forEach(function (a) { a.classList.toggle('active', a === current); });
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* Mobile menu */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  function toggleMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.textContent = open ? 'Close' : 'Menu';
  }
  burger.addEventListener('click', function (e) { e.stopPropagation(); toggleMenu(!menu.classList.contains('open')); });
  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== burger) toggleMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { toggleMenu(false); burger.focus(); }
  });

  /* Smooth scroll */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      toggleMenu(false);
      a.blur();
      var off = id === 'top' ? 0 : 70;
      var y = target.getBoundingClientRect().top + window.pageYOffset - off;
      window.scrollTo({ top: Math.max(y, 0), behavior: reduce ? 'auto' : 'smooth' });

      /* "Apply via contact form" shortcut */
      if (a.hasAttribute('data-apply-form')) {
        var sel = document.getElementById('alT');
        var nameIn = document.getElementById('alN');
        if (sel) sel.selectedIndex = 0;
        if (nameIn) setTimeout(function () { nameIn.focus({ preventScroll: true }); }, reduce ? 0 : 450);
      }
    });
  });

  /* Accordion */
  var items = document.querySelectorAll('.acc-item');
  items.forEach(function (item) {
    item.querySelector('.acc-trigger').addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      items.forEach(function (x) { x.classList.remove('open'); x.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { item.classList.add('open'); item.querySelector('.acc-trigger').setAttribute('aria-expanded', 'true'); }
    });
  });

  /* Scroll reveal */
  var rv = document.querySelectorAll('.label, .sec h2, .big, .about-right, .acc-item, .svc-card, .why-card, .offer-stat, .offer-card, .careers-top > div, .contact-info > div, form, .status-bar li');
  rv.forEach(function (el, i) { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 70 + 'ms'; });
  function show(el) { el.classList.add('in'); setTimeout(function () { el.style.transitionDelay = '0ms'; }, 1200); }
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); show(e.target); } }); }, { threshold: 0.12 });
    rv.forEach(function (el) { io.observe(el); });
  } else { rv.forEach(show); }

  /* Contact form */
  var form = document.getElementById('alForm');
  var st = document.getElementById('alS');
  function say(m, c, h) { st.className = 'form-status ' + (c || ''); if (h) st.innerHTML = m; else st.textContent = m; }
  form.addEventListener('input', function (e) { e.target.classList.remove('bad'); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (document.getElementById('alW').value) return;
    var n = document.getElementById('alN'), em = document.getElementById('alE'), p = document.getElementById('alP'), msg = document.getElementById('alM'), t = document.getElementById('alT');
    var nv = n.value.trim(), ev = em.value.trim(), pv = p.value.trim(), mv = msg.value.trim(), tv = t.value.split('|');
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ev);
    [n, em, msg].forEach(function (x) { x.classList.remove('bad'); });
    if (!nv || !mv || !ok) {
      if (!nv) n.classList.add('bad'); if (!ok) em.classList.add('bad'); if (!mv) msg.classList.add('bad');
      say('Please enter your name, a valid email address, and a message.', 'err');
      var bd = document.querySelector('#alForm .bad'); if (bd) bd.focus(); return;
    }
    var btn = form.querySelector('button[type="submit"]');
    var btnText = btn ? btn.textContent : '';

    if (ACE_FORM_URL) {
      if (btn) { btn.disabled = true; btn.textContent = 'Sending...'; }
      say('Sending your message...', '');

      fetch(ACE_FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: nv,
          email: ev,
          phone: pv || 'Not provided',
          topic: tv[1],
          message: mv
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data && data.success) {
            say('Message sent! Our HR team will get back to you shortly.', 'ok');
            form.reset();
          } else {
            say('Could not send right now. Please email us directly at <a href="mailto:' + tv[0] + '">' + tv[0] + '</a>.', 'err', true);
          }
        })
        .catch(function () {
          say('Network error. Please email us directly at <a href="mailto:' + tv[0] + '">' + tv[0] + '</a>.', 'err', true);
        })
        .finally(function () {
          if (btn) { btn.disabled = false; btn.textContent = btnText; }
        });
      return;
    }

    var href = 'mailto:' + tv[0] + '?subject=' + encodeURIComponent(tv[1] + ' from ' + nv) + '&body=' + encodeURIComponent('Name: ' + nv + '\nEmail: ' + ev + (pv ? '\nPhone: ' + pv : '') + '\n\n' + mv);
    window.location.href = href;
    say('Your email app should open with the message ready to send. If not, email us at <a href="mailto:' + tv[0] + '">' + tv[0] + '</a>.', 'ok', true);
    form.reset();
  });
})();
