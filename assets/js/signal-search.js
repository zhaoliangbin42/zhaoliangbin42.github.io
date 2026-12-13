// Both search surfaces share the same per-language, on-demand Hugo index.
(() => {
  const dialog = document.getElementById("site-search");
  if (!dialog) return;

  const english = document.documentElement.lang.startsWith("en");
  const words = english
    ? {
        post: "Blog",
        paper: "Publication",
        code: "Code",
        project: "Software",
        profile: "Profile",
        guide: "AI-MarkDone",
        loading: "Searching…",
        error: "Search could not load. Try again.",
        retry: "Retry",
        next: "Next",
        prev: "Previous",
        pages: "Results pages",
      }
    : {
        post: "博客",
        paper: "论文",
        code: "代码",
        project: "软件",
        profile: "个人资料",
        guide: "AI-MarkDone",
        loading: "正在检索…",
        error: "暂时无法加载索引，请重试。",
        retry: "重试",
        next: "下一页",
        prev: "上一页",
        pages: "搜索结果分页",
      };
  const normalize = (value) => value.normalize("NFKC").toLowerCase();
  const keywords = (value) => [
    ...new Set(normalize(value).trim().split(/\s+/).filter(Boolean)),
  ];
  const resultCount = (count) =>
    english
      ? count + (count === 1 ? " result" : " results")
      : count + " 条结果";
  const element = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  let indexPromise;
  function loadIndex() {
    if (!indexPromise) {
      indexPromise = fetch(dialog.dataset.index, { cache: "no-cache" })
        .then((response) => {
          if (!response.ok) throw new Error("Index unavailable");
          return response.json();
        })
        .then((docs) =>
          docs.map((doc) => ({
            ...doc,
            fields: [
              doc.title,
              [doc.keys, doc.date, words[doc.kind]].join(" "),
              doc.summary,
              doc.text,
            ].map((value) => normalize(value || "")),
          })),
        )
        .catch((error) => {
          indexPromise = undefined;
          throw error;
        });
    }
    return indexPromise;
  }

  // Every term must match. Prefer the title, then keywords, abstract and body.
  function score(doc, terms) {
    let points = 0;
    for (const term of terms) {
      const field = doc.fields.findIndex((value) => value.includes(term));
      if (field === -1) return -1;
      points += [12, 6, 3, 1][field];
    }
    return points + (doc.fields[0] === terms.join(" ") ? 20 : 0);
  }

  // Map normalized offsets back to the original glyphs. NFKC can expand a single
  // ellipsis into three dots, or a typographic ligature into multiple letters.
  function originalOffset(source, normalized, offset, roundUp = false) {
    if (normalized.length === source.length || !offset) return offset;
    let original = 0;
    let folded = 0;
    for (const character of source) {
      folded += normalize(character).length;
      if (folded > offset && !roundUp) return original;
      original += character.length;
      if (folded >= offset) return original;
    }
    return original;
  }

  function excerpt(doc, terms) {
    if (
      doc.doi &&
      terms.some(
        (term) => normalize(doc.doi).includes(term) && term.includes("/"),
      )
    ) {
      return "DOI " + doc.doi;
    }
    const bodyTerm = terms.find(
      (term) =>
        doc.fields[3].includes(term) &&
        !doc.fields[0].includes(term) &&
        !doc.fields[2].includes(term),
    );
    const source = bodyTerm ? doc.text : doc.summary || doc.text || "";
    const text = normalize(source);
    const term = bodyTerm || terms.find((item) => text.includes(item)) || "";
    const match = originalOffset(source, text, text.indexOf(term));
    let begin = Math.max(0, match - (english ? 46 : 20));
    let end = begin + (english ? 156 : 78);
    // Only adjust Latin word boundaries. Mixed-language results can contain both scripts.
    const insideWord = (index) =>
      /[a-z0-9]/i.test(source.charAt(index - 1)) &&
      /[a-z0-9]/i.test(source.charAt(index));
    while (begin && insideWord(begin) && match - begin < 80) begin--;
    while (end < source.length && insideWord(end) && end - match < 200) end++;
    return (
      (begin ? "…" : "") +
      source.slice(begin, end).trim() +
      (end < source.length ? "…" : "")
    );
  }

  // Render as text, including queries that contain markup or regex characters.
  function highlight(parent, source, terms) {
    const lower = normalize(source);
    let cursor = 0;
    let output = 0;
    while (cursor < lower.length) {
      let from = lower.length;
      let length = 0;
      for (const term of terms) {
        const index = lower.indexOf(term, cursor);
        if (index >= 0 && index < from) {
          from = index;
          length = term.length;
        }
      }
      if (!length) break;
      cursor = from + length;
      const start = originalOffset(source, lower, from);
      const end = originalOffset(source, lower, cursor, true);
      if (start < output) continue;
      parent.append(
        source.slice(output, start),
        element("mark", source.slice(start, end)),
      );
      output = end;
    }
    parent.append(source.slice(output));
  }

  const searchButton = document.querySelector(".site-search-open");
  const search = dialog.querySelector("input");
  const status = dialog.querySelector(".search-status");
  const suggestions = dialog.querySelector(".search-suggestions");
  const results = dialog.querySelector(".search-hits");
  const more = dialog.querySelector(".search-more");
  const moreLabel = more.textContent;
  let awaitingRetry = false;
  let queryVersion = 0;
  let hits = [];
  let activeTerms = [];

  function appendResults() {
    const start = results.childElementCount;
    for (const doc of hits.slice(start, start + 10)) {
      const link = element("a", "", "search-hit");
      link.href = doc.url;
      const title = element("strong");
      highlight(title, doc.title, activeTerms);
      const detail = element("small");
      highlight(detail, excerpt(doc, activeTerms), activeTerms);
      const metadata = [words[doc.kind], doc.date].filter(Boolean).join(" · ");
      link.append(element("span", metadata), title, detail);
      results.append(link);
    }
    more.hidden = hits.length <= results.childElementCount;
    if (start) results.children[start]?.focus();
  }

  async function find() {
    const version = ++queryVersion;
    activeTerms = keywords(search.value);
    results.replaceChildren();
    dialog.scrollTop = 0;
    more.hidden = true;
    more.textContent = moreLabel;
    awaitingRetry = false;
    suggestions.hidden = activeTerms.length > 0;
    status.textContent = "";
    if (!activeTerms.length) return;
    status.textContent = words.loading;
    try {
      const docs = await loadIndex();
      if (version !== queryVersion) return;
      hits = docs
        .map((doc) => ({ doc, rank: score(doc, activeTerms) }))
        .filter((hit) => hit.rank >= 0)
        .sort((a, b) => b.rank - a.rank)
        .map((hit) => hit.doc);
      status.textContent = hits.length
        ? resultCount(hits.length)
        : english
          ? "No matches. Try a shorter search."
          : "没有找到结果，试试更短的关键词。";
      appendResults();
    } catch {
      if (version !== queryVersion) return;
      status.textContent = words.error;
      awaitingRetry = true;
      more.textContent = words.retry;
      more.hidden = false;
    }
  }

  if (typeof dialog.showModal === "function") {
    searchButton.hidden = false;
    const shortcut = /Mac|iPhone|iPad/.test(navigator.platform)
      ? "⌘ K"
      : "Ctrl K";
    searchButton.title =
      searchButton.getAttribute("aria-label") + " (" + shortcut + ")";
    function openSearch() {
      const menu = document.querySelector(".mobile-menu");
      if (menu) menu.open = false;
      if (!dialog.open) dialog.showModal();
      search.focus();
      search.select();
    }
    searchButton.addEventListener("click", openSearch);
    document.addEventListener("keydown", (event) => {
      if (
        !event.isComposing &&
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        openSearch();
      }
    });
    dialog
      .querySelector("[data-dismiss]")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        dialog.close();
    });
    dialog.querySelector("form").addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!results.firstElementChild && search.value.trim()) await find();
      if (dialog.open) results.querySelector("a")?.click();
    });
    search.addEventListener("input", (event) => {
      if (!event.isComposing) find();
    });
    search.addEventListener("compositionend", find);
    more.addEventListener("click", () =>
      awaitingRetry ? find() : appendResults(),
    );
    dialog.addEventListener("keydown", (event) => {
      if (event.isComposing) return;
      if (event.key === "Escape") {
        event.preventDefault();
        dialog.close();
        return;
      }
      if (!["ArrowUp", "ArrowDown"].includes(event.key)) return;
      const links = [
        ...(suggestions.hidden ? results : suggestions).querySelectorAll("a"),
      ];
      if (!links.length) return;
      event.preventDefault();
      const current = links.indexOf(document.activeElement);
      const next = current + (event.key === "ArrowDown" ? 1 : -1);
      if (next < 0) search.focus();
      else links[Math.min(next, links.length - 1)].focus();
    });
  }

  // A post entered through a filtered archive should return to that exact page.
  if (document.referrer) {
    const previous = new URL(document.referrer);
    const backLinks = document.querySelectorAll(
      ".wp-back-link, .wp-reading-end a:first-child",
    );
    if (previous.origin === location.origin) {
      for (const link of backLinks) {
        const base = new URL(link.href).pathname;
        if (!base.endsWith("/writing/")) continue;
        const scope = base.replace(/writing\/$/, "");
        if (
          previous.pathname.startsWith(scope) &&
          /^(writing|notes)\/(page\/\d+\/)?$/.test(
            previous.pathname.slice(scope.length),
          )
        ) {
          link.href = previous.pathname + previous.search;
        }
      }
    }
  }

  const archive = document.querySelector("[data-wp-archive]");
  if (!archive) return;
  const input = archive.querySelector("[data-wp-search]");
  const year = archive.querySelector("[data-year]");
  const summaries = archive.querySelector("[data-summaries]");
  const original = archive.querySelector("[data-original]");
  const filtered = archive.querySelector("[data-filtered]");
  const empty = archive.querySelector("[data-wp-empty]");
  const count = archive.querySelector("[data-wp-count]");
  const defaultCount = count.textContent;
  const reset = archive.querySelector("[data-clear-filters]");
  const topics = [...archive.querySelectorAll("[data-wp-topic]")];
  const labels = new Map(
    topics.map((button) => [button.dataset.wpTopic, button.textContent]),
  );
  const pageSize = Number(archive.dataset.pageSize);
  const dateFormat = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  let topic = "all";
  let page = 1;
  let archiveVersion = 0;
  let timer;

  function writeURL(push = false) {
    const url = new URL(location.href);
    const params = {
      q: input.value.trim(),
      year: year.value,
      topic: topic === "all" ? "" : topic,
      p: page > 1 ? page : "",
      view: summaries.checked ? "" : "compact",
    };
    for (const [key, value] of Object.entries(params)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href !== location.href)
      history[push ? "pushState" : "replaceState"](history.state, "", url);
    document
      .querySelectorAll(".language-switch a, [data-original] .archive-pages a")
      .forEach((link) => {
        const target = new URL(link.href);
        for (const key of Object.keys(params)) {
          if (url.searchParams.has(key))
            target.searchParams.set(key, url.searchParams.get(key));
          else target.searchParams.delete(key);
        }
        link.href = target.href;
      });
  }

  function row(doc, terms) {
    const entry = element("article", "", "archive-entry");
    const link = element("a");
    link.href = doc.url;
    const displayDate = english
      ? dateFormat.format(new Date(doc.date))
      : doc.date.slice(5).replace("-", ".");
    const date = element("time", displayDate);
    date.dateTime = doc.date;
    const title = element("h3");
    highlight(title, doc.title, terms);
    const summary = element("p", "", terms.length ? "hit-context" : "");
    if (terms.length) highlight(summary, excerpt(doc, terms), terms);
    else summary.textContent = doc.summary;
    link.append(
      date,
      title,
      element("span", labels.get(doc.topic) || doc.topic, "archive-topic"),
      summary,
    );
    if (doc.thumbnail) {
      const image = element("img", "", "archive-thumbnail");
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.width = 120;
      image.height = 72;
      image.src = doc.thumbnail;
      link.append(image);
    }
    entry.append(link);
    return entry;
  }

  function showPage(matches, terms) {
    const pages = Math.ceil(matches.length / pageSize);
    page = Math.max(1, Math.min(page, pages));
    const volumes = new Map();
    const start = (page - 1) * pageSize;
    for (const doc of matches.slice(start, start + pageSize)) {
      const y = doc.date.slice(0, 4);
      if (!volumes.has(y)) {
        const section = element("section", "", "archive-year");
        const volume = element("div", "", "archive-volume index-card");
        section.append(element("h2", y), volume);
        filtered.append(section);
        volumes.set(y, volume);
      }
      volumes.get(y).append(row(doc, terms));
    }
    if (pages <= 1) return;
    const nav = element("nav", "", "archive-pages");
    nav.setAttribute("aria-label", words.pages);
    function move(label, target) {
      const button = element("button", label);
      button.addEventListener("click", () => {
        page = target;
        writeURL(true);
        render().then(() => {
          filtered.querySelector("a")?.focus({ preventScroll: true });
          archive.scrollIntoView({ block: "start" });
        });
      });
      return button;
    }
    if (page > 1) nav.append(move(words.prev, page - 1));
    nav.append(element("span", page + " / " + pages));
    if (page < pages) nav.append(move(words.next, page + 1));
    filtered.append(nav);
  }

  async function render() {
    clearTimeout(timer);
    const version = ++archiveVersion;
    const terms = keywords(input.value);
    const active = !!terms.length || !!year.value || topic !== "all";
    archive.toggleAttribute("data-expanded", summaries.checked);
    for (const button of topics)
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.wpTopic === topic),
      );
    reset.hidden = !active;
    original.hidden = active;
    filtered.hidden = !active;
    filtered.replaceChildren();
    empty.hidden = true;
    count.textContent = defaultCount;
    if (!active) {
      page = 1;
      writeURL();
      return;
    }
    count.textContent = words.loading;
    try {
      const docs = await loadIndex();
      if (version !== archiveVersion) return;
      const matches = docs.filter(
        (doc) =>
          doc.kind === "post" &&
          (topic === "all" || topic === doc.topic) &&
          doc.date.startsWith(year.value) &&
          score(doc, terms) >= 0,
      );
      count.textContent = resultCount(matches.length);
      empty.hidden = matches.length !== 0;
      showPage(matches, terms);
      writeURL();
    } catch {
      if (version !== archiveVersion) return;
      count.textContent = words.error;
      const retry = element("button", words.retry);
      retry.addEventListener("click", () => render());
      filtered.append(retry);
    }
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    input.value = params.get("q") || "";
    topic = labels.has(params.get("topic")) ? params.get("topic") : "all";
    year.value = params.get("year") || "";
    if (year.selectedIndex < 0) year.selectedIndex = 0;
    summaries.checked = params.get("view") !== "compact";
    page = Math.max(1, parseInt(params.get("p"), 10) || 1);
    render();
  }
  function change(push = true) {
    page = 1;
    writeURL(push);
    render();
  }
  input.addEventListener("input", (event) => {
    if (event.isComposing) return;
    clearTimeout(timer);
    archiveVersion++;
    timer = setTimeout(() => change(false), 100);
  });
  input.addEventListener("compositionend", () => change(false));
  year.addEventListener("change", () => change());
  summaries.addEventListener("change", () => {
    archive.toggleAttribute("data-expanded", summaries.checked);
    writeURL();
  });
  for (const button of topics)
    button.addEventListener("click", () => {
      topic = button.dataset.wpTopic;
      change();
    });
  for (const button of [reset, archive.querySelector("[data-wp-reset]")]) {
    button.addEventListener("click", () => {
      input.value = "";
      topic = "all";
      year.value = "";
      change();
      input.focus();
    });
  }
  archive.querySelectorAll("[data-archive-controls]").forEach((node) => {
    node.hidden = false;
  });
  window.addEventListener("popstate", restore);
  restore();
})();
