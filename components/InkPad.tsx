"use client";

import { useEffect, useRef } from "react";

type Point = [number, number];

function smoothPath(points: Point[]): string {
  if (points.length === 0) return "";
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
  return `${d} L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
}

export function InkPad() {
  const padRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const actionsRef = useRef<{ reset: () => void } | null>(null);

  useEffect(() => {
    const padNode = padRef.current;
    const svgNode = svgRef.current;
    const pathNode = pathRef.current;
    const dotNode = dotRef.current;
    if (!padNode || !svgNode || !pathNode || !dotNode) return;

    const pad: HTMLDivElement = padNode;
    const svg: SVGSVGElement = svgNode;
    const path: SVGPathElement = pathNode;
    const dot: SVGCircleElement = dotNode;

    let points: Point[] = [];
    let used = false;
    let width = 0;
    let height = 0;
    let frame = 0;
    let resizeFrame = 0;
    let activePointer: number | null = null;

    function paint() {
      frame = 0;
      if (points.length === 0) {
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
      if (!width || !height) return;
      points = [];
      const count = 92;
      const maxRadius = Math.min(width * 0.24, height * 0.41);
      for (let i = 0; i < count; i += 1) {
        const t = i / (count - 1);
        const angle = -Math.PI * 0.72 + t * Math.PI * 4.35;
        const radius = maxRadius * (0.08 + 0.92 * Math.pow(t, 0.92));
        const wobble = 1 + 0.035 * Math.sin(t * 21 + 0.7);
        points.push([
          width * 0.5 + Math.cos(angle) * radius * 1.9 * wobble,
          height * 0.51 + Math.sin(angle) * radius * 0.9 * wobble,
        ]);
      }
      queuePaint();
    }

    function measure(): boolean {
      const nextWidth = pad.clientWidth;
      const nextHeight = pad.clientHeight;
      if (!nextWidth || !nextHeight) return false;
      width = nextWidth;
      height = nextHeight;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      return true;
    }

    function sync() {
      if (!measure()) return;
      if (!used) seed();
      else queuePaint();
    }

    function addSample(clientX: number, clientY: number, rect: DOMRect) {
      if (!width || !height) return;
      const x = Math.min(width, Math.max(0, clientX - rect.left));
      const y = Math.min(height, Math.max(0, clientY - rect.top));
      if (!used) {
        used = true;
        points = [];
        pad.classList.add("used");
      }
      const last = points[points.length - 1];
      if (last && Math.hypot(last[0] - x, last[1] - y) < 1.5) return;
      points.push([x, y]);
      if (points.length > 360) points.shift();
      queuePaint();
    }

    function addFromEvent(event: PointerEvent) {
      if (!width || !height) return;
      const rect = pad.getBoundingClientRect();
      const coalesced =
        typeof event.getCoalescedEvents === "function" ? event.getCoalescedEvents() : [];
      for (const sample of coalesced) {
        addSample(sample.clientX, sample.clientY, rect);
      }
      addSample(event.clientX, event.clientY, rect);
    }

    function onEnter(event: PointerEvent) {
      if (event.pointerType === "mouse" && !used) {
        used = true;
        points = [];
        pad.classList.add("used");
        queuePaint();
      }
    }

    function onDown(event: PointerEvent) {
      if (event.pointerType === "mouse") {
        addFromEvent(event);
        return;
      }
      event.preventDefault();
      activePointer = event.pointerId;
      if (!pad.hasPointerCapture(event.pointerId)) {
        pad.setPointerCapture(event.pointerId);
      }
      addFromEvent(event);
    }

    function onMove(event: PointerEvent) {
      if (event.pointerType === "mouse") {
        addFromEvent(event);
        return;
      }
      if (event.pointerId !== activePointer) return;
      event.preventDefault();
      addFromEvent(event);
    }

    function onPointerEnd(event: PointerEvent) {
      if (event.pointerId !== activePointer) return;
      activePointer = null;
    }

    function reset() {
      activePointer = null;
      used = false;
      pad.classList.remove("used");
      if (measure()) seed();
    }

    pad.addEventListener("pointerenter", onEnter);
    pad.addEventListener("pointermove", onMove);
    pad.addEventListener("pointerdown", onDown);
    pad.addEventListener("pointerup", onPointerEnd);
    pad.addEventListener("pointercancel", onPointerEnd);
    pad.addEventListener("lostpointercapture", onPointerEnd);
    actionsRef.current = { reset };

    const observer = new ResizeObserver(() => {
      if (resizeFrame) return;
      resizeFrame = requestAnimationFrame(() => {
        resizeFrame = 0;
        const previousWidth = width;
        const previousHeight = height;
        if (!measure()) return;
        if (used && (Math.abs(previousWidth - width) > 24 || Math.abs(previousHeight - height) > 24)) {
          used = false;
          pad.classList.remove("used");
        }
        if (!used) seed();
      });
    });
    observer.observe(pad);
    sync();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      if (resizeFrame) cancelAnimationFrame(resizeFrame);
      observer.disconnect();
      pad.removeEventListener("pointerenter", onEnter);
      pad.removeEventListener("pointermove", onMove);
      pad.removeEventListener("pointerdown", onDown);
      pad.removeEventListener("pointerup", onPointerEnd);
      pad.removeEventListener("pointercancel", onPointerEnd);
      pad.removeEventListener("lostpointercapture", onPointerEnd);
      actionsRef.current = null;
    };
  }, []);

  return (
    <section className="nb-recess" aria-label="Recess doodle" data-reveal="0">
      <div className="nb-frame">
        <div className="nb-frame-head">
          <div>
            <h2>recess</h2>
            <p>drag a finger or move your cursor in here. it doesn&apos;t do anything useful.</p>
          </div>
          <span className="nb-fig">fig. 01</span>
        </div>
        <div
          ref={padRef}
          className="ink-pad"
          role="img"
          aria-label="Doodle pad. Drag a finger or move your cursor to scribble."
        >
          <svg ref={svgRef} className="ink-svg" aria-hidden="true">
            <path
              ref={pathRef}
              className="ink-path"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle ref={dotRef} className="ink-dot" r="6.5" fill="var(--accent)" opacity="0" />
          </svg>
          <span className="ink-hint" aria-hidden="true">
            go on, scribble
          </span>
        </div>
        <div className="nb-frame-foot">
          <span>ink no. 01 — a line that follows you home.</span>
          <button
            className="ink-reset"
            type="button"
            onClick={() => actionsRef.current?.reset()}
          >
            start over
          </button>
        </div>
      </div>
    </section>
  );
}
