const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();
const language = document.documentElement.lang;
if (['en', 'ko', 'zh'].includes(language)) {
  try { localStorage.setItem('portfolio-language', language); } catch (error) {}
}
document.querySelectorAll('.languages a').forEach(link => {
  const updateLink = () => { link.hash = location.hash; };
  updateLink();
  window.addEventListener('hashchange', updateLink);
});
