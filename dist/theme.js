(() => {
  const key = 'ij-stitches-theme';
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch {
    // System preference is still available when storage is blocked.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.theme-toggle');
    const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;

    function updateToggle() {
      button.setAttribute('aria-pressed', String(isDark()));
    }

    button.addEventListener('click', () => {
      const theme = isDark() ? 'light' : 'dark';
      root.dataset.theme = theme;
      updateToggle();
      try {
        localStorage.setItem(key, theme);
      } catch {
        // The toggle still works for the current page.
      }
    });

    system.addEventListener('change', updateToggle);
    updateToggle();
    button.hidden = false;
  });
})();
