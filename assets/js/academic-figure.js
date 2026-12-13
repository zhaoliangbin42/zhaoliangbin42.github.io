// One sampled wave across the entire cover. The lower-amplitude portion runs
// beneath the links, leaving the text column clear even as the phase changes.
(() => {
  const cover = document.querySelector("[data-wave]");
  const canvas = cover?.querySelector("canvas");
  const button = cover?.querySelector("button");
  const context = canvas?.getContext("2d");
  if (!button || !context) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const field = canvas.parentElement;
  const bands = [];
  let width, height;
  let elapsed = 0;
  let lastFrame = null;
  let request = null;
  let visible = true;
  let paused = reduced.matches;

  // Sample positions are fixed across frames, so even the finest dots travel
  // smoothly instead of flickering when the wave moves.
  function scatter(i, j) {
    let hash = Math.imul(i + 117, 374761393) ^ Math.imul(j + 43, 668265263);
    hash = Math.imul(hash ^ (hash >>> 13), 1274126177);
    return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296 - .5;
  }

  function resize() {
    width = field.clientWidth;
    height = field.clientHeight;
    if (!width || !height) return;
    // The static frame and canvas share the same crop on narrow screens.
    const start = Number(getComputedStyle(field).getPropertyValue("--wave-start"));
    const narrow = start > 0;
    const ratio = Math.min(2, Math.max(1.5, window.devicePixelRatio || 1));
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    const columns = Math.min(990, Math.ceil(width / (narrow ? 1.87 : 2.18)));
    const rows = narrow ? 45 : 71;
    bands.length = 0;
    for (let j = 0; j < rows; j++) {
      // Slightly bunch neighboring strands so the folds hold their shape
      // at low densities without needing larger dots.
      const layer = j / (rows - 1) * 2 - 1;
      const z = layer + .064 * Math.sin(4 * Math.PI * layer);
      const edge = Math.abs(z);
      const ink = context.createLinearGradient(0, 0, width, 0);
      const split = z * (narrow ? .15 : .09);
      ink.addColorStop(0, "#3952e2");
      ink.addColorStop(narrow ? .13 : .29, "#00acd1");
      ink.addColorStop((narrow ? .4 : .63) + split, "#0aaff0");
      ink.addColorStop((narrow ? .61 : .76) + split, "#2945ed");
      ink.addColorStop((narrow ? .81 : .87) + split, "#8240ed");
      ink.addColorStop(1, "#e861b1");
      const size = (narrow ? .91 : 1.04) * (1.06 - .30 * edge);
      const points = [];
      for (let i = 0; i <= columns; i++) {
        const x = (i + scatter(j, 51) + scatter(i, j) * (.46 + edge ** 4 * 1.7)) * width / columns;
        const u = x / width;
        const t = start + (1 - start) * u;
        const blend = Math.min(1, Math.max(0, (t - .405) / .322));
        const rise = blend * blend * (3 - 2 * blend);
        const shoulder = Math.exp(-(((t - .785) / .19) ** 2));
        const noise = scatter(j, i + 41) * (.0006 + .093 * edge ** 6);
        points.push({
          x, t, rise,
          base: .845 - .346 * rise + noise * (.24 + .76 * rise),
          envelope: .038 + .225 * shoulder * rise,
          angle: (t - .776) * (16 + 13 * t) - 1.13 * z,
          radius: size * (.78 + .26 * rise + .6 * scatter(i + 16, j))
        });
      }
      bands.push({z, ink, points});
    }
    draw();
    field.dataset.ready = "";
  }

  function draw() {
    const time = elapsed * .46;
    context.clearRect(0, 0, width, height);
    context.lineWidth = .46;
    for (const {z, ink, points} of bands) {
      context.fillStyle = ink;
      const drift = .42 * Math.sin(time + z * .9);
      const swell = 1 + .14 * Math.cos(time - z * 3.3);
      context.globalAlpha = .12 + .72 * (1 - z * z);
      const thread = Math.abs(z) < .8 ? new Path2D() : null;
      context.beginPath();
      for (const point of points) {
        const {x, t, rise, radius} = point;
        const flow = Math.sin(15 * t - 5.74 * z - time) * (.023 + .044 * rise);
        const depth = z * (.052 + .052 * rise) * Math.sin(14 * t + time);
        const wave = point.envelope * swell * Math.cos(point.angle - drift);
        const y = (point.base + flow + depth - wave) * height;
        context.rect(x, y, radius, radius);
        thread?.lineTo(x, y);
      }
      context.fill();
      if (!thread) continue;
      context.strokeStyle = ink;
      context.globalAlpha *= .41 * (1 - Math.abs(z));
      context.stroke(thread);
    }
  }

  function tick(now) {
    if (lastFrame === null) lastFrame = now;
    const delta = now - lastFrame;
    if (delta >= 1000 / 30 - 1) {
      elapsed += Math.min(delta, 90) / 1000;
      lastFrame = now;
      draw();
    }
    request = requestAnimationFrame(tick);
  }

  function sync() {
    button.dataset.state = paused ? "paused" : "playing";
    button.title = paused ? button.dataset.play : button.dataset.pause;
    button.setAttribute("aria-label", button.title);
    button.hidden = false;
    if (visible && !paused && !document.hidden) {
      if (request === null) request = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(request);
      lastFrame = null;
      request = null;
    }
  }
  button.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    sync();
  });
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(field);
  }
  if ("ResizeObserver" in window) {
    new ResizeObserver(resize).observe(field);
  } else {
    window.addEventListener("resize", resize);
    resize();
  }
  sync();
})();
