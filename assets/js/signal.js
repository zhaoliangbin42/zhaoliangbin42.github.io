// Keep the native navigation usable with touch, a keyboard, or JavaScript disabled.
(() => {
  const menu = document.querySelector(".mobile-menu");
  if (menu) {
    document.addEventListener("keydown", (event) => {
      if (menu.open && event.key === "Escape") {
        menu.open = false;
        menu.querySelector("summary").focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
    menu.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    const header = menu.closest(".header-inner");
    if (header && "ResizeObserver" in window) {
      new ResizeObserver(() => {
        if (menu.open && !menu.getClientRects().length) menu.open = false;
      }).observe(header);
    }
  }

  const backToTop = document.querySelector("[data-back-top]");
  backToTop?.addEventListener("click", (event) => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.getElementById("main-content")?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  });

  const masthead = document.querySelector(".site-header");
  const origin = document.querySelector(".masthead-origin");
  if (masthead && origin && "IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      masthead.toggleAttribute("data-scrolled", !entry.isIntersecting && entry.boundingClientRect.top < 0);
    }).observe(origin);
  }
})();
