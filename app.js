(function () {
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Menu button ----
  var btn = document.getElementById('menu-btn');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    if (!btn || !menu) return;
    menu.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Menu band karein' : 'Menu kholein');
  }
  if (btn && menu) {
    btn.addEventListener('click', function () { setMenu(menu.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
    document.addEventListener('click', function (e) {
      if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('a')) setMenu(false);
    });
  }

  // ---- Typing headline ----
  var typed = document.getElementById('typed');
  if (typed) {
    var phrases = (typed.getAttribute('data-phrases') || '').split('|').filter(Boolean);
    if (!phrases.length) phrases = [typed.textContent];
    if (reduce) {
      typed.textContent = phrases[0];
      var cr = document.querySelector('.caret');
      if (cr) cr.style.display = 'none';
    } else {
      var pi = 0, ci = 0, del = false;
      (function tick() {
        var full = phrases[pi];
        if (!del) {
          ci++;
          typed.textContent = full.slice(0, ci);
          if (ci === full.length) { del = true; return setTimeout(tick, 1700); }
          return setTimeout(tick, 75);
        }
        ci--;
        typed.textContent = full.slice(0, ci);
        if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; return setTimeout(tick, 350); }
        setTimeout(tick, 38);
      })();
    }
  }

  // ---- Scroll reveal ----
  var items = document.querySelectorAll('.reveal');
  if (items.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      items.forEach(function (el, i) { el.style.transitionDelay = ((i % 3) * 80) + 'ms'; io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add('in'); });
    }
  }

  // ---- Download link, version and contact come from config.json ----
  function apply(cfg) {
    cfg = cfg || {};
    var slot = document.getElementById('dl-slot');
    var url = (typeof cfg.apkUrl === 'string' && /^https:\/\//i.test(cfg.apkUrl)) ? cfg.apkUrl : '';
    if (slot) {
      slot.textContent = '';
      var el;
      if (url) {
        el = document.createElement('a');
        el.className = 'btn go';
        el.href = url;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        el.innerHTML = '<span>Android ke liye download</span><span class="pill">Available</span>';
      } else {
        el = document.createElement('div');
        el.className = 'btn off';
        el.innerHTML = '<span>Android ke liye download</span><span class="pill">Link jaldi aayega</span>';
      }
      slot.appendChild(el);
    }
    // Hero "Download App" buttons follow the real link
    document.querySelectorAll('[data-dl]').forEach(function (a) {
      if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });
    var sv = document.getElementById('st-ver');
    if (sv) sv.textContent = cfg.version ? 'v' + String(cfg.version).replace(/^v/i, '') : '—';
    var sa = document.getElementById('st-and');
    if (sa) sa.textContent = url ? 'Available' : 'Jaldi';
    var ver = document.getElementById('ver');
    if (ver) {
      ver.textContent = '';
      if (cfg.version) {
        var v = document.createElement('span');
        v.appendChild(document.createTextNode('Version '));
        var b = document.createElement('b');
        b.textContent = cfg.version;
        v.appendChild(b);
        ver.appendChild(v);
      }
      if (cfg.note) {
        var n = document.createElement('span');
        n.textContent = '· ' + cfg.note;
        ver.appendChild(n);
      }
      ver.hidden = !ver.childNodes.length;
    }
    var contact = document.getElementById('contact');
    if (contact) {
      contact.textContent = cfg.contact
        ? 'Sawal ya help ke liye contact karein: ' + cfg.contact
        : 'Sawal ya help ke liye app ke andar support se judein.';
    }
  }

  fetch('config.json', { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error('config'); return r.json(); })
    .then(apply)
    .catch(function () { apply({}); });
})();
