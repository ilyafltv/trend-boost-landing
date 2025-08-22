// Scroll Up for footer button
const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

// Scripts for animations(onScroll)
document.addEventListener('DOMContentLoaded', function () {
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9
    );
  }

  function checkScroll() {
    animatedElements.forEach(function (el) {
      if (isElementInViewport(el)) {
        el.style.animation = 'fadeUp 0.8s ease forwards';
      }
    });
  }

  checkScroll();

  window.addEventListener('scroll', checkScroll);
});