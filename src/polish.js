(() => {
  const formPanel = document.querySelector('.donate-panel');
  if (formPanel) formPanel.id = 'contribute-form';
  const nav = document.querySelector('.nav');
  const scrollToDonate = event => {
    if (!formPanel) return;
    event.preventDefault();
    document.getElementById('links')?.classList.remove('open');
    const offset = (nav?.getBoundingClientRect().height || 72) + 16;
    const target = window.scrollY + formPanel.getBoundingClientRect().top - offset;
    window.scrollTo({ top: Math.max(0, target), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    history.replaceState(null, '', '#contribute-form');
  };
  document.querySelectorAll('a[href="#donate"],a[href="#contribute-form"]').forEach(link => link.addEventListener('click', scrollToDonate));
  if (location.hash === '#donate' || location.hash === '#contribute-form') {
    window.addEventListener('load', () => setTimeout(() => {
      const offset = (nav?.getBoundingClientRect().height || 72) + 16;
      window.scrollTo({ top: window.scrollY + formPanel.getBoundingClientRect().top - offset, behavior: 'auto' });
    }, 100));
  }
})();
