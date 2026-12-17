"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type TextVars = CSSProperties & { "--n": number };
type WordVars = CSSProperties & { "--i": number };

type ScrollFadeTextProps = {
  text: string;
  className?: string;
};

export function ScrollFadeText({ text, className }: ScrollFadeTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.trim().split(/\s+/).filter(Boolean);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 1;
      const start = viewport * 0.92;
      const end = viewport * 0.5;
      const distance = rect.height + (start - end);
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, (start - rect.top) / distance)) : 1;
      el.style.setProperty("--p", progress.toFixed(3));
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    let observer: ResizeObserver | null = null;
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(schedule);
      observer.observe(el);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(schedule).catch(() => undefined);
    }

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer?.disconnect();
    };
  }, [text]);

  const textStyle: TextVars = { "--n": Math.max(words.length, 1) };
  const classes = className ? `fade-text ${className}` : "fade-text";

  return (
    <p ref={ref} className={classes} style={textStyle}>
      {words.map((word, index) => {
        const wordStyle: WordVars = { "--i": index };
        return (
          <span key={`${word}-${index}`} className="fade-word" style={wordStyle}>
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </p>
  );
}
