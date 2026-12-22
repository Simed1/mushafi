/* Language and theme for the privacy, data deletion and terms pages. #ar and #ar-… open Arabic, other anchors open English. */
(() => {
  const root = document.documentElement;
  const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const titles = { en: document.body.dataset.titleEn, ar: document.body.dataset.titleAr };

  function setLanguage(language) {
    root.lang = language;
    root.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.title = titles[language];
  }
  setLanguage(root.lang);

  addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (!id) return;
    setLanguage(/^ar(-|$)/.test(id) ? 'ar' : 'en');
    if (id === 'ar' || id === 'en') { save('mushafiLang', id); scrollTo(0, 0); }
    else document.getElementById(id)?.scrollIntoView();
  });

  const swatches = [...document.querySelectorAll('.swatch')];
  const paint = () => swatches.forEach(b => b.setAttribute('aria-pressed', b.dataset.color === (root.dataset.theme || 'parchment')));
  swatches.forEach(b => b.onclick = () => { root.dataset.theme = b.dataset.color; save('mushafiTheme', b.dataset.color); paint(); });
  document.querySelector('.palette').classList.add('on');
  paint();

  // The contents list starts closed on a phone, and follows the reader on a wide screen.
  const lists = document.querySelectorAll('.toc');
  if (innerWidth <= 900) lists.forEach(list => list.removeAttribute('open'));
  const links = new Map([...document.querySelectorAll('.toc a')].map(a => [a.hash.slice(1), a]));
  if (links.size && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.removeAttribute('aria-current'));
      links.get(entry.target.id)?.setAttribute('aria-current', 'true');
    }), { rootMargin: '-15% 0px -75%' });
    links.forEach((_, id) => { const section = document.getElementById(id); if (section) observer.observe(section); });
  }
})();
