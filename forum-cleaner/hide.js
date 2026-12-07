(() => {
  'use strict';
  const hide = () => {
    document.querySelectorAll('.course-stats-view .js-extensions').forEach(counter => {
      const row = counter.parentElement;
      if (row && /Assignment extensions used/i.test(row.textContent || '')) {
        row.style.setProperty('display', 'none', 'important');
      }
    });
  };
  const start = () => {
    hide();
    const observer = new MutationObserver(hide);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();
