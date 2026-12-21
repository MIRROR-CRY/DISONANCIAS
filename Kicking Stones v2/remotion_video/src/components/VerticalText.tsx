import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface WordTiming {
  text: string;
  start: number;
  end: number;
}

interface LyricLine {
  text: string;
  start: number;
  end: number;
  words?: WordTiming[];
}

interface Section {
  section: string;
  lines: LyricLine[];
}

interface VerticalTextProps {
  sections: Section[];
  fps?: number;
  wordByWord?: boolean;
}

const W = 1080;
const H = 1920;

export const VerticalText: React.FC<VerticalTextProps> = ({ sections, fps = 24, wordByWord = true }) => {
  const frame = useCurrentFrame();
  const time = frame / fps;

  const allLines: (LyricLine & { section: string })[] = [];
  sections.forEach((s) => s.lines.forEach((l) => allLines.push({ ...l, section: s.section })));

  const MIN_WORD_VISIBLE_S = 1.2; // minimum seconds the last word stays visible

  const currentLineIdx = allLines.findIndex((l) => {
    const words = l.words ?? [];
    const lastWordStart = words.length > 0 ? words[words.length - 1].start : l.start;
    const effectiveEnd = Math.max(l.end, lastWordStart + MIN_WORD_VISIBLE_S);
    return time >= l.start && time <= effectiveEnd;
  });
  const currentLine = allLines[currentLineIdx] ?? null;

  if (!currentLine) return null;

  const words = currentLine.words ?? currentLine.text.split(" ").map((w) => ({ text: w, start: currentLine.start, end: currentLine.end }));
  const lastWordStart = words.length > 0 ? words[words.length - 1].start : currentLine.start;
  const effectiveEnd = Math.max(currentLine.end, lastWordStart + MIN_WORD_VISIBLE_S);

  const lineProgress =
    effectiveEnd > currentLine.start
      ? (time - currentLine.start) / (effectiveEnd - currentLine.start)
      : 0;

  const opacity = interpolate(lineProgress, [0, 0.08, 0.85, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const riseY = interpolate(lineProgress, [0, 0.15], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isChorus = currentLine.section.toLowerCase().includes("chorus") || currentLine.section.toLowerCase().includes("coro");

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: W,
        height: H,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 80px",
      }}
    >
      {/* section label */}
      <div
        style={{
          position: "absolute",
          top: 140,
          fontSize: 22,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: "#666",
          fontFamily: "'Courier New', monospace",
          opacity: opacity * 0.8,
        }}
      >
        {currentLine.section}
      </div>

      <div
        style={{
          opacity,
          transform: `translateY(${riseY}px)`,
          textAlign: "center",
          fontFamily: "'Courier New', monospace",
          fontWeight: "bold",
          fontSize: isChorus ? 72 : 58,
          lineHeight: 1.25,
          color: isChorus ? "#e8e8e8" : "#d0d0d0",
          textShadow: isChorus
            ? "0 0 30px rgba(200,30,30,0.35), 0 0 60px rgba(0,150,150,0.15)"
            : "0 0 20px rgba(0,0,0,0.8)",
          maxWidth: 920,
        }}
      >
        {words.map((w, i) => {
          const wordActive = wordByWord ? time >= w.start : true;
          return (
            <span
              key={i}
              style={{
                opacity: wordActive ? 1 : 0.25,
                marginRight: 18,
                display: "inline-block",
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
