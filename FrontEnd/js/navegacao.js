const menuButton = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', () => {
  const aberto = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(aberto));
  menuButton.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  menuButton.textContent = aberto ? '×' : '☰';
});

nav.addEventListener('click', (evento) => {
  if (!(evento.target instanceof Element) || !evento.target.closest('a')) return;

  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  menuButton.textContent = '☰';
});
