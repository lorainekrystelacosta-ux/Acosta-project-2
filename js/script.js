/* ============================================================
   KABANKALAN CATHOLIC COLLEGE INC. — Landing Page Script
   Vanilla JS: sticky nav, scrollspy, reveal animations,
   back-to-top, and demonstration contact form.
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Sticky navbar shadow ---------- */
  const navbar = document.getElementById("mainNav");
  const onScrollNav = () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- Scrollspy: highlight active nav link ---------- */
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link[href^='#']");
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((link) =>
            link.classList.toggle("active", link.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- Reveal-on-scroll animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Back to top button ---------- */
  const backToTop = document.getElementById("backToTop");
  const onScrollTop = () => {
    backToTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScrollTop, { passive: true });
  onScrollTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- Close mobile menu after clicking a link ---------- */
  const navCollapse = document.getElementById("navMenu");
  navCollapse.addEventListener("click", (e) => {
    if (e.target.closest("a.nav-link")) {
      const collapseInstance = bootstrap.Collapse.getInstance(navCollapse);
      if (collapseInstance && window.innerWidth < 992) {
        collapseInstance.hide();
      }
    }
  });

  /* ---------- Demonstration contact form ----------
     Not connected to a backend. Validates fields and shows a notice. */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("cf-name");
    const email = document.getElementById("cf-email");
    const message = document.getElementById("cf-message");

    [name, email, message].forEach((field) => field.classList.remove("is-invalid"));

    let valid = true;
    if (!name.value.trim()) {
      name.classList.add("is-invalid");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.classList.add("is-invalid");
      valid = false;
    }
    if (!message.value.trim()) {
      message.classList.add("is-invalid");
      valid = false;
    }

    if (!valid) {
      formStatus.textContent = "Please complete the highlighted fields.";
      return;
    }

    formStatus.textContent =
      "Demo only — your message was not sent. Call +63 34 471 2574 instead.";
  });
})();
