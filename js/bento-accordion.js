(function () {
  "use strict";

  const grid = document.getElementById("bentoGrid");
  if (!grid) return;

  const nodes = Array.from(grid.querySelectorAll(".bento-node"));
  const mobileQuery = window.matchMedia("(max-width: 900px)");
  let activeIndex = null;

  function isMobile() { return mobileQuery.matches; }

  function setActive(index, { openPanel } = { openPanel: true }) {
    activeIndex = index;
    nodes.forEach((node) => {
      const isThis = Number(node.dataset.index) === index;
      node.classList.toggle("is-active", isThis && openPanel);
      node.setAttribute("aria-expanded", String(isThis && openPanel));
    });
  }

  function clearActive() {
    activeIndex = null;
    nodes.forEach((node) => { node.classList.remove("is-active"); node.setAttribute("aria-expanded", "false"); });
  }

  nodes.forEach((node) => {
    const index = Number(node.dataset.index);
    node.addEventListener("mouseenter", () => { if (!isMobile()) setActive(index); });
    node.addEventListener("mouseleave", () => { if (!isMobile() && activeIndex === index) clearActive(); });
    node.addEventListener("focus",      () => { if (!isMobile()) setActive(index); });
    node.addEventListener("click",      () => {
      if (!isMobile()) return;
      activeIndex === index ? clearActive() : setActive(index);
    });
    node.addEventListener("keydown", (e) => {
      if (!isMobile()) return;
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); node.click(); }
    });
  });

  mobileQuery.addEventListener("change", () => {
    if (activeIndex === null) return;
    requestAnimationFrame(() => setActive(activeIndex));
  });
})();
