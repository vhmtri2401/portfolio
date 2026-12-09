(() => {
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const mobileNavigation = document.querySelector('[data-mobile-nav]');
  const compactLayout = window.matchMedia('(max-width: 900px)');

  // The site has one dark theme; keep the attribute set for any cached markup.
  document.documentElement.dataset.theme = 'dark';

  function closeMenu({restoreFocus = false} = {}) {
    if (!mobileNavigation || !menuToggle) return;
    mobileNavigation.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    menuToggle.querySelector('[data-menu-open]')?.removeAttribute('hidden');
    menuToggle.querySelector('[data-menu-close]')?.setAttribute('hidden', '');
    if (restoreFocus) menuToggle.focus();
  }

  function toggleMenu() {
    if (!mobileNavigation || !menuToggle) return;
    const opening = mobileNavigation.hidden;
    mobileNavigation.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
    menuToggle.querySelector('[data-menu-open]')?.toggleAttribute('hidden', opening);
    menuToggle.querySelector('[data-menu-close]')?.toggleAttribute('hidden', !opening);
    if (opening) mobileNavigation.querySelector('a')?.focus();
  }

  menuToggle?.addEventListener('click', toggleMenu);
  mobileNavigation?.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNavigation && !mobileNavigation.hidden) closeMenu({restoreFocus: true});
  });
  compactLayout.addEventListener('change', () => closeMenu());
})();
