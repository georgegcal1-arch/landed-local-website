/** Keep the existing phone-bar behavior independent of the menu-free header. */
const root = document.documentElement;
const bar = document.querySelector<HTMLElement>("[data-action-bar]");

if (bar && !root.dataset.actionbarInit) {
  root.dataset.actionbarInit = "1";
  let ticking = false;
  const update = () => {
    bar.classList.toggle("is-visible", window.scrollY > 600);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

// Native anchors still work without JavaScript. Only calendar jumps opt into motion.
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"][href$="pick-a-time"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.getElementById(link.hash.slice(1));
    if (!target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      block: "start",
    });
    history.replaceState(null, "", link.hash);
  });
});

export {};
