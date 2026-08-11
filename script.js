const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const backTop = document.getElementById("backTop");
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 500);

  const sections = [...document.querySelectorAll("main section[id]")];
  const current = sections.find(section => {
    const box = section.getBoundingClientRect();
    return box.top <= 150 && box.bottom > 150;
  });

  navLinks.forEach(link => {
    link.classList.toggle(
      "active",
      current ? link.getAttribute("href") === `#${current.id}` : link.getAttribute("href") === "#home"
    );
  });
});

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
