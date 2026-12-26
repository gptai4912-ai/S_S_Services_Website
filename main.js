
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('sss-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    const updateIcon = () => themeBtn.textContent = root.getAttribute('data-theme') === 'dark' ? '☾' : '☼';
    updateIcon();
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('sss-theme', next);
      updateIcon();
    });
  }
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  if (menuBtn && nav) menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuBtn.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });
  if (nav) nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  const back = document.getElementById('backTop');
  window.addEventListener('scroll', () => { if (back) back.classList.toggle('show', window.scrollY > 450); });
  if (back) back.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.fill').forEach(fill => fill.style.width = fill.dataset.width || '0');
      observer.unobserve(entry.target);
    }
  }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  document.querySelectorAll('.skill').forEach(el => observer.observe(el));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.fill').forEach(el => el.style.width = el.dataset.width || '0');
  }
});
