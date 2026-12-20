/**
 * Amit Dilip Dhorje — Educator Portfolio
 * Interactive enhancements: sticky nav scroll state, mobile drawer,
 * active section scroll-spy, scroll reveal, copy-to-clipboard, and print trigger.
 */
(function () {
  "use strict";

  const nav = document.getElementById("site-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinksList = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const printBtn = document.getElementById("btn-print");
  const copyButtons = document.querySelectorAll("[data-copy]");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2400);
  }

  // Sticky navbar elevation on scroll
  function handleScroll() {
    if (!nav) return;
    if (window.scrollY > 16) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  if (navToggle && navLinksList) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinksList.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        navLinksList.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Print / Save as PDF
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Copy contact details to clipboard
  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const text = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-label") || "Value";
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            showToast(label + " copied to clipboard");
          })
          .catch(function () {
            showToast("Unable to copy automatically");
          });
      } else {
        showToast("Clipboard unavailable in this browser");
      }
    });
  });

  // Active section scroll-spy
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach(function (link) {
              const isMatch = link.getAttribute("href") === "#" + id;
              link.classList.toggle("active", isMatch);
            });
          }
        });
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach(function (section) {
      spyObserver.observe(section);
    });
  }

  // Subtle section scroll reveal
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.05,
      }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
