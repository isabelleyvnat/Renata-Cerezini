const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document
  .querySelectorAll(".section-heading, .situation-card, .step-card, .analysis__card, .office__content, .office__brand-panel, .faq-item, .final-cta__box, .trust-item")
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
