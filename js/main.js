/**
 * Amit Dilip Dhorje — SPPU F.Y. B.Ed. Digital E-Portfolio
 * Controls: sticky nav scroll elevation, mobile drawer, scroll-spy,
 * gallery category filters, full-size photo lightbox, copy-to-clipboard, and print PDF.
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

  // Sticky navbar elevation
  function handleScroll() {
    if (!nav) return;
    nav.classList.toggle("is-scrolled", window.scrollY > 16);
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

  // Print / Save PDF
  if (printBtn) {
    printBtn.addEventListener("click", function () {
      window.print();
    });
  }

  // Copy contact details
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
              link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 }
    );
    sections.forEach(function (sec) {
      spyObserver.observe(sec);
    });
  }

  // Scroll reveal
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
      { rootMargin: "0px 0px -30px 0px", threshold: 0.04 }
    );
    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Photo Gallery Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
      });
      galleryItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });

  // Lightbox Modal for Photo Gallery
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxClose = document.getElementById("lightbox-close");
  const galleryTriggers = document.querySelectorAll(".gallery-thumb");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      if (!lightbox || !lightboxImg) return;
      const img = trigger.querySelector("img");
      const title = trigger.getAttribute("data-title") || "";
      const desc = trigger.getAttribute("data-desc") || "";
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
      }
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxDesc) lightboxDesc.textContent = desc;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });
})();
