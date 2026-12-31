// Animation de démonstration : progression de 0 à 100 %.
const percentage = document.getElementById("percentage");
const fill = document.getElementById("progress-fill");
const progressbar = document.getElementById("progressbar");
let progress = 0;
const duration = 5000;
const interval = 50;
const increment = 100 / (duration / interval);

const timer = setInterval(() => {
  progress = Math.min(100, progress + increment);
  const value = Math.round(progress);
  percentage.textContent = `${value}%`;
  fill.style.width = `${value}%`;
  progressbar.setAttribute("aria-valuenow", String(value));
  if (progress >= 100) clearInterval(timer);
}, interval);

// Active le cache hors-ligne de la PWA.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(console.error);
  });
}
