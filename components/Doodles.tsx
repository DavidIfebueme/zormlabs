import type { SVGProps } from "react";

export function RingMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 42 42" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M21.4 4.6C12 3.9 4.7 10.7 4.8 20.2c.1 9.1 6.5 16 15.7 16.8 9.2.8 16.6-5.6 16.7-15.6.1-8.6-5.7-15.9-15.8-16.8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="21.2" cy="20.4" r="4.8" fill="var(--accent)" />
    </svg>
  );
}

export function Squiggle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 240 12" preserveAspectRatio="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M3 7.5C23 2.8 38 11 57 6.6c17-3.9 31 2.7 50 1.2 22-1.8 34-5.6 55-1.6 16 3 33-1 47-2.4 11-1.1 20-.2 30 2.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 84" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M44 5C20 22 12 48 31 72M31 72c-5-7-12-13-21-16M31 72c7-5 15-7 26-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
