/* =========================================================================
   Farhad Vaseghi — portfolio behaviour
   Footer year · typewriter · theme toggle · mobile menu · project filters ·
   scroll-spy nav · scroll reveal
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Typewriter ---------- */
  const typewriter = document.getElementById("typewriter");
  const roles = [
    "Software Engineer (Python & C++)",
    "Test Automation & CI/CD Engineer",
    "Embedded & FPGA Developer",
    "Machine Learning & Computer Vision Engineer",
    "Robotics & Autonomous Systems Engineer",
    "Simulation Engineer (CST, COMSOL, ANSYS)",
  ];

  if (typewriter) {
    if (prefersReducedMotion) {
      // No animation: show the broadest label and stop.
      typewriter.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let charIndex = 0;
      let isDeleting = false;

      const type = () => {
        const currentRole = roles[roleIndex];
        charIndex += isDeleting ? -1 : 1;
        typewriter.textContent = currentRole.substring(0, charIndex);

        let typeSpeed = isDeleting ? 30 : 70;

        if (!isDeleting && charIndex === currentRole.length) {
          typeSpeed = 2200;
          isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
      };
      type();
    }
  }

  /* ---------- Theme toggle ----------
     No stored choice means "follow the system", which the stylesheet already
     handles via prefers-color-scheme. Only an explicit click pins a theme. */
  const themeToggleBtn = document.getElementById("theme-toggle");
  const htmlElement = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  const readStoredTheme = () => {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null; // private mode / blocked storage
    }
  };

  const effectiveTheme = () =>
    htmlElement.getAttribute("data-theme") || (systemDark.matches ? "dark" : "light");

  const updateThemeIcon = () => {
    if (!themeToggleBtn) return;
    const icon = themeToggleBtn.querySelector("i");
    if (!icon) return;
    const dark = effectiveTheme() === "dark";
    icon.className = dark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    themeToggleBtn.setAttribute(
      "aria-label",
      dark ? "Switch to light theme" : "Switch to dark theme"
    );
  };

  const stored = readStoredTheme();
  if (stored === "dark" || stored === "light") {
    htmlElement.setAttribute("data-theme", stored);
  }
  updateThemeIcon();

  // Keep the icon honest if the OS theme flips while no choice is pinned.
  systemDark.addEventListener("change", () => {
    if (!htmlElement.hasAttribute("data-theme")) updateThemeIcon();
  });

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const newTheme = effectiveTheme() === "dark" ? "light" : "dark";
      htmlElement.setAttribute("data-theme", newTheme);
      try {
        localStorage.setItem("theme", newTheme);
      } catch (e) {
        /* storage blocked — the theme still applies for this visit */
      }
      updateThemeIcon();
    });
  }

  /* ---------- Mobile menu ---------- */
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("active");
      mobileMenuBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Project filters ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const noResults = document.getElementById("no-results");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      const filterValue = btn.getAttribute("data-filter");
      let shown = 0;

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const match = filterValue === "all" || categories.includes(filterValue);
        card.hidden = !match;
        if (match) shown += 1;
      });

      if (noResults) noResults.hidden = shown !== 0;
    });
  });

  /* ---------- Scroll-spy: highlight the section you are reading ---------- */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = navLinks ? navLinks.querySelectorAll("a") : [];

  if (sections.length && navAnchors.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navAnchors.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    ".timeline-item, .project-card, .skill-category, .about-text, .contact-card"
  );

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    revealTargets.forEach((el) => el.classList.add("reveal"));
    const revealer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => revealer.observe(el));
  }
});
