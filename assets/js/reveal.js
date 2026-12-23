/*
 * Scroll reveal: content eases up and fades in as it enters the viewport.
 * Progressive enhancement, the .js-reveal (hiding) class is only ever added by
 * this script, so without JS everything is simply visible. Honours
 * prefers-reduced-motion and degrades gracefully without IntersectionObserver.
 */
(function () {
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  if (!("IntersectionObserver" in window)) return;

  var selector = [
    ".section-title",
    ".section-sub",
    ".lead",
    ".schedule .day-block",
    ".card-grid > *",
    ".travel-list > *",
    ".attire-list > *",
    ".faq > *",
    ".venue-detail",
    ".info-card",
    ".it-routes-acc > *",
    ".it-tablewrap",
    ".it-cardlist",
    ".wip-card"
  ].join(",");

  var els = Array.prototype.slice.call(document.querySelectorAll(selector));
  if (!els.length) return;

  els.forEach(function (el) {
    el.classList.add("js-reveal");
  });

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  els.forEach(function (el) {
    io.observe(el);
  });
})();
