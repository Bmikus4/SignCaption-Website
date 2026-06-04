/* =========================================================================
   SignCaption - interactions (vanilla, no dependencies)
   Everything degrades gracefully under prefers-reduced-motion.
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (persisted) ---------- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem("sc-theme"); } catch (e) {}
  if (stored) root.setAttribute("data-theme", stored);

  var themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("sc-theme", next); } catch (e) {}
    });
  }

  /* ---------- Nav: blur + border on scroll ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    if (window.scrollY > 12) nav.classList.add("scrolled");
    else nav.classList.remove("scrolled");
  }
  // passive listener, only toggles a class (no per-frame layout work)
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById("burger");
  var sheet = document.getElementById("mobileSheet");
  if (burger && sheet) {
    burger.addEventListener("click", function () {
      var open = sheet.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    sheet.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        sheet.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Scroll reveal (IntersectionObserver) ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Magnetic primary buttons ---------- */
  if (!reduceMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".btn-primary").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + x * 0.18 + "px," + y * 0.28 + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ---------- Click-to-play videos (testimonials + pioneers) ---------- */
  document.querySelectorAll("[data-video]").forEach(function (overlay) {
    var vid = document.getElementById(overlay.getAttribute("data-video"));
    if (!vid) return;
    function play() {
      vid.muted = false;
      var p = vid.play();
      if (p && p.catch) p.catch(function () { vid.muted = true; vid.play(); });
      overlay.style.opacity = "0";
      overlay.style.pointerEvents = "none";
    }
    overlay.addEventListener("click", play);
    vid.addEventListener("pause", function () {
      overlay.style.opacity = "";
      overlay.style.pointerEvents = "";
    });
    vid.addEventListener("ended", function () {
      overlay.style.opacity = "";
      overlay.style.pointerEvents = "";
    });
  });

  /* ---------- FAQ accordion (single-open, animated height) ---------- */
  var items = document.querySelectorAll(".faq-item");
  items.forEach(function (item) {
    var btn = item.querySelector(".faq-q");
    var panel = item.querySelector(".faq-a");
    btn.addEventListener("click", function () {
      var isOpen = item.getAttribute("aria-expanded") === "true";
      // close all
      items.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        var p = other.querySelector(".faq-a");
        p.style.height = "0px";
      });
      if (!isOpen) {
        item.setAttribute("aria-expanded", "true");
        panel.style.height = panel.scrollHeight + "px";
      }
    });
  });
  // keep open panel sized correctly on resize
  window.addEventListener("resize", function () {
    document.querySelectorAll('.faq-item[aria-expanded="true"] .faq-a').forEach(function (p) {
      p.style.height = p.scrollHeight + "px";
    });
  }, { passive: true });
})();
