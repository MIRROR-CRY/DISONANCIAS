import React from "react";
import { useCurrentFrame } from "remotion";

interface Props {
  opacity?: number;
}

function seed(n: number) {
  const x = Math.sin(n + 1) * 43758.5453;
  return x - Math.floor(x);
}

const W = 1080;
const H = 1920;
const BASE_Y = 1860;

// Fewer, taller buildings stacked for a vertical skyline (San Borja towers feel)
const BUILDINGS = [
  { x: -40, w: 260, h: 1500 },
  { x: 210, w: 320, h: 1720 },
  { x: 510, w: 280, h: 1600 },
  { x: 770, w: 330, h: 1780 },
];

function windowLines(h: number) {
  const lines: number[] = [];
  const topY = BASE_Y - h + 40;
  for (let y = topY + 60; y < BASE_Y - 30; y += 60) lines.push(y);
  return lines;
}

// Crack lines running the full vertical height
const CRACKS = [
  "M 180 0 C 160 500 220 1000 150 1920",
  "M 540 0 C 570 550 510 1050 560 1920",
  "M 900 0 C 880 600 940 1100 870 1920",
  "M 0 700 C 350 780 650 850 1080 950",
];

export const VerticalBackground: React.FC<Props> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const t = frame / 24;
  const driftY = Math.sin(t * 0.03) * 6;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      style={{ position: "absolute", top: 0, left: 0, opacity }}
    >
      <defs>
        <linearGradient id="skyV" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d12" />
          <stop offset="55%" stopColor="#111418" />
          <stop offset="100%" stopColor="#050505" />
        </linearGradient>
        <radialGradient id="fogTopV" cx="50%" cy="0%" r="80%">
          <stop offset="0%" stopColor="#1a1a1a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill="url(#skyV)" />
      <rect width={W} height={H} fill="url(#fogTopV)" />

      {/* Buildings */}
      <g transform={`translate(0, ${driftY})`}>
        {BUILDINGS.map((b, i) => {
          const topY = BASE_Y - b.h;
          return (
            <g key={i}>
              <rect
                x={b.x}
                y={topY}
                width={b.w}
                height={b.h}
                fill={i % 2 === 0 ? "#161616" : "#1c1c1c"}
                stroke="#2a2a2a"
                strokeWidth={1.5}
              />
              {windowLines(b.h).map((y, wi) => (
                <line
                  key={wi}
                  x1={b.x + 15}
                  y1={y}
                  x2={b.x + b.w - 15}
                  y2={y}
                  stroke="#333"
                  strokeWidth={1}
                  opacity={0.6}
                />
              ))}
            </g>
          );
        })}
      </g>

      {/* Ground line */}
      <rect x={0} y={BASE_Y} width={W} height={H - BASE_Y} fill="#0b0b0b" />
      <line x1={0} y1={BASE_Y} x2={W} y2={BASE_Y} stroke="#202020" strokeWidth={1.5} />

      {/* Cracks running vertically through the whole frame */}
      {CRACKS.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="#000"
          strokeWidth={2 + seed(i) * 2}
          fill="none"
          opacity={0.55}
        />
      ))}

      {/* Vignette */}
      <rect width={W} height={H} fill="url(#fogTopV)" opacity={0.4} />
    </svg>
  );
};
