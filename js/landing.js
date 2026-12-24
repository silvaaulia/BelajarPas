(() => {
  const toggle = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const icon = toggle.querySelector('[aria-hidden="true"]');
  const desktop = window.matchMedia('(min-width: 1024px)');
  const links = [...document.querySelectorAll('#main-navbar nav a[href^="#"]')];
  const sections = ['beranda', 'tentang', 'cara-kerja', 'faq'].map(id => document.getElementById(id));

  function setMenu(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    icon.textContent = open ? 'close' : 'menu';
  }

  setMenu(false);
  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  desktop.addEventListener('change', () => setMenu(false));

  document.addEventListener('click', event => {
    if (!menu.hidden && !menu.contains(event.target) && !toggle.contains(event.target)) {
      setMenu(false);
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || menu.hidden) return;
    setMenu(false);
    toggle.focus();
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const section = sections.find(item => '#' + item.id === link.hash);
    if (!section) return;
    event.preventDefault();
    if (menu.contains(link)) {
      setMenu(false);
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
    if (window.location.hash !== link.hash) window.history.pushState(null, '', link.hash);
    section.scrollIntoView();
  });

  let framePending = false;
  function updateCurrentSection() {
    framePending = false;
    const readingLine = window.innerHeight * 0.35;
    const current = sections.reduce(
      (active, section) => section.getBoundingClientRect().top <= readingLine ? section : active,
      sections[0]
    );
    links.forEach(link => {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function scheduleUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('load', scheduleUpdate);
  scheduleUpdate();
})();

(() => {
  const elements = document.querySelectorAll(
    '#view-landing .bp-reveal'
  );

  if (!elements.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(element => {
      element.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -30px 0px'
  });

  elements.forEach(element => observer.observe(element));
})();

(() => {
  const elements = document.querySelectorAll(
    '#view-landing section h2, ' +
    '#view-landing section h3, ' +
    '#view-landing section > div, ' +
    '#view-landing section article, ' +
    '#view-landing .bp-learning-card, ' +
    '#view-landing .bp-reveal'
  );

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const uniqueElements = [...new Set(elements)];

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -35px 0px'
  });

  uniqueElements.forEach(element => {
    element.classList.add('bp-reveal');
    observer.observe(element);
  });
})();
