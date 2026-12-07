// Год в футере
document.getElementById('year').textContent = new Date().getFullYear();

// Хедер при скролле
const header = document.getElementById('header');
const onScroll = () => {
  header.classList.toggle('header--scrolled', window.scrollY > 60);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  burger.classList.toggle('active', open);
  header.classList.toggle('header--menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// Закрыть меню по клику на ссылку
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    burger.classList.remove('active');
    header.classList.remove('header--menu-open');
    document.body.style.overflow = '';
  });
});

// Плавное появление секций
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.section__head, .gallery__item, .service, .about__img, .about__text, .contact--simple').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(el);
});