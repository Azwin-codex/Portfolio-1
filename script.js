// Theme toggle
const themeToggle = document.getElementById("themeToggle");
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");
const yearSpan = document.getElementById("year");

// Apply stored theme
const storedTheme = localStorage.getItem("theme");
if (storedTheme === "light") {
    document.body.classList.add("light");
}

// Toggle theme
if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const mode = document.body.classList.contains("light") ? "light" : "dark";
        localStorage.setItem("theme", mode);
    });
}

// Mobile nav toggle
if (navToggle) {
    navToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });
}

// Close nav on link click (mobile)
if (nav) {
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

// Dynamic year
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Scroll reveal animation
const revealElements = document.querySelectorAll(
    ".section, .card, .skill-group, .hero-card"
);

const observer = new IntersectionObserver(
    (entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("reveal-visible");
                obs.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15,
    }
);

revealElements.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
});
