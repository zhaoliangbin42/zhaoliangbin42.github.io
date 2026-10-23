// Progressive enhancement for the statically rendered research pages.
function initializeSignalPages() {
  document.querySelectorAll("[data-rp-research]").forEach((root) => {
    const filters = root.querySelector("[data-rp-filters]");
    const count = root.querySelector("[data-rp-count]");
    const papers = Array.from(root.querySelectorAll("[data-rp-topic]"));
    if (!filters || !count) return;
    filters.hidden = false;
    filters.addEventListener("click", (event) => {
      const button =
        event.target instanceof Element
          ? event.target.closest("[data-rp-filter]")
          : null;
      if (!button || !filters.contains(button)) return;
      const topic = button.dataset.rpFilter;
      filters.querySelectorAll("[data-rp-filter]").forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
      let visible = 0;
      papers.forEach((paper) => {
        paper.hidden = topic !== "all" && paper.dataset.rpTopic !== topic;
        if (!paper.hidden) visible += 1;
      });
      count.textContent = `${visible} ${count.dataset.rpCountUnit}`;
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeSignalPages, {
    once: true,
  });
} else {
  initializeSignalPages();
}
