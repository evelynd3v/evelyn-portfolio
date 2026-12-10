// =========================================================
// Ano no rodapé
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

const themeToggle = document.getElementById('themeToggle');
const page = document.documentElement;
themeToggle.setAttribute('aria-pressed', String(page.dataset.theme === 'light'));
themeToggle.hidden = false;

themeToggle.addEventListener('click', () => {
  const theme = page.dataset.theme === 'light' ? 'dark' : 'light';
  page.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'light'));

  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {
    // A troca continua funcionando enquanto a página estiver aberta.
  }
});

// =========================================================
// Navbar: sombra ao rolar + menu mobile
// =========================================================
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 12);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// =========================================================
// Scroll reveal
// =========================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');

if (reduceMotion) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => observer.observe(el));
}
