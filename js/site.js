/* Site interaction layer.
   Everything here is progressive enhancement: the page is complete
   and readable with this file absent. Each feature bails out under
   prefers-reduced-motion, and the hiding CSS (html.js-reveal) is only
   armed once we know we can un-hide again.

   init() is re-run on every page swap under Material's instant
   navigation, so listeners are attached to elements that are
   replaced wholesale, never to document. */

(function () {
  "use strict";

  var reduced = function () {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  };

  /* ---- Scroll reveal ------------------------------------------------ */

  function initReveal() {
    var root = document.documentElement;
    var targets = document.querySelectorAll(".reveal");

    if (!targets.length) return;

    if (reduced() || !("IntersectionObserver" in window)) {
      root.classList.remove("js-reveal");
      return;
    }

    root.classList.add("js-reveal");

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    targets.forEach(function (el, i) {
      // Stagger siblings slightly so grids cascade instead of popping
      el.style.transitionDelay = Math.min(i % 5, 4) * 40 + "ms";
      observer.observe(el);
    });
  }

  /* ---- Pointer-tracked card highlight -------------------------------- */

  function initSpotlight() {
    var root = document.documentElement;
    var coarse = window.matchMedia("(pointer: coarse)").matches;

    if (coarse || reduced()) {
      root.classList.remove("js-spotlight");
      return;
    }

    var selector = ".focus-card, .skill-card, .contact-card, .cs-teaser";
    var grids = document.querySelectorAll(
      ".focus-grid, .skills-grid, .contact-grid, .cs-teaser-grid"
    );

    if (!grids.length) return;

    root.classList.add("js-spotlight");

    // One listener per grid rather than one per card
    grids.forEach(function (grid) {
      grid.addEventListener("pointermove", function (event) {
        var card = event.target.closest(selector);
        if (!card || !grid.contains(card)) return;

        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - rect.left + "px");
        card.style.setProperty("--my", event.clientY - rect.top + "px");
      });
    });
  }

  /* ---- Scroll progress rail ------------------------------------------
     The rail lives on <body>, which survives instant navigation, so it
     is built and wired exactly once rather than on every page swap. */

  var railReady = false;
  var railUpdate = null;

  function initScrollRail() {
    if (railReady || reduced()) return;
    railReady = true;

    var rail = document.createElement("div");
    rail.className = "scroll-rail";
    rail.setAttribute("aria-hidden", "true");
    document.body.appendChild(rail);

    var ticking = false;

    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      rail.style.setProperty("--progress", progress.toFixed(4));
      ticking = false;
    }

    railUpdate = update;

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      },
      { passive: true }
    );

    window.addEventListener("resize", update, { passive: true });

    update();
  }

  /* ---- Metric count-up ------------------------------------------------
     Final values live in the HTML. This only animates up to them, and
     leaves them untouched when motion is reduced or IO is missing. */

  function initCountUp() {
    var values = document.querySelectorAll(".metric-value");

    if (!values.length || reduced() || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          observer.unobserve(entry.target);
          animate(entry.target);
        });
      },
      { threshold: 0.4 }
    );

    values.forEach(function (el) {
      observer.observe(el);
    });

    function animate(el) {
      var text = el.textContent;
      // Split "~15%" into prefix "~", number "15", suffix "%".
      // The number may carry thousands separators, as in "2,234".
      var match = text.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
      if (!match) return;

      var raw = match[2].replace(/,/g, "");
      var grouped = match[2].indexOf(",") !== -1;
      var prefix = match[1];
      var target = parseFloat(raw);
      var decimals = (raw.split(".")[1] || "").length;
      var suffix = match[3];

      var format = function (n) {
        return grouped
          ? n.toLocaleString("en-US", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals
            })
          : n.toFixed(decimals);
      };
      var start = null;
      var duration = 900;

      // Reserve the final width so the band does not reflow mid-count
      el.style.minWidth = el.getBoundingClientRect().width + "px";
      el.style.display = "inline-block";

      function step(now) {
        if (start === null) start = now;
        var t = Math.min((now - start) / duration, 1);
        // easeOutCubic
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = prefix + format(target * eased) + suffix;
        if (t < 1) window.requestAnimationFrame(step);
        else el.textContent = text;
      }

      el.textContent = prefix + format(0) + suffix;
      window.requestAnimationFrame(step);
    }
  }

  function init() {
    initReveal();
    initSpotlight();
    initScrollRail();
    // Page height changes on every instant-navigation swap
    if (railUpdate) railUpdate();
    initCountUp();
  }

  if (typeof document$ !== "undefined") {
    // Material's instant navigation: re-run on every page swap
    document$.subscribe(init);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
