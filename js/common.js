'use strict';

const languages = [
  { code: 'ar', name: 'العربية', url: 'https://ar.duolingo.com/' },
  { code: 'bn', name: 'বাংলা', url: 'https://bn.duolingo.com/' },
  { code: 'cs', name: 'Čeština', url: 'https://cs.duolingo.com/' },
  { code: 'de', name: 'Deutsch', url: 'https://de.duolingo.com/' },
  { code: 'el', name: 'Ελληνικά', url: 'https://el.duolingo.com/' },
  { code: 'en', name: 'English', url: 'https://en.duolingo.com/' },
  { code: 'es', name: 'Español', url: 'https://es.duolingo.com/' },
  { code: 'fr', name: 'Français', url: 'https://fr.duolingo.com/' },
  { code: 'hi', name: 'हिंदी', url: 'https://hi.duolingo.com/' },
  { code: 'hu', name: 'Magyar', url: 'https://hu.duolingo.com/' },
  { code: 'id', name: 'Bahasa Indonesia', url: 'https://id.duolingo.com/' },
  { code: 'it', name: 'Italiano', url: 'https://it.duolingo.com/' },
  { code: 'ja', name: '日本語', url: 'https://ja.duolingo.com/' },
  { code: 'kn', name: 'ಕನ್ನಡ', url: 'https://kn.duolingo.com/' },
  { code: 'ko', name: '한국어', url: 'https://ko.duolingo.com/' },
  { code: 'mr', name: 'मराठी', url: 'https://mr.duolingo.com/' },
  { code: 'nl', name: 'Nederlands', url: 'https://nl-nl.duolingo.com/' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ', url: 'https://pa.duolingo.com/' },
  { code: 'pl', name: 'Polski', url: 'https://pl.duolingo.com/' },
  { code: 'pt', name: 'Português', url: 'https://pt.duolingo.com/' },
  { code: 'ro', name: 'Română', url: 'https://ro.duolingo.com/' },
  { code: 'ru', name: 'Русский', url: 'https://ru.duolingo.com/' },
  { code: 'sv', name: 'Svenska', url: 'https://sv.duolingo.com/' },
  { code: 'ta', name: 'தமிழ்', url: 'https://ta.duolingo.com/' },
  { code: 'te', name: 'తెలుగు', url: 'https://te.duolingo.com/' },
  { code: 'th', name: 'ภาษาไทย', url: 'https://th.duolingo.com/' },
  { code: 'tl', name: 'Tagalog', url: 'https://tl.duolingo.com/' },
  { code: 'tr', name: 'Türkçe', url: 'https://tr.duolingo.com/' },
  { code: 'uk', name: 'Українською', url: 'https://uk.duolingo.com/' },
  { code: 'ur', name: 'اُردُو', url: 'https://ur.duolingo.com/' },
  { code: 'vi', name: 'Tiếng Việt', url: 'https://vi.duolingo.com/' },
  { code: 'zh', name: '中文', url: 'https://www.duolingo.cn/' },
];

const current_language = document.documentElement.lang || 'ru';

function initLangSwitcher(switcher) {
  const toggle = switcher.querySelector('.lang-switcher__toggle');
  const menu = switcher.querySelector('.lang-switcher__menu');

  languages.forEach(({ code, name, url }) => {
    const item = document.createElement('li');
    const link = document.createElement('a');

    link.className = 'lang-switcher__link';
    link.href = url;
    link.lang = code;
    link.textContent = name;

    if (code === current_language) {
      link.classList.add('lang-switcher__link--current');
      link.setAttribute('aria-current', 'true');
    }

    item.append(link);
    menu.append(item);
  });

  const setOpen = (isOpen) => {
    menu.hidden = !isOpen;
    toggle.setAttribute('aria-expanded', String(isOpen));
    switcher.classList.toggle('lang-switcher--open', isOpen);
  };

  toggle.addEventListener('click', () => setOpen(menu.hidden));

  document.addEventListener('click', (event) => {
    if (!switcher.contains(event.target)) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.lang-switcher').forEach(initLangSwitcher);
});
