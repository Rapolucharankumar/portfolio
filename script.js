const root = document.documentElement;
const body = document.body;

function applyTheme(theme) {
  body.classList.remove("theme-light", "theme-dark");
  if (theme === "dark") {
    body.classList.add("theme-dark");
  } else if (theme === "light") {
    body.classList.add("theme-light");
  }
}

function initTheme() {
  const stored = localStorage.getItem("charan-theme");
  if (stored === "light" || stored === "dark") {
    applyTheme(stored);
    return;
  }
  const prefersDark = window.matchMedia?.(
    "(prefers-color-scheme: dark)"
  ).matches;
  applyTheme(prefersDark ? "dark" : "light");
}

function toggleTheme() {
  const isDark = body.classList.contains("theme-dark");
  const next = isDark ? "light" : "dark";
  applyTheme(next);
  localStorage.setItem("charan-theme", next);
}

function initModeToggle() {
  const btn = document.getElementById("modeToggle");
  if (!btn) return;
  btn.addEventListener("click", toggleTheme);
}

function initYear() {
  const el = document.getElementById("year");
  if (el) {
    el.textContent = new Date().getFullYear().toString();
  }
}

function initNav() {
  const toggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");
  if (!toggle || !navList) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("is-open");
    navList.classList.toggle("is-open");
  });

  navList.addEventListener("click", (e) => {
    if (e.target instanceof HTMLAnchorElement) {
      toggle.classList.remove("is-open");
      navList.classList.remove("is-open");
    }
  });
}

function initReveal() {
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  items.forEach((el) => observer.observe(el));
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill in all required fields.";
      statusEl.className = "form-status form-status--error";
      return;
    }

    statusEl.textContent =
      "Thank you for reaching out! This form is a front-end demo and will not actually send an email.";
    statusEl.className = "form-status form-status--success";
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initModeToggle();
  initYear();
  initNav();
  initReveal();
  initContactForm();
});

