(() => {
  document.querySelectorAll("[data-wp-reading]").forEach((page) => {
    const body = page.querySelector(".wp-prose");
    const progress = page.querySelector(".wp-reading-progress");
    const progressFill = progress.querySelector("span");
    const tocLinks = [...page.querySelectorAll('[data-wp-toc] a[href^="#"]')].map((link) => {
      let id = link.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        // Keep the literal target for a fragment containing an unescaped percent sign.
      }
      return { link, id };
    });
    const sections = new Set(tocLinks.map(({ id }) => id));
    const headings = [body, ...body.querySelectorAll("h2[id],h3[id],h4[id],h5[id],h6[id]")].filter(
      (heading) => sections.has(heading.id),
    );
    const mobileToc = page.querySelector("[data-wp-mobile-toc]");
    const position = mobileToc?.querySelector(".wp-toc-position");
    let frame = 0;
    let observer;
    let active = "";
    let lastProgress = -1;
    const update = () => {
      const line = window.innerHeight * 0.35;
      let next = body.id;
      for (const heading of headings) {
        if (heading.getBoundingClientRect().top > line) break;
        next = heading.id;
      }
      if (next !== active) {
        active = next;
        tocLinks.forEach(({ link, id }) => {
          if (id === active) {
            link.setAttribute("aria-current", "location");
            if (position) position.textContent = id === body.id ? "" : link.textContent;
          } else link.removeAttribute("aria-current");
        });
      }
      const rect = body.getBoundingClientRect();
      const denominator = Math.max(1, rect.height - window.innerHeight + 120);
      const value = Math.min(
        100,
        Math.max(0, ((120 - rect.top) / denominator) * 100),
      );
      progressFill.style.transform = `scaleX(${value / 100})`;
      const rounded = Math.round(value);
      if (rounded !== lastProgress) {
        progress.setAttribute("aria-valuenow", String(rounded));
        lastProgress = rounded;
      }
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const observe = () => {
      observer?.disconnect();
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(schedule, {
          rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.65)}px 0px`,
        });
        headings.forEach((heading) => observer.observe(heading));
      }
      schedule();
    };
    tocLinks.forEach(({ link }) =>
      link.addEventListener("click", () => {
        if (mobileToc) mobileToc.open = false;
        schedule();
      }),
    );
    mobileToc?.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileToc.open) {
        mobileToc.open = false;
        mobileToc.querySelector("summary").focus();
      }
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", observe);
    window.addEventListener("hashchange", schedule);
    document.fonts?.ready.then(schedule);
    if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(body);
    observe();

    body.querySelectorAll("pre").forEach((pre) => {
      if (pre.closest(".wp-code-block")) return;
      const block = document.createElement("div");
      block.className = "wp-code-block";
      const toolbar = document.createElement("div");
      toolbar.className = "wp-code-toolbar";
      const label = document.createElement("span");
      const code = pre.querySelector("code");
      const single = !(code || pre).textContent.trimEnd().includes("\n");
      if (single) block.classList.add("wp-code-single");
      pre.tabIndex = 0;
      label.textContent =
        code?.dataset.lang ||
        [...(code?.classList || [])]
          .find((name) => name.startsWith("language-"))
          ?.slice(9) ||
        "text";
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = page.dataset.copyCode;
      button.setAttribute("aria-live", "polite");
      let timer;
      button.addEventListener("click", async () => {
        clearTimeout(timer);
        try {
          await navigator.clipboard.writeText((code || pre).textContent);
          button.textContent = page.dataset.copied;
        } catch {
          button.textContent = page.dataset.copyError;
        }
        timer = setTimeout(() => {
          button.textContent = page.dataset.copyCode;
        }, 2400);
      });
      toolbar.append(label, button);
      pre.before(block);
      if (single) block.append(pre, toolbar);
      else block.append(toolbar, pre);
    });

    body.querySelectorAll("table").forEach((table) => {
      if (table.closest(".wp-table-scroll")) return;
      const wrapper = document.createElement("div");
      wrapper.className = "wp-table-scroll";
      wrapper.tabIndex = 0;
      wrapper.setAttribute("role", "region");
      wrapper.setAttribute(
        "aria-label",
        body.lang.startsWith("zh")
          ? "表格，可横向滚动"
          : "Table, scroll horizontally",
      );
      table.before(wrapper);
      wrapper.append(table);
    });

    body.querySelectorAll("img").forEach((image) => {
      if (!image.closest("a")) {
        const link = document.createElement("a");
        link.className = "wp-image-link";
        link.href = image.currentSrc || image.src;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        image.before(link);
        link.append(image);
      }
      const onError = () => {
        if (image.dataset.wpFailed) return;
        image.dataset.wpFailed = "true";
        const wrapper = document.createElement("span");
        wrapper.className = "wp-image-unavailable";
        const text = document.createElement("span");
        text.textContent = `${page.dataset.imageError} `;
        const link = document.createElement("a");
        link.href = image.currentSrc || image.src;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = page.dataset.imageLink;
        wrapper.append(text, link);
        image.after(wrapper);
        image.hidden = true;
      };
      image.addEventListener("error", onError, { once: true });
      image.addEventListener("load", schedule, { once: true });
      if (image.complete && image.naturalWidth === 0) onError();
    });
  });
})();

// MathJax measures numbered displays and sets their minimum width. Keep that
// geometry intact and scroll the surrounding block when a formula is too wide.
(() => {
  const prose = document.querySelector(".wp-prose");
  if (!prose) return;
  let frame = 0;
  const fit = () => {
    frame = 0;
    for (const display of prose.querySelectorAll('mjx-container[display="true"]')) {
      let line = display.parentElement;
      if (!line.classList.contains("wp-equation-scroll")) {
        line = document.createElement("div");
        line.className = "wp-equation-scroll";
        display.before(line);
        line.append(display);
      }
      if (line.scrollWidth > line.clientWidth + 1) line.tabIndex = 0;
      else line.removeAttribute("tabindex");
    }
    const inline = [...prose.querySelectorAll('mjx-container:not([display="true"])')];
    inline.forEach((el) => el.classList.remove("wp-inline-math-scroll"));
    const long = inline.filter((el) => {
      const measure = el.closest("p, li, dd, blockquote, td, th") || prose;
      return el.getBoundingClientRect().width > measure.clientWidth;
    });
    long.forEach((el) => el.classList.add("wp-inline-math-scroll"));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(fit);
  };
  window.addEventListener("math-ready", schedule);
  new ResizeObserver(schedule).observe(prose);
  document.fonts.ready.then(schedule);
})();
