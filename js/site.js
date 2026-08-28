/* Scroll reveal — adds .is-visible to .reveal elements as they enter view.
   Bails out entirely under prefers-reduced-motion, and only arms the
   hiding CSS (html.js-reveal) once we know we can un-hide again. */

(function () {
  "use strict";

  function init() {
    var root = document.documentElement;
    var targets = document.querySelectorAll(".reveal");

    if (!targets.length) return;

    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !("IntersectionObserver" in window)) {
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
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + "ms";
      observer.observe(el);
    });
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
