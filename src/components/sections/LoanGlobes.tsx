import { useState } from "react";

export const GlobeWireframe = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    {/* Latitude lines */}
    <ellipse cx="50" cy="50" rx="46" ry="15" fill="none" stroke="#93c5fd" strokeWidth="1" />
    <ellipse cx="50" cy="50" rx="46" ry="30" fill="none" stroke="#93c5fd" strokeWidth="1" />
    <line x1="4" y1="50" x2="96" y2="50" stroke="#93c5fd" strokeWidth="1" />
    {/* Longitude lines */}
    <ellipse cx="50" cy="50" rx="17" ry="46" fill="none" stroke="#93c5fd" strokeWidth="1" />
    <ellipse cx="50" cy="50" rx="32" ry="46" fill="none" stroke="#93c5fd" strokeWidth="1" />
    <line x1="50" y1="4" x2="50" y2="96" stroke="#93c5fd" strokeWidth="1" />
  </svg>
);

// ── Colored 4-segment Ring ────────────────────────────────────────────────────
let ringCounter = 0;
export const ColoredRing = ({ colors }: { colors: string[] }) => {
  const [uid] = useState(() => `ring-${++ringCounter}`);
  const [c1, c2, c3, c4] = colors;
  return (
    <>
      <svg
        viewBox="0 0 128 128"
        width="100%"
        height="100%"
        className="absolute inset-0 pointer-events-none color-ring-spin"
        style={{ zIndex: "var(--z-raised)" }}
      >
        <defs>
          <mask id={uid}>
            <circle cx="64" cy="64" r="62" fill="white" />
            <circle cx="64" cy="64" r="50" fill="black" />
          </mask>
        </defs>
        <path d="M64 2 A62 62 0 0 1 126 64"  fill="none" stroke={c1} strokeWidth="13" mask={`url(#${uid})`} />
        <path d="M126 64 A62 62 0 0 1 64 126" fill="none" stroke={c2} strokeWidth="13" mask={`url(#${uid})`} />
        <path d="M64 126 A62 62 0 0 1 2 64"  fill="none" stroke={c3} strokeWidth="13" mask={`url(#${uid})`} />
        <path d="M2 64 A62 62 0 0 1 64 2"   fill="none" stroke={c4} strokeWidth="13" mask={`url(#${uid})`} />
      </svg>
      <style>{`
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .color-ring-spin {
          transform-origin: 50% 50%;
          animation: ringRotate 6s linear infinite;
        }
      `}</style>
    </>
  );
};
