import React from "react";
import { OffthreadVideo, staticFile } from "remotion";

interface Props {
  src: string;
  muted?: boolean;
}

export const VideoBackground: React.FC<Props> = ({ src, muted = true }) => {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden" }}>
      <OffthreadVideo
        src={staticFile(src)}
        muted={muted}
        loop
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* Darken + desaturate, matching the photo composition's look */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#050505",
          opacity: 0.55,
          mixBlendMode: "multiply",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backdropFilter: "saturate(0.25) contrast(0.9) brightness(0.8)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
};
