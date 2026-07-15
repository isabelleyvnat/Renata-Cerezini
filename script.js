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
  .querySelectorAll(
    ".hero__copy, .hero__media, .benefit-card, .section-heading, .info-card, .analysis__copy, .analysis__panel, .step-card, .office, .faq-item"
  )
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
