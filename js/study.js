/* ОСМ — один лендинг для GitHub Pages и блока T123. */
(() => {
  'use strict';
  const root = document.getElementById('osm-study');
  if (!root || root.dataset.mounted) return;
  const base = new URL('../', document.currentScript.src);
  const config = window.OSM_STUDY_CONFIG || {};
  const site = 'https://sacred-machine-society.org/';
  const expo = 'https://godwasill.github.io/SMS-3d/';
  const videoName = 'ОСМ - медитация 1.mp4';
  const $ = selector => root.querySelector(selector);
  const $$ = selector => Array.from(root.querySelectorAll(selector));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const compact = matchMedia('(width < 1440px)');
  const mouseDesktop = matchMedia('(width >= 1024px) and (hover: hover) and (pointer: fine)');
  const asset = path => new URL(path, base).href;
  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function safeURL(value, fallback) {
    try {
      const url = new URL(value);
      if (url.protocol === 'https:' || url.protocol === 'http:') return url.href;
    } catch { /* No override. */ }
    return fallback;
  }
  const links = {
    site: safeURL(config.site, site),
    expo: safeURL(config.expo, expo).replace(/^https:\/\/sacred-machine-society\.org\/expo\/?$/, expo),
    telegram: safeURL(config.telegram, 'https://t.me/Society_of_Sacred_Machine'),
    instagram: safeURL(config.instagram, 'https://www.instagram.com/sacred_machine_society'),
    contact: safeURL(config.contact, 'https://t.me/vkonkret')
  };

  // Direct rendering on Pages. Import the same markup only for a Tilda host.
  async function mount() {
    if (!$('#osm-title')) {
      const response = await fetch(asset('index.html'));
      if (!response.ok) throw Error('HTTP ' + response.status);
      const fragment = document.createElement('template');
      fragment.innerHTML = await response.text();
      const source = fragment.content.querySelector('#osm-study');
      if (!source) throw Error('Нет разметки проекта');
      source.querySelectorAll('img[src]').forEach(img => { img.src = asset(img.getAttribute('src')); });
      root.replaceChildren(...source.childNodes);
    }
    root.dataset.mounted = 'true';
    $$('a[data-link]').forEach(a => { a.href = links[a.dataset.link]; });
    const frame = $('.site iframe');
    if (config.autoSite === false) {
      frame.remove();
      $('.restore').hidden = false;
    } else if (frame.src !== links.site) frame.src = links.site;
    root.classList.add('mounted');
    frames();
    navigation();
    artwork();
    media();
  }

  function frames() {
    const shells = Object.fromEntries($$('[data-frame]').map(s => [s.dataset.frame, s]));
    const open = $('.open-expo');
    function controls(kind) {
      const shell = shells[kind];
      const group = document.createElement('div');
      group.className = 'frame-actions';
      const full = document.createElement('button');
      full.type = 'button';
      full.textContent = 'На весь экран';
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = 'Закрыть';
      group.append(full, close);
      shell.append(group);
      full.onclick = async () => {
        try {
          if (document.fullscreenElement === shell) await document.exitFullscreen();
          else await shell.requestFullscreen();
        } catch { window.open(links[kind], '_blank', 'noopener'); }
      };
      close.onclick = () => stop(kind, true);
    }
    function load(kind) {
      const shell = shells[kind];
      if (shell.querySelector('iframe') || (kind === 'expo' && !mouseDesktop.matches)) return;
      const frame = document.createElement('iframe');
      frame.src = links[kind];
      frame.title = kind === 'site' ? 'Сайт Общества Сакральной Машины' : 'Виртуальная экспозиция ОСМ';
      frame.allow = 'autoplay; fullscreen';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      shell.querySelector('[data-load]').hidden = true;
      if (kind === 'expo') {
        $('.poster').hidden = true;
        open.hidden = false;
      }
      shell.append(frame);
      controls(kind);
      frame.focus({preventScroll: true});
    }
    function stop(kind, focus) {
      const shell = shells[kind];
      if (document.fullscreenElement === shell) document.exitFullscreen().catch(() => {});
      shell.querySelector('iframe')?.remove();
      shell.querySelector('.frame-actions')?.remove();
      const button = shell.querySelector('[data-load]');
      button.hidden = false;
      if (kind === 'expo') {
        $('.poster').hidden = false;
        open.hidden = true;
      }
      if (focus) button.focus({preventScroll: true});
    }
    if ($('.site iframe')) controls('site');
    $$('[data-load]').forEach(btn => { btn.onclick = () => load(btn.dataset.load); });
    document.addEventListener('fullscreenchange', () => {
      $$('.frame-actions').forEach(group => {
        group.firstElementChild.textContent = document.fullscreenElement === group.parentElement ? 'Свернуть' : 'На весь экран';
      });
    });
    mouseDesktop.addEventListener('change', () => {
      if (!mouseDesktop.matches && $('.expo iframe')) stop('expo', false);
    });
  }

  function navigation() {
    const header = $('.bar');
    const nav = $('#osm-nav');
    const button = $('.menu-button');
    const marker = $('.marker');
    const items = $$('#osm-nav a');
    const sections = items.map(item => $(item.hash));
    const main = $('main');
    const quotes = $('.quotes');
    const toggle = $('.quote-toggle');
    let active = items[0], hover = null, frame = 0, previous = 0;
    let pending = null, deadline = 0;
    let x = 0, width = 88, vx = 0, vw = 0, targetX = 0, targetW = 88;
    // Damped motion starts from the line's actual position and velocity, even mid-flight.
    function draw() {
      marker.style.transform = 'translate3d(' + x + 'px,0,0) scaleX(' + Math.max(2, width) + ')';
    }
    function animate(time) {
      const dt = previous ? clamp((time - previous) / 1000, .001, .032) : .016;
      previous = time;
      const steps = Math.ceil(dt / .008), step = dt / steps;
      for (let i = 0; i < steps; i++) {
        vx += ((targetX - x) * 145 - vx * 18.5) * step;
        vw += ((targetW - width) * 165 - vw * 20) * step;
        x += vx * step;
        width += vw * step;
      }
      if (Math.abs(x - targetX) + Math.abs(width - targetW) < .1 && Math.abs(vx) + Math.abs(vw) < 2) {
        x = targetX; width = targetW; vx = vw = frame = previous = 0;
      } else frame = requestAnimationFrame(animate);
      draw();
    }
    function move(immediate = false) {
      if (compact.matches) return;
      const item = hover || active;
      const bounds = item.getBoundingClientRect();
      targetX = bounds.left - nav.getBoundingClientRect().left;
      targetW = bounds.width;
      if (immediate || motion.matches) {
        cancelAnimationFrame(frame);
        frame = previous = vx = vw = 0;
        x = targetX; width = targetW;
        draw();
      } else if (!frame) frame = requestAnimationFrame(animate);
    }
    function select(item) {
      if (item === active) return;
      active.removeAttribute('aria-current');
      active = item;
      active.setAttribute('aria-current', 'location');
      move();
    }
    function menu(on) {
      button.setAttribute('aria-expanded', String(on));
      button.setAttribute('aria-label', on ? 'Закрыть меню' : 'Открыть меню');
      document.documentElement.classList.toggle('osm-menu-open', on);
      main.inert = on;
    }
    const isOpen = () => button.getAttribute('aria-expanded') === 'true';
    button.onclick = () => menu(!isOpen());
    header.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen()) { menu(false); button.focus(); }
      if (e.key !== 'Tab' || !isOpen()) return;
      if (e.shiftKey && document.activeElement === $('.brand')) {
        e.preventDefault(); items.at(-1).focus();
      } else if (!e.shiftKey && document.activeElement === items.at(-1)) {
        e.preventDefault(); $('.brand').focus();
      }
    });
    items.forEach(a => {
      a.onpointerenter = () => { if (!compact.matches) { hover = a; move(); } };
      a.onfocus = () => { if (a.matches(':focus-visible')) { hover = a; move(); } };
    });
    nav.onpointerleave = nav.onfocusout = () => { hover = null; move(); };

    const anchorInset = section => parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    function update() {
      if (pending && performance.now() < deadline) {
        if (Math.abs(pending.getBoundingClientRect().top - anchorInset(pending)) > 2 &&
            scrollY + innerHeight < document.documentElement.scrollHeight - 2 && scrollY > 1) return;
      }
      pending = null;
      const line = header.offsetHeight + Math.min(150, innerHeight * .18);
      let index = 0;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= line) index = i;
      }
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) index = items.length - 1;
      select(items[index]);
    }
    function jump(hash, smooth) {
      const section = hash && document.getElementById(hash.slice(1));
      if (!section || !main.contains(section)) return;
      menu(false);
      hover = null;
      const top = Math.max(0, section.getBoundingClientRect().top + scrollY - anchorInset(section));
      pending = section;
      deadline = performance.now() + 2200;
      const index = sections.indexOf(section);
      if (index >= 0 || hash === '#osm-title') select(items[Math.max(0,index)]);
      window.scrollTo({top, behavior: smooth && !motion.matches ? 'smooth' : 'instant'});
      if (smooth) {
        section.tabIndex = -1;
        section.focus({preventScroll:true});
        section.addEventListener('blur', () => section.removeAttribute('tabindex'), {once:true});
      }
    }
    header.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, '', a.hash);
      jump(a.hash, true);
    });
    window.addEventListener('hashchange', () => jump(location.hash || '#osm-title', false));
    ['wheel','touchstart','keydown'].forEach(name => window.addEventListener(name, () => { pending = null; }, {passive:true}));
    let scheduled = false;
    window.addEventListener('scroll', () => {
      if (!scheduled) requestAnimationFrame(() => {
        scheduled = false;
        if (hover) { hover = null; move(); }
        update();
      });
      scheduled = true;
    }, {passive:true});
    window.addEventListener('scrollend', () => { pending = null; update(); });
    window.addEventListener('resize', () => { update(); move(true); });
    compact.addEventListener('change', () => { menu(false); hover = null; move(true); });
    motion.addEventListener('change', () => move(true));
    toggle.onclick = () => {
      const expanded = quotes.classList.toggle('expanded');
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.textContent = expanded ? 'скрыть цитаты' : 'открыть все цитаты';
      if (!expanded && toggle.getBoundingClientRect().top < header.offsetHeight) jump('#osm-present', false);
      update();
    };
    update(); move(true);
    document.fonts.ready.then(() => {
      if (location.hash && !pending && performance.now() < 3500) jump(location.hash, false);
      update(); move(true);
    });
  }

  function artwork() {
    const mask = $('.odyssey');
    const film = $('.film');
    const bar = $('.bar');
    let scheduled = false;
    function position() {
      scheduled = false;
      if (motion.matches) {
        film.style.removeProperty('--drift');
        return;
      }
      const rect = mask.getBoundingClientRect();
      const top = bar.offsetHeight;
      if (rect.bottom <= top || rect.top >= innerHeight) return;
      // Use the full visible pass, from the first pixel up to the fixed header.
      const progress = (innerHeight - rect.top) / (innerHeight - top + rect.height);
      const travel = Math.max(0, film.offsetHeight - rect.height - 2);
      film.style.setProperty('--drift', (progress - .5) * travel + 'px');
    }
    function queue() {
      if (!scheduled) requestAnimationFrame(position);
      scheduled = true;
    }
    window.addEventListener('scroll', queue, {passive:true});
    window.addEventListener('resize', queue);
    motion.addEventListener('change', queue);
    new ResizeObserver(queue).observe($('main'));
    position();
    // Late-loading photographs start their zoom only once they can be seen.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
    }, {rootMargin: '-' + bar.offsetHeight + 'px 0px 0px'});
    $$('.photo').forEach(node => {
      const img = node.querySelector('img');
      if (img && !img.complete) img.addEventListener('load', () => observer.observe(node), {once: true});
      else observer.observe(node);
    });
  }

  // GitHub Pages has no directory index. Use the public tree only for discovering
  // optional file names. A static mirror or unavailable API falls back to direct URLs.
  async function media() {
    let paths;
    if (base.hostname === 'godwasill.github.io') {
      try {
        const result = await fetch('https://api.github.com/repos/Godwasill/Expo-SMS-opencalls/git/trees/main?recursive=1',
          {signal: AbortSignal.timeout(3500), credentials:'omit', referrerPolicy:'no-referrer'});
        if (result.ok) {
          const listing = await result.json();
          if (!listing.truncated && Array.isArray(listing.tree)) {
            paths = listing.tree.filter(f => f.type === 'blob').map(f => f.path);
          }
        }
      } catch { /* Direct loading below. */ }
    }
    function photo(slot) {
      const number = slot.dataset.photo;
      const prefix = 'assets/exhibition/' + number + '.';
      const formats = ['jpg','webp','png','jpeg','avif'];
      const candidates = paths
        ? formats.map(ext => paths.find(path => path.toLowerCase() === prefix + ext)).filter(Boolean)
        : formats.map(ext => prefix + ext);
      if (!candidates.length) return;
      const img = new Image();
      img.alt = slot.innerText.replace(/\n/g,' ');
      img.decoding = 'async';
      img.onload = () => slot.replaceChildren(img);
      function attempt() {
        const path = candidates.shift();
        if (path) img.src = asset(path);
      }
      img.onerror = attempt;
      attempt();
    }
    function video(slot) {
      const exact = 'assets/video/' + videoName;
      const path = paths ? paths.find(p => p.normalize().toLowerCase() === exact.toLowerCase()) : exact;
      if (!path) return;
      const v = document.createElement('video');
      v.controls = v.playsInline = true;
      v.preload = 'metadata';
      v.setAttribute('aria-label', 'ОСМ — медитация 1');
      const label = slot.firstElementChild;
      v.onloadedmetadata = () => { label.hidden = true; v.hidden = false; };
      v.onerror = () => { v.remove(); label.hidden = false; };
      v.hidden = true;
      v.src = asset(path);
      slot.append(v);
    }
    const lazy = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        lazy.unobserve(e.target);
        if (e.target.dataset.photo) photo(e.target); else video(e.target);
      }
    }, {rootMargin: '800px 0px'});
    $$('[data-photo], .video-slot').forEach(n => lazy.observe(n));
  }
  mount().catch(error => {
    console.error('ОСМ', error);
    if (!$('#osm-title')) {
      const link = document.createElement('a');
      link.href = base.href; link.textContent = 'Открыть материалы ОСМ';
      root.replaceChildren(link);
    }
  });
})();
