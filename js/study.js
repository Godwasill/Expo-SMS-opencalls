/* ОСМ — один лендинг для GitHub Pages и блока T123. */
(() => {
  'use strict';
  const root = document.getElementById('osm-study');
  if (!root || root.dataset.mounted) return;
  const base = new URL('../', document.currentScript.src);
  const config = window.OSM_STUDY_CONFIG || {};
  const site = 'https://sacred-machine-society.org/';
  const expo = 'https://godwasill.github.io/SMS-3d/';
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
      source.querySelectorAll('img[src], video[src]').forEach(img => { img.src = asset(img.getAttribute('src')); });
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
    wheelInertia();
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

  function wheelInertia() {
    const precise = matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0, target = 0, position = 0, last = 0;
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function tick(now) {
      const dt = clamp(now - last, 1, 40);
      last = now;
      target = clamp(target, 0, Math.max(0, document.documentElement.scrollHeight - innerHeight));
      // A short time constant preserves trackpad feel and softens wheel steps.
      position += (target - position) * (1 - Math.exp(-dt / 65));
      const settled = Math.abs(target - position) < .7;
      window.scrollTo({top: settled ? target : position, behavior: 'instant'});
      frame = settled ? 0 : requestAnimationFrame(tick);
    }
    function nativeScroll(el) {
      for (let n = el; n && n !== root; n = n.parentElement) {
        if (n.matches('video, input, textarea, select, [contenteditable], iframe')) return true;
        if (n.scrollHeight > n.clientHeight + 1 && /^(auto|scroll)$/.test(getComputedStyle(n).overflowY)) return true;
      }
      return false;
    }
    root.addEventListener('wheel', event => {
      if (!precise.matches || motion.matches || event.ctrlKey || event.shiftKey ||
          event.defaultPrevented || !event.cancelable || !event.deltaY ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          document.documentElement.classList.contains('osm-menu-open') ||
          document.fullscreenElement || nativeScroll(event.target)) {
        stop();
        return;
      }
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1);
      if (!frame) {
        position = target = scrollY;
        last = performance.now();
      } else if (Math.sign(delta) !== Math.sign(target - position)) {
        position = target = scrollY;
      }
      target = clamp(target + delta, 0, Math.max(0, document.documentElement.scrollHeight - innerHeight));
      if (!frame) frame = requestAnimationFrame(tick);
    }, {passive: false});
    ['pointerdown','touchstart','keydown','hashchange','resize','blur'].forEach(name =>
      window.addEventListener(name, stop, {passive: true}));
    motion.addEventListener('change', stop);
    precise.addEventListener('change', stop);
    // Anchor navigation, including keyboard activation, retains its native smooth scroll.
    $('.bar').addEventListener('click', stop, {capture: true});
  }

  function artwork() {
    const mask = $('.odyssey');
    const film = $('.film');
    const bar = $('.bar');
    const photos = $$('.photo').map((node, index) => ({
      node, index, img: node.querySelector('img'),
      container: node.closest('[data-photo-row]') || node,
      started: false, settled: false
    }));
    let scheduled = false, activeRows = new Set();

    async function prepare(photo) {
      if (photo.started) return;
      photo.started = true;
      const {node, img} = photo;
      img.loading = 'eager';
      try {
        await img.decode();
      } catch {
        // Numbered files may still be replaced with a different image format.
        if (node.dataset.photo) {
          const exts = ['webp','png','jpeg','avif','JPG','WEBP','PNG','JPEG','AVIF'];
          for (const ext of exts) {
            img.src = asset('assets/exhibition/' + node.dataset.photo + '.' + ext);
            try { await img.decode(); break; } catch { /* Try the next extension. */ }
          }
        }
      } finally {
        photo.settled = true;
        queue();
      }
    }

    function updatePhotos(top) {
      // Recalculate rows from the rendered grid, including the tablet wrap.
      const rows = [];
      for (const photo of photos) {
        const rect = photo.node.getBoundingClientRect();
        if (!rect.width || !rect.height) continue;
        let row = rows.find(r => r.container === photo.container && Math.abs(r.top - rect.top) < 1);
        if (!row) {
          row = {container: photo.container, top: rect.top, bottom: rect.bottom, photos: []};
          rows.push(row);
        }
        row.photos.push(photo);
        row.bottom = Math.max(row.bottom, rect.bottom);
      }
      const nextRows = new Set(), entering = [];
      for (const row of rows) {
        // Request every image of an approaching row together.
        if (row.top < innerHeight + 800 && row.bottom > -800) row.photos.forEach(prepare);
        const ready = row.photos.every(photo => photo.settled);
        const visible = ready && row.top < innerHeight && row.bottom > top;
        const key = row.photos.map(photo => photo.index).join(',');
        for (const {node} of row.photos) {
          node.classList.toggle('photo-ready', ready);
          if (!visible || !activeRows.has(key)) node.classList.remove('in-view');
          if (visible && !activeRows.has(key)) entering.push(node);
        }
        if (visible) nextRows.add(key);
      }
      if (entering.length) {
        // A regrouped row also restarts all animations on one rendering frame.
        void root.offsetWidth;
        entering.forEach(node => node.classList.add('in-view'));
      }
      activeRows = nextRows;
    }

    function position() {
      scheduled = false;
      const top = bar.offsetHeight;
      updatePhotos(top);
      if (motion.matches) {
        film.style.removeProperty('--drift');
        return;
      }
      const rect = mask.getBoundingClientRect();
      if (rect.bottom <= top || rect.top >= innerHeight) return;
      const progress = (innerHeight - rect.top) / (innerHeight - top + rect.height);
      const travel = Math.max(0, film.offsetHeight - rect.height - 2);
      film.style.setProperty('--drift', (progress - .5) * travel + 'px');
    }
    function queue() {
      if (!scheduled) requestAnimationFrame(position);
      scheduled = true;
    }
    window.addEventListener('scroll', queue, {passive: true});
    window.addEventListener('resize', queue);
    motion.addEventListener('change', queue);
    new ResizeObserver(queue).observe($('main'));
    position();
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
