(() => {
  "use strict";
  const plate = document.querySelector(".plate");
  if (!plate || !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  plate.dataset.state = "waiting";
  const viewer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.intersectionRatio >= 0.35)) {
      plate.dataset.state = "playing";
      viewer.disconnect();
    }
  }, {threshold:0.35});
  viewer.observe(plate);
})();
