(() => {
  const root = document.documentElement;
  const buttons = document.querySelectorAll('[data-switch-lang]');

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    localStorage.setItem('thh_lang', lang);
  }

  const saved = localStorage.getItem('thh_lang');
  if (saved === 'zh' || saved === 'en') setLang(saved);
  else setLang('zh');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.switchLang));
  });
})();
