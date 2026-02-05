// SOMBRA NA NAVBAR AO ROLAR
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');

  if (window.scrollY > 30) {
    nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = 'none';
  }
});


// FADE IN DA PÁGINA
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});


// SCROLL SUAVE (SEM ERRO)
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      e.preventDefault();
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
