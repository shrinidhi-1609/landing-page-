(function () {
  "use strict";

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    const toggleVisibility = () => backToTop.classList.toggle("is-visible", window.scrollY > 480);
    window.addEventListener("scroll", toggleVisibility, { passive: true });
    toggleVisibility();
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const logoStrip    = document.getElementById("logoStrip");
  const logoScrollBtn = document.getElementById("logoScrollBtn");
  if (logoStrip && logoScrollBtn) {
    logoScrollBtn.addEventListener("click", () => logoStrip.scrollBy({ left: -160, behavior: "smooth" }));
  }
})();
