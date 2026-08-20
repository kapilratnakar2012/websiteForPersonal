const revealItems = document.querySelectorAll('.hero-copy, .hero-visual, .system-card, .step, .contact-inner');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((item, index) => {
  item.style.setProperty('--reveal-delay', `${Math.min(index * 70, 350)}ms`);
  observer.observe(item);
});
