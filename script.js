let scrollTimer;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  navbar.classList.remove('nav-fade');

  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    navbar.classList.add('nav-fade');
  }, 300);
});
navbar.classList.add('nav-fade');

