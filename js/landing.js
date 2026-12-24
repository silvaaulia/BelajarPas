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
  const navbar = document.getElementById('main-navbar');

  if (!navbar) return;

  // Navbar scroll effect
  function updateNavbar() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 30);
  }

  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // Scroll progress
  const progress = document.createElement('div');
  progress.id = 'bp-scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  function updateProgress() {
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

    progress.style.width = percentage + '%';
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  // Section reveal animation
  const revealElements = document.querySelectorAll(
    '#view-landing section h2, #view-landing .bp-learning-card'
  );

  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
      element.classList.add('bp-reveal');
      observer.observe(element);
    });
  }
})();