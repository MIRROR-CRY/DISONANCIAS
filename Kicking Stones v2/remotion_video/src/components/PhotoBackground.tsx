import React from "react";
import { useCurrentFrame, Img, staticFile, interpolate } from "remotion";

// Solo-traveler narrative order: transit -> arrival -> food stop -> exploring architecture -> atmospheric close
const PHOTOS = [
  "locations/location_ref_01.jpeg",
  "locations/location_ref_02.jpeg",
  "locations/location_ref_03.jpg",
  "locations/location_ref_04.jpg",
  "locations/location_ref_05.jpg",
  "locations/location_ref_06.jpg",
  "locations/location_ref_07.jpg",
  "locations/location_ref_08.jpg",
  "locations/location_ref_09.jpg",
  "locations/location_ref_10.jpg",
  "locations/location_ref_11.jpg",
  "locations/location_ref_12.jpg",
  "locations/location_ref_13.jpg",
  "locations/location_ref_14.jpg",
  "locations/location_ref_15.jpg",
  "locations/location_ref_16.jpg",
  "locations/location_ref_17.jpg",
  "locations/location_ref_18.jpg",
  "locations/location_ref_19.png",
  "locations/location_ref_20.jpg",
];

interface Props {
  fps?: number;
  totalDurationS: number;
}

export const PhotoBackground: React.FC<Props> = ({ fps = 24, totalDurationS }) => {
  const frame = useCurrentFrame();
  const time = frame / fps;

  // Each photo appears exactly once, spread evenly across the full song.
  const segmentDuration = totalDurationS / PHOTOS.length;
  const idx = Math.min(PHOTOS.length - 1, Math.floor(time / segmentDuration));
  const nextIdx = Math.min(PHOTOS.length - 1, idx + 1);
  const localT = (time - idx * segmentDuration) / segmentDuration;

  // crossfade over the last 15% of each segment
  const crossfadeStart = 0.97;
  const fadeOpacity =
    localT > crossfadeStart
      ? interpolate(localT, [crossfadeStart, 1], [0, 1], { extrapolateRight: "clamp" })
      : 0;

  // slow zoom (Ken Burns) per photo
  const scale = interpolate(localT, [0, 1], [1.02, 1.12], { extrapolateRight: "clamp" });
  const nextScale = interpolate(0, [0, 1], [1.02, 1.12]);

  return (
    <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          transform: `scale(${scale})`,
        }}
      >
        <Img
          src={staticFile(PHOTOS[idx])}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>

      {fadeOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: fadeOpacity,
            transform: `scale(${nextScale})`,
          }}
        >
          <Img
            src={staticFile(PHOTOS[nextIdx])}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        </div>
      )}

      {/* Light darken + slight desaturate, photos stay clearly visible */}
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
