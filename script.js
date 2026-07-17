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
    ".hero__content, .hero__image-wrap, .section-heading, .scenario-item, .analysis__copy, .analysis__list, .analysis__action, .process-item, .office, .faq-item"
  )
  .forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
