import React from "react";
import { Composition, useCurrentFrame, Audio, staticFile } from "remotion";
import { AbstractArchitecture } from "./components/AbstractArchitecture";
import { RuinsText } from "./components/RuinsText";
import { CracksLayer } from "./components/CracksLayer";
import { VerticalBackground } from "./components/VerticalBackground";
import { VerticalText } from "./components/VerticalText";
import { PhotoBackground } from "./components/PhotoBackground";
import { VideoBackground } from "./components/VideoBackground";
import lyricsData from "./data/lyrics_timing.json";
import lyricsDataEs from "./data/lyrics_timing_es.json";

const VIDEO_FPS = 24;
const VIDEO_WIDTH = 1920;
const VIDEO_HEIGHT = 1080;

const VERTICAL_WIDTH = 1080;
const VERTICAL_HEIGHT = 1920;

// Derive video duration from last lyric line
const lastSection = lyricsData[lyricsData.length - 1];
const lastLine = lastSection.lines[lastSection.lines.length - 1];
const VIDEO_DURATION_S = lastLine ? Math.ceil(lastLine.end) + 3 : 140;
const VIDEO_DURATION_FRAMES = VIDEO_DURATION_S * VIDEO_FPS;

export const KickingStonesVideo: React.FC = () => {
  return (
    <>
      <Composition
        id="KickingStones"
        component={KickingStonesComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="KickingStonesVertical"
        component={KickingStonesVerticalComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VERTICAL_WIDTH}
        height={VERTICAL_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="KickingStonesVerticalPhotos"
        component={KickingStonesVerticalPhotosComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VERTICAL_WIDTH}
        height={VERTICAL_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="KickingStonesVerticalVideo"
        component={KickingStonesVerticalVideoComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VERTICAL_WIDTH}
        height={VERTICAL_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="KickingStonesLyricsGreenScreen"
        component={KickingStonesLyricsGreenScreenComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VERTICAL_WIDTH}
        height={VERTICAL_HEIGHT}
        defaultProps={{}}
      />
      <Composition
        id="KickingStonesLyricsGreenScreenEs"
        component={KickingStonesLyricsGreenScreenEsComposition}
        durationInFrames={VIDEO_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VERTICAL_WIDTH}
        height={VERTICAL_HEIGHT}
        defaultProps={{}}
      />
    </>
  );
};

const KickingStonesComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const time = frame / VIDEO_FPS;

  // Slow breathing energy for background
  const energyLevel = Math.sin(time * 0.8) * 0.4 + 0.6;

  return (
    <div
      style={{
        position: "relative",
        width: VIDEO_WIDTH,
        height: VIDEO_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* Audio track */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* Brutalist concrete background */}
      <AbstractArchitecture energyLevel={energyLevel} opacity={0.45} />

      {/* Decay/cracks overlay */}
      <CracksLayer opacity={0.5} />

      {/* Lyrics — word by word, ruins style */}
      <RuinsText sections={lyricsData as any} fps={VIDEO_FPS} />

      {/* Vignette — cold, dark edges */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.75) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

const KickingStonesVerticalComposition: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: VERTICAL_WIDTH,
        height: VERTICAL_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#0a0a0a",
      }}
    >
      {/* Audio track — full song */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* Vertical brutalist skyline + cracks, native to 1080x1920 */}
      <VerticalBackground opacity={0.5} />

      {/* Lyrics — centered, big, readable on a phone */}
      <VerticalText sections={lyricsData as any} fps={VIDEO_FPS} />

      {/* Vignette */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.8) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

const KickingStonesVerticalPhotosComposition: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: VERTICAL_WIDTH,
        height: VERTICAL_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#000",
      }}
    >
      {/* Audio track — full song */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* Real location photos, darkened, slow-panning, cycling through the song */}
      <PhotoBackground fps={VIDEO_FPS} totalDurationS={VIDEO_DURATION_S} />

      {/* Lyrics — centered, big, readable on a phone */}
      <VerticalText sections={lyricsData as any} fps={VIDEO_FPS} />

      {/* Extra vignette on top of the photo darkening */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

const KickingStonesLyricsGreenScreenComposition: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: VERTICAL_WIDTH,
        height: VERTICAL_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#00FF00",
      }}
    >
      {/* Audio track — full song, for syncing in the external editor */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* Lyrics only — chroma key green background, no photos/vignette */}
      <VerticalText sections={lyricsData as any} fps={VIDEO_FPS} />
    </div>
  );
};

const KickingStonesLyricsGreenScreenEsComposition: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: VERTICAL_WIDTH,
        height: VERTICAL_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#00FF00",
      }}
    >
      {/* Audio track — full song, for syncing in the external editor */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* Spanish lyrics — chroma key green background, no photos/vignette */}
      <VerticalText sections={lyricsDataEs as any} fps={VIDEO_FPS} wordByWord={false} />
    </div>
  );
};

const KickingStonesVerticalVideoComposition: React.FC = () => {
  return (
    <div
      style={{
        position: "relative",
        width: VERTICAL_WIDTH,
        height: VERTICAL_HEIGHT,
        overflow: "hidden",
        backgroundColor: "#000",
      }}
    >
      {/* Audio track — full song */}
      <Audio src={staticFile("KickingStonesv5.mp3")} />

      {/* User-provided video background, looped, darkened to match photo composition */}
      <VideoBackground src="videoclip_background.mp4" />

      {/* Lyrics — centered, big, readable on a phone */}
      <VerticalText sections={lyricsData as any} fps={VIDEO_FPS} />

      {/* Extra vignette on top of the video darkening */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.45) 100%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
