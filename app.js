(() => {
  const page = location.pathname.split('/').pop().toLowerCase() || 'index.html';
  const icons = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 11 12 3l9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>',
    grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
    cart: '<svg viewBox="0 0 24 24"><path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>',
    contact: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-13.2 8L3 21l1-4.8A9 9 0 1 1 21 12Z"/><path d="M8 12h8M12 8v8"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>'
  };

  const header = document.createElement('header');
  header.className = 'app-header';
  header.innerHTML = `
    <a class="app-brand" href="index.html">by <span>AlZein</span></a>
    <div class="app-header-actions">
      <a class="app-icon-btn" href="cart.html" aria-label="سلة التسوق">
        ${icons.cart}<span class="app-cart-badge" id="appCartBadge">0</span>
      </a>
    </div>`;
  document.body.prepend(header);

  const scrollProgress = document.createElement('div');
  scrollProgress.className = 'site-scroll-progress';
  scrollProgress.setAttribute('aria-hidden', 'true');
  document.body.prepend(scrollProgress);

  const nav = document.createElement('nav');
  nav.className = 'app-bottom-nav';
  nav.setAttribute('aria-label', 'التنقل الرئيسي');
  const isHome = page === 'index.html' || page === '';
  const isCart = page === 'cart.html';
  nav.innerHTML = `
    <a class="${isHome ? 'active' : ''}" href="index.html">${icons.home}<span>الرئيسية</span></a>
    <a class="${['accessories.html','bags.html','cups.html'].includes(page) ? 'active' : ''}" href="index.html#categories">${icons.grid}<span>التشكيلة</span></a>
    <a class="${isCart ? 'active' : ''}" href="cart.html">${icons.cart}<span>السلة</span></a>
    <a href="index.html#footer">${icons.contact}<span>تواصلي</span></a>`;
  document.body.append(nav);

  function syncBadge() {
    let count = 0;
    try {
      const cart = JSON.parse(localStorage.getItem('unified_cart') || '[]');
      count = cart.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
    } catch (_) {}
    const badge = document.getElementById('appCartBadge');
    if (badge) badge.textContent = String(count);
  }
  syncBadge();
  document.addEventListener('click', () => setTimeout(syncBadge, 80), true);
  window.addEventListener('storage', e => {
    if (e.key === 'unified_cart') syncBadge();
  });

  let scrollTicking = false;
  let hero = null;
  function updateScrollMotion() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / max));
    scrollProgress.style.setProperty('--scroll-progress', progress.toFixed(4));
    scrollProgress.style.width = `${(progress * 100).toFixed(2)}%`;
    header.classList.toggle('is-scrolled', scrollY > 18);

    if (hero) {
      hero.style.setProperty('--hero-shift', `${Math.min(scrollY * .12, 46).toFixed(1)}px`);
    }
    scrollTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      requestAnimationFrame(updateScrollMotion);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollMotion();

  document.querySelectorAll('.btn-add').forEach(button => {
    button.textContent = 'أضيفي للسلة';
  });

  document.querySelectorAll('.btn-add, .btn-gold, .theme-toggle, .filter-btn').forEach(button => {
    button.addEventListener('pointerdown', event => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'motion-ripple';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.append(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }, { passive: true });
  });
  document.addEventListener('pointerdown', event => {
    const button = event.target.closest('.theme-toggle');
    if (!button || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = button.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'motion-ripple';
    ripple.style.left = `${event.clientX - rect.left}px`;
    ripple.style.top = `${event.clientY - rect.top}px`;
    button.append(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  }, { passive: true });
  document.querySelectorAll('.cat-icon-wrap').forEach((node, index) => {
    const svgs = [
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7"/><path d="M9 12h6M12 9v6"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M5 8h14v12H5zM8 8V5h8v3"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M7 3h10l2 6v9a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9z"/><path d="M8 3v6h8V3"/></svg>'
    ];
    node.innerHTML = svgs[index] || svgs[0];
  });
  const whyIcons = [
    '<svg viewBox="0 0 24 24"><path d="m12 3 8 5-3 10H7L4 8z"/><path d="m4 8 8 5 8-5M12 13v5"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    '<svg viewBox="0 0 24 24"><path d="M4 8v5h5"/><path d="M5.5 17A8 8 0 1 0 4 8"/></svg>',
    '<svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg>'
  ];
  document.querySelectorAll('.why-icon').forEach((node, index) => {
    node.innerHTML = whyIcons[index] || whyIcons[0];
  });

  hero = document.querySelector('.hero');
  const frame = document.querySelector('.hero-logo-circle');
  updateScrollMotion();
  if (hero && frame && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      frame.style.setProperty('--ry', `${x * 7}deg`);
      frame.style.setProperty('--rx', `${y * -7}deg`);
    }, { passive: true });
    hero.addEventListener('pointerleave', () => {
      frame.style.setProperty('--ry', '0deg');
      frame.style.setProperty('--rx', '0deg');
    });
  }

  const canTilt = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canTilt) {
    document.querySelectorAll('.prod-card, .cat-card, .why-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 5}deg) translateY(-3px)`;
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  document.querySelectorAll('.cat-card').forEach((card, index) => {
    card.style.setProperty('--card-depth-delay', `${index * 90}ms`);
    card.addEventListener('pointerdown', () => {
      card.style.transform = 'perspective(900px) translateZ(10px) rotateX(-2deg) scale(.985)';
    }, { passive: true });
    card.addEventListener('pointerup', () => {
      card.style.transform = '';
    }, { passive: true });
    card.addEventListener('pointercancel', () => {
      card.style.transform = '';
    }, { passive: true });
  });

  document.documentElement.classList.add('motion-ready');
  const motionTargets = document.querySelectorAll('.page-header, .filters, .prod-card, .cat-card, .why-card, .why-item');
  motionTargets.forEach(node => node.classList.add('motion-reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    motionTargets.forEach(node => observer.observe(node));
  } else {
    motionTargets.forEach(node => node.classList.add('is-visible'));
  }

  const ambient = document.createElement('div');
  ambient.className = 'ambient-orb ambient-orb--one';
  ambient.setAttribute('aria-hidden', 'true');
  const ambientTwo = ambient.cloneNode();
  ambientTwo.className = 'ambient-orb ambient-orb--two';
  document.body.append(ambient, ambientTwo);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }

  const installBanner = document.createElement('aside');
  installBanner.className = 'app-install-banner';
  installBanner.setAttribute('aria-label', 'تحميل تطبيق By AlZein');
  installBanner.innerHTML = `
    <img src="icon-192.png?v=2" alt="By AlZein"/>
    <div class="app-install-copy">
      <strong>حمّل تطبيق By AlZein</strong>
      <span>تسوّقي أسرع ووصول أسهل من هاتفك</span>
    </div>
    <button type="button" class="app-install-action">تحميل التطبيق</button>
    <button type="button" class="app-install-close" aria-label="إغلاق">×</button>`;
  document.body.append(installBanner);

  let installPrompt = null;
  const installAction = installBanner.querySelector('.app-install-action');
  const installClose = installBanner.querySelector('.app-install-close');
  const standalone = matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  function showInstallBanner() {
    if (standalone || sessionStorage.getItem('alzein_install_dismissed') === 'true') return;
    installBanner.classList.add('is-visible');
  }

  function hideInstallBanner() {
    installBanner.classList.remove('is-visible');
  }

  installClose.addEventListener('click', () => {
    sessionStorage.setItem('alzein_install_dismissed', 'true');
    hideInstallBanner();
  });

  installAction.addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null;
      hideInstallBanner();
      return;
    }

    alert('لتحميل التطبيق: افتحي قائمة المتصفح ثم اختاري "إضافة إلى الشاشة الرئيسية" أو "تثبيت التطبيق".');
  });

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    showInstallBanner();
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    hideInstallBanner();
  });

  setTimeout(showInstallBanner, 2500);
})();
