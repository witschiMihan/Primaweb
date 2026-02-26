const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    }
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -20px 0px"
  }
);

for (const section of document.querySelectorAll(".reveal")) {
  observer.observe(section);
}
