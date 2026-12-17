(() => {
  const params = new URLSearchParams(location.search);
  const variantIds = ["notebook", "pinboard", "specimen"];
  let current = variantIds.includes(params.get("v")) ? params.get("v") : "notebook";

  if (params.get("clean") === "1") {
    document.body.dataset.clean = "1";
  }

  const articles = new Map(
    Array.from(document.querySelectorAll(".variant")).map((el) => [el.id, el])
  );
  const buttons = Array.from(document.querySelectorAll("[data-variant-btn]"));
  const pads = new Map();

  function smoothPath(points) {
    if (!points.length) return "";
    if (points.length === 1) {
      return `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)} l 0.1 0`;
    }
    let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`;
    for (let i = 1; i < points.length - 1; i += 1) {
      const mx = (points[i][0] + points[i + 1][0]) / 2;
      const my = (points[i][1] + points[i + 1][1]) / 2;
      d += ` Q ${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    return d;
  }

  function mountPad(pad) {
    const key = pad.dataset.inkPad;
    if (pads.has(key)) return pads.get(key);

    const svg = pad.querySelector(".ink-svg");
    const path = pad.querySelector(".ink-path");
    const dot = pad.querySelector(".ink-dot");
    let points = [];
    let used = false;
    let w = 0;
    let h = 0;
    let frame = 0;

    function paint() {
      frame = 0;
      if (!points.length) {
        path.setAttribute("d", "");
        dot.style.opacity = "0";
        return;
      }
      path.setAttribute("d", smoothPath(points));
      const last = points[points.length - 1];
      dot.setAttribute("cx", last[0].toFixed(1));
      dot.setAttribute("cy", last[1].toFixed(1));
      dot.style.opacity = "1";
    }

    function queuePaint() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    function seed() {
      if (!w || !h) return;
      points = [];
      const count = 92;
      const maxR = Math.min(w * 0.24, h * 0.41);
      for (let i = 0; i < count; i += 1) {
        const t = i / (count - 1);
        const angle = -Math.PI * 0.72 + t * Math.PI * 4.35;
        const radius = maxR * (0.08 + 0.92 * Math.pow(t, 0.92));
        const wobble = 1 + 0.035 * Math.sin(t * 21 + 0.7);
        const x = w * 0.5 + Math.cos(angle) * radius * 1.9 * wobble;
        const y = h * 0.51 + Math.sin(angle) * radius * 0.9 * wobble;
        points.push([x, y]);
      }
      queuePaint();
    }

    function measure() {
      const nextW = pad.clientWidth;
      const nextH = pad.clientHeight;
      if (!nextW || !nextH) return false;
      w = nextW;
      h = nextH;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      return true;
    }

    function sync() {
      if (!measure()) return;
      if (!used) seed();
      else queuePaint();
    }

    function addPoint(e) {
      if (!w || !h) return;
      const rect = pad.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > w || y > h) return;
      if (!used) {
        used = true;
        points = [];
        pad.classList.add("used");
      }
      const last = points[points.length - 1];
      if (last && Math.hypot(last[0] - x, last[1] - y) < 2.5) return;
      points.push([x, y]);
      if (points.length > 260) points.shift();
      queuePaint();
    }

    pad.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse" && !used) {
        used = true;
        points = [];
        pad.classList.add("used");
        queuePaint();
      }
    });

    pad.addEventListener("pointermove", (e) => {
      if (e.pointerType === "mouse" || e.buttons > 0 || e.pressure > 0) {
        addPoint(e);
      }
    });

    pad.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" && !used) {
        used = true;
        points = [];
        pad.classList.add("used");
      }
      addPoint(e);
    });

    const reset = document.querySelector(`[data-ink-reset="${key}"]`);
    if (reset) {
      reset.addEventListener("click", () => {
        used = false;
        pad.classList.remove("used");
        if (measure()) seed();
      });
    }

    if ("ResizeObserver" in window) {
      let resizeFrame = 0;
      const observer = new ResizeObserver(() => {
        if (resizeFrame) return;
        resizeFrame = requestAnimationFrame(() => {
          resizeFrame = 0;
          const previousW = w;
          const previousH = h;
          if (!measure()) return;
          if (used && (Math.abs(previousW - w) > 24 || Math.abs(previousH - h) > 24)) {
            used = false;
            pad.classList.remove("used");
          }
          if (!used) seed();
        });
      });
      observer.observe(pad);
    }

    const api = { sync };
    pads.set(key, api);
    return api;
  }

  function syncPadsFor(id) {
    const article = articles.get(id);
    if (!article) return;
    article.querySelectorAll("[data-ink-pad]").forEach((pad) => {
      const api = mountPad(pad);
      const run = () => requestAnimationFrame(() => api.sync());
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(run);
      }
      run();
    });
  }

  function applyVariant(id, updateUrl) {
    if (!articles.has(id)) return;
    current = id;
    articles.forEach((el, key) => {
      el.hidden = key !== id;
    });
    document.body.dataset.variant = id;
    buttons.forEach((btn) => {
      const on = btn.dataset.variantBtn === id;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (updateUrl) {
      const next = new URL(location.href);
      next.searchParams.set("v", id);
      history.replaceState(null, "", next);
    }
    syncPadsFor(id);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.variantBtn;
      if (next === current) return;
      applyVariant(next, true);
      window.scrollTo(0, 0);
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target && e.target.tagName) || "";
    if (/INPUT|TEXTAREA|SELECT/.test(tag) || (e.target && e.target.isContentEditable)) return;
    const index = Number(e.key) - 1;
    if (index >= 0 && index < variantIds.length && variantIds[index] !== current) {
      applyVariant(variantIds[index], true);
      window.scrollTo(0, 0);
    }
  });

  applyVariant(current, false);
})();
