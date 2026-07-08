const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

reveals.forEach((element) => observer.observe(element));

const header = document.querySelector(".site-header");

window.addEventListener(
  "scroll",
  () => {
    const opacity = Math.min(window.scrollY / 260, 1);
    header.style.boxShadow = `0 10px 36px rgba(0, 0, 0, ${0.08 + opacity * 0.06})`;
  },
  { passive: true }
);
