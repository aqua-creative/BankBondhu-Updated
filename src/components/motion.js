// Each page render owns its listeners, observers and animation frame.
export function mountMotion(root) {
  const controller = new AbortController();
  const {signal} = controller;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const siteAurora = document.querySelector('#site-aurora');
  const header = root.querySelector('.header');
  const nav = root.querySelector('#nav');
  const hero = root.querySelector('.hero');
  const card = root.querySelector('.finance-scene');
  let paused = false;
  let heroVisible = true;
  const pauseButton = root.querySelector('.motion-toggle');
  function syncPause() {
    const systemPaused = document.hidden || reduced.matches;
    hero?.classList.toggle('motion-paused', paused || systemPaused || !heroVisible);
    siteAurora?.classList.toggle('motion-paused', paused || systemPaused);
    if (paused || systemPaused || !heroVisible) reset();
  }
  onPauseSetup();
  function onPauseSetup() {
    pauseButton?.addEventListener('click', () => {
      paused = !paused;
      pauseButton.setAttribute('aria-pressed', String(paused));
      pauseButton.firstChild.textContent = paused ? 'Resume animation ' : 'Pause animation ';
      syncPause();
    }, {signal});
  }
  let frame = 0, scrollFrame = 0, currentX = 0, currentY = 0, targetX = 0, targetY = 0;
  const on = (target, event, fn, options = {}) => target?.addEventListener(event, fn, {...options, signal});

  function paint() {
    hero?.style.setProperty('--pointer-x', currentX.toFixed(3));
    hero?.style.setProperty('--pointer-y', currentY.toFixed(3));
  }
  function tick() {
    currentX += (targetX - currentX) * .12;
    currentY += (targetY - currentY) * .12;
    paint();
    if (Math.abs(targetX - currentX) + Math.abs(targetY - currentY) > .002) {
      frame = requestAnimationFrame(tick);
    } else {
      currentX = targetX; currentY = targetY; paint(); frame = 0;
    }
  }
  function animateTo(x, y) {
    targetX = x; targetY = y;
    if (!frame) frame = requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame); frame = 0;
    currentX = currentY = targetX = targetY = 0;
    paint();
  }
  on(hero, 'pointermove', event => {
    if (paused || reduced.matches || !pointer.matches || event.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    animateTo(Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)),
      Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)));
  }, {passive:true});
  on(hero, 'pointerleave', () => animateTo(0, 0));
  on(card, 'focusin', reset);
  on(document, 'visibilitychange', syncPause);
  on(reduced, 'change', syncPause);
  on(pointer, 'change', reset);

  const indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  nav?.prepend(indicator);
  function highlight(link = nav?.querySelector('[aria-current="page"]')) {
    if (!link || innerWidth <= 1000) { indicator.style.opacity = '0'; return; }
    indicator.style.opacity = '1';
    indicator.style.width = `${link.offsetWidth}px`;
    indicator.style.height = `${link.offsetHeight}px`;
    indicator.style.transform = `translate(${link.offsetLeft}px, ${link.offsetTop}px)`;
  }
  on(nav, 'pointerover', e => { const link = e.target.closest('a'); if (link) highlight(link); });
  on(nav, 'pointerleave', () => highlight(nav.contains(document.activeElement) ? document.activeElement.closest('a') : undefined));
  on(nav, 'focusin', e => highlight(e.target.closest('a')));
  on(nav, 'focusout', e => { if (!nav.contains(e.relatedTarget)) highlight(); });
  function scrollState() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    header?.classList.toggle('is-scrolled', scrollY > 24);
    header?.style.setProperty('--read-progress', distance > 0 ? Math.min(1, scrollY / distance) : 0);
    if (hero && hero.getBoundingClientRect().bottom < 0) reset();
    scrollFrame = 0;
  }
  on(window, 'scroll', () => { if (!scrollFrame) scrollFrame = requestAnimationFrame(scrollState); }, {passive:true});
  on(window, 'resize', () => { highlight(); scrollState(); }, {passive:true});
  const resize = new ResizeObserver(() => { highlight(); scrollState(); });
  resize.observe(root);
  const heroObserver = new IntersectionObserver(entries => {
    heroVisible = entries[0].isIntersecting; syncPause();
  });
  if (hero) heroObserver.observe(hero);
  function closeMenu(focus = false) {
    const toggle = root.querySelector('#menu-toggle');
    if (toggle?.getAttribute('aria-expanded') !== 'true') return;
    toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
    if (focus) toggle.focus();
  }
  on(document, 'keydown', e => { if (e.key === 'Escape') closeMenu(true); });
  on(document, 'click', e => { if (!header?.contains(e.target)) closeMenu(); });

  const reveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        reveal.unobserve(entry.target);
      }
    });
  }, {threshold:.08});
  // Content stays visible by default, including when JavaScript is unavailable.
  root.querySelectorAll('.section-heading, .feature-band, .page-heading').forEach(element => {
    element.classList.add('motion-reveal'); reveal.observe(element);
  });
  highlight(); scrollState(); syncPause();
  return () => {
    controller.abort(); reset(); cancelAnimationFrame(scrollFrame);
    reveal.disconnect(); resize.disconnect(); heroObserver.disconnect(); indicator.remove();
  };
}
