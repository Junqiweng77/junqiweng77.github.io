document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation
  const navToggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", !isExpanded);
      nav.classList.toggle("is-open");
    });
  }

  // 2. Theme Toggler
  const themeToggle = document.getElementById("theme-toggle");
  const htmlFn = document.documentElement;
  
  // Check local storage or system preference
  const savedTheme = localStorage.getItem("theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  
  if (savedTheme === "dark" || (!savedTheme && systemDark)) {
    htmlFn.setAttribute("data-theme", "dark");
    updateThemeIcon(true);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlFn.getAttribute("data-theme");
      const isDark = currentTheme === "dark";
      
      if (isDark) {
        htmlFn.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
        updateThemeIcon(false);
      } else {
        htmlFn.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
        updateThemeIcon(true);
      }
    });
  }

  function updateThemeIcon(isDark) {
    if (!themeToggle) return;
    // Simple icon switch (Sun/Moon symbols)
    themeToggle.innerHTML = isDark 
      ? `<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>` 
      : `<svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
    themeToggle.setAttribute("aria-label", isDark ? "切换到亮色模式" : "切换到深色模式");
  }

  // 3. Scroll Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // Only animate once
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // 4. Active Link Highlighting
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(link => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("is-active");
    }
  });

  // 5. Back to Top Button
  // (Optional: Create element dynamically if not in HTML)
});
