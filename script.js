(function () {
  'use strict';

  // Navbar blur on scroll
  const navbar = document.getElementById('navbar');

  function onScroll() {
    navbar.classList.toggle('navbar--scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile burger menu
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');

  burger.addEventListener('click', function () {
    const isOpen = navMenu.classList.toggle('navbar__nav--open');
    burger.classList.toggle('navbar__burger--active', isOpen);
    burger.setAttribute('aria-expanded', isOpen);
  });

  navMenu.querySelectorAll('.navbar__link').forEach(function (link) {
    link.addEventListener('click', function () {
      navMenu.classList.remove('navbar__nav--open');
      burger.classList.remove('navbar__burger--active');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // IntersectionObserver — scroll reveal
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('reveal--visible');
    });
  }
})();
