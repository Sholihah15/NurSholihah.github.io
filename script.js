const body = document.body;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");

// Current year
year.textContent = new Date().getFullYear();

// Theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  body.setAttribute("data-theme", "light");
}

themeBtn.addEventListener("click", () => {
  const isLight = body.getAttribute("data-theme") === "light";

  if (isLight) {
    body.removeAttribute("data-theme");
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    body.setAttribute("data-theme", "light");
    localStorage.setItem("portfolio-theme", "light");
  }
});

// Mobile navigation
menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  menuBtn.textContent = navLinks.classList.contains("open") ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.textContent = "☰";
  });
});

// Reveal animation
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => observer.observe(element));

// Prevent placeholder LinkedIn link from jumping to the top.
// Replace "#" with your real LinkedIn URL in index.html.
document.getElementById("linkedinLink").addEventListener("click", (event) => {
  const href = event.currentTarget.getAttribute("href");

  if (href === "#") {
    event.preventDefault();
    alert("Replace the LinkedIn # link in index.html with your LinkedIn profile URL.");
  }
});
