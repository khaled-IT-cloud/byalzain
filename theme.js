(() => {
  const storageKey = 'alzein_theme';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  function savedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch (_) {
      return null;
    }
  }

  function applyTheme(theme, persist = true) {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;
    root.style.colorScheme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = next === 'dark' ? '#120b08' : '#f6f0e5';
    if (persist) {
      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {}
    }
    updateToggle();
  }

  function currentTheme() {
    return root.dataset.theme || (media.matches ? 'dark' : 'light');
  }

  function updateToggle() {
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      const dark = currentTheme() === 'dark';
      button.setAttribute('aria-label', dark ? 'تفعيل الوضع العادي' : 'تفعيل الوضع الليلي');
      button.setAttribute('title', dark ? 'الوضع العادي' : 'الوضع الليلي');
      button.dataset.activeTheme = dark ? 'dark' : 'light';
      button.innerHTML = dark
        ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>'
        : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 14.2A8.5 8.5 0 0 1 9.8 3 8.5 8.5 0 1 0 21 14.2Z"/></svg>';
    });
  }

  function createToggle() {
    const actionArea = document.querySelector('.app-header-actions, .header-actions');
    if (!actionArea || actionArea.querySelector('[data-theme-toggle]')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme-toggle';
    button.dataset.themeToggle = '';
    button.addEventListener('click', () => {
      root.classList.add('theme-switching');
      applyTheme(currentTheme() === 'dark' ? 'light' : 'dark');
      window.setTimeout(() => root.classList.remove('theme-switching'), 380);
    });
    actionArea.prepend(button);
    updateToggle();
  }

  function attach3d() {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    document.querySelectorAll('.stat-card, .search-order-box, .telegram-section, .orders-section').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${y * -2.5}deg) rotateY(${x * 2.5}deg) translateY(-2px)`;
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  applyTheme(savedTheme() || (media.matches ? 'dark' : 'light'), false);
  document.addEventListener('DOMContentLoaded', () => {
    createToggle();
    attach3d();
  });

  media.addEventListener?.('change', event => {
    if (!savedTheme()) applyTheme(event.matches ? 'dark' : 'light', false);
  });

  window.AlZeinTheme = { applyTheme, currentTheme };
})();
