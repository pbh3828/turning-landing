const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('#menu');
menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.remove('open')));

document.querySelectorAll('.accordions article').forEach(item => {
  item.querySelector('button').addEventListener('click', () => item.classList.toggle('open'));
});
