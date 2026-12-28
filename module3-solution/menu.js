const toggle = document.querySelector('.navbar-toggle');
const menu = document.getElementById('categories');

function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  menu.inert = !open;
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setOpen(false);
    toggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', () => setOpen(false));
