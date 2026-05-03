// ===== Wildroot Café — interactions =====

// Sticky nav background on scroll
const nav = document.getElementById('nav');
const onScroll = () => {
  if (window.scrollY > 80) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');

  // Parallax
  document.querySelectorAll('.parallax').forEach(el => {
    const speed = parseFloat(el.dataset.speed || '0.3');
    const rect = el.parentElement.getBoundingClientRect();
    const offset = (window.scrollY + rect.top) * 0;
    const y = (window.scrollY - (el.offsetTop)) * speed;
    el.style.transform = `translate3d(0, ${y}px, 0)`;
  });
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Hero coffee scroll rotation/scale
const coffee = document.querySelector('.hero-coffee');
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
  if (!coffee || !hero) return;
  const h = hero.offsetHeight;
  const p = Math.min(Math.max(window.scrollY / h, 0), 1);
  coffee.style.transform = `rotate(${p * 90}deg) scale(${1 + p * 0.15})`;
}, { passive: true });

// Hero text parallax fade
const heroText = document.querySelector('.hero-text');
window.addEventListener('scroll', () => {
  if (!heroText) return;
  const p = Math.min(window.scrollY / 600, 1);
  heroText.style.transform = `translateY(${p * 80}px)`;
  heroText.style.opacity = String(1 - p * 1.2);
}, { passive: true });

// Reveal on scroll (IntersectionObserver)
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-reveal]').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 0.12}s`;
  io.observe(el);
});

// Stagger drinks
document.querySelectorAll('.drink').forEach((d, i) => {
  d.style.transitionDelay = `${i * 0.15}s`;
});
// Stagger features
document.querySelectorAll('.feature').forEach((d, i) => {
  d.style.transitionDelay = `${i * 0.1}s`;
});
