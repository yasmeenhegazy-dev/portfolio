// 1. Navigation & Scroll Management

// Override default scroll restoration
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Unified scroll handling for history navigation
function handleHistoryScroll() {
  const targetId = window.location.hash.substring(1);
  const targetEl = document.getElementById(targetId === '' || targetId === 'top' ? 'top' : targetId);
  const offset = (!targetId || targetId === 'top') ? 0 : (targetEl ? targetEl.offsetTop : 0);

  window.scrollTo({
    top: offset,
    behavior: 'smooth'
  });
}

// Internal links history management
document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (link && link.hash && link.pathname === window.location.pathname) {
    e.preventDefault();
    const targetId = link.hash.substring(1);
    const targetEl = document.getElementById(targetId === 'top' ? 'top' : targetId);

    if (targetEl || targetId === 'top') {
      // Logic for "One-click to Home":
      // If we are at Home, push a new state.
      // If we are already on a section, replace the current section state.
      // This keeps the history stack as [PreviousPage, Home, CurrentSection]
      if (!window.location.hash || window.location.hash === '#top') {
        history.pushState(null, null, link.hash);
      } else {
        history.replaceState(null, null, link.hash);
      }

      const offset = targetId === 'top' ? 0 : targetEl.offsetTop;
      window.scrollTo({
        top: offset,
        behavior: 'smooth'
      });

      // Close mobile nav if open
      const nav = document.getElementById("nav");
      if (nav && nav.classList.contains("open")) {
        nav.classList.remove("open");
      }
    }
  }
});

// 2. Scroll Reveal Animations

function initReveal() {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  const reveals = document.querySelectorAll('.reveal, .reveal-item');
  reveals.forEach(el => revealObserver.observe(el));
}

// 3. UI Components (Nav, Theme, Year)

document.addEventListener('DOMContentLoaded', () => {
  initReveal();

  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("nav-toggle");

  if (nav && navToggle) {
    navToggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
      });
    });
  }

  // Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("theme");

  if (storedTheme === "light" || storedTheme === "dark") {
    root.setAttribute("data-theme", storedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  // Year in footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

window.addEventListener('popstate', handleHistoryScroll);
window.addEventListener('load', () => {
  if (!window.location.hash || window.location.hash === '#top') {
    window.scrollTo(0, 0);
  } else {
    handleHistoryScroll();
  }
});