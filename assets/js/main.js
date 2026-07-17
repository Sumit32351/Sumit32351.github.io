/* Theme toggle + mobile nav.
   NOTE: the *initial* theme is set by a tiny inline script in each page's
   <head> (see any HTML file) so there is no flash of the wrong theme before
   this file loads. This file only handles user interaction after load. */

(function () {
  "use strict";

  var root = document.documentElement;

  /* ---- Theme toggle ---- */
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var toggle = e.target.closest(".theme-toggle");
    if (toggle) {
      var current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    }
  });

  /* ---- Mobile nav ---- */
  var navToggle = document.querySelector(".nav-toggle");
  var navLinks = document.querySelector(".nav-links");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    // close menu after tapping a link
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Footer year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Scroll & hover motion (skipped entirely under reduced motion) ---- */
  var motionOK = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Scroll progress bar + header shadow, one rAF-throttled scroll handler */
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  var header = document.querySelector(".site-header, .book-topbar");
  var ticking = false;

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    // drives the hero aurora parallax (see .hero::after in style.css)
    if (motionOK) doc.style.setProperty("--scrolly", String(window.scrollY));
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* Reveal-on-scroll: tag targets, then animate them in as they enter view.
     Siblings get a small incremental delay so grids/chips cascade. */
  if (motionOK && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll([
      ".hero .status", ".hero .eyebrow", ".hero h1", ".hero .hero-role",
      ".hero .lead", ".hero-actions", ".hero .social-inline", ".profile-card",
      ".section-head", ".topic-head", ".card", ".featured", ".cta-band",
      ".chips .chip", ".resume-header", ".timeline-item"
    ].join(", "));

    var lastParent = null, idx = 0;
    targets.forEach(function (el) {
      // don't hide content the user has already scrolled past (e.g. on reload)
      if (el.getBoundingClientRect().bottom < 0) return;
      if (el.parentElement !== lastParent) { lastParent = el.parentElement; idx = 0; }
      el.style.setProperty("--reveal-delay", Math.min(idx++, 8) * 70 + "ms");
      el.classList.add("reveal");
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        io.unobserve(el);
        el.classList.add("in-view");
        el.addEventListener("animationend", function () {
          el.classList.remove("reveal", "in-view");
          el.style.removeProperty("--reveal-delay");
        }, { once: true });
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* ---- Pointer-move effects (hover-capable devices only) ---- */
  if (motionOK && window.matchMedia("(hover: hover)").matches) {

    document.addEventListener("pointermove", function (e) {
      /* aurora parallax: pointer position as -0.5..0.5 of the viewport */
      root.style.setProperty("--mxp", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--myp", (e.clientY / window.innerHeight - 0.5).toFixed(3));

      /* Card spotlight: .card::after glows under the cursor */
      var card = e.target.closest && e.target.closest(".card");
      if (card) {
        var cr = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - cr.left) + "px");
        card.style.setProperty("--my", (e.clientY - cr.top) + "px");
      }

      /* 3D tilt toward the cursor for cards and feature panels */
      var tilt = e.target.closest && e.target.closest(".card, .profile-card, .featured");
      if (tilt) {
        var tr = tilt.getBoundingClientRect();
        var nx = (e.clientX - tr.left) / tr.width - 0.5;   // -0.5 .. 0.5
        var ny = (e.clientY - tr.top) / tr.height - 0.5;
        tilt.style.setProperty("--rx", (ny * -7).toFixed(2) + "deg");
        tilt.style.setProperty("--ry", (nx * 9).toFixed(2) + "deg");
      }
    });

    document.addEventListener("pointerout", function (e) {
      var tilt = e.target.closest && e.target.closest(".card, .profile-card, .featured");
      if (tilt && !tilt.contains(e.relatedTarget)) {
        tilt.style.setProperty("--rx", "0deg");
        tilt.style.setProperty("--ry", "0deg");
      }
    });
  }
})();
