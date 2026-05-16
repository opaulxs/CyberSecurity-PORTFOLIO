// Language switching and smooth scroll functionality
(function () {
  let currentLang = 'en';
  const languages = ['en', 'pt', 'es'];
  const langNames = { en: 'EN', pt: 'PT', es: 'ES' };

  function smoothScroll(event) {
    const target = event.target.closest('a[href^="#"]');
    if (!target) return;
    const id = target.getAttribute('href');
    if (id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        event.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function switchLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    
    // Update language button text
    const langBtn = document.getElementById('langBtn');
    const langText = langBtn.querySelector('.lang-text');
    langText.textContent = langNames[lang];
    
    // Update all elements with data attributes
    const elements = document.querySelectorAll('[data-en], [data-pt], [data-es]');
    elements.forEach(el => {
      const text = el.getAttribute(`data-${lang}`);
      if (text) {
        el.textContent = text;
      }
    });
    
    // Store language preference
    localStorage.setItem('portfolio-lang', lang);
  }

  function toggleLanguage() {
    const currentIndex = languages.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % languages.length;
    switchLanguage(languages[nextIndex]);
  }

  // Initialize language from localStorage or default to English
  function initLanguage() {
    const savedLang = localStorage.getItem('portfolio-lang');
    if (savedLang && languages.includes(savedLang)) {
      switchLanguage(savedLang);
    } else {
      switchLanguage('en');
    }
  }

  // Make toggleLanguage globally available
  window.toggleLanguage = toggleLanguage;

  // Initialize on page load
  document.addEventListener('DOMContentLoaded', initLanguage);
  document.addEventListener('click', smoothScroll, false);
})();


