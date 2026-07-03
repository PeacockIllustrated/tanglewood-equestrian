"use client";

import { motion, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/*
  The Tanglewood horse mark, inlined from brand/logos/twe-icon.svg so its
  paths can animate. Two paths are the orange mane strokes; the rest are the
  body. Colours are passed in so the same mark can render cream-over-photo in
  the hero or in the brand greys elsewhere.

  On load each path draws itself (an outline stroke whose length animates in),
  then the fill fades up as the stroke fades out, so the shapes land cleanly
  rather than lingering as a wireframe. Under reduced motion the mark simply
  appears, fully filled.
*/
const VIEWBOX = "0 0 266.82 220.55";

type MarkColor = "orange" | "body";

const PATHS: { d: string; color: MarkColor }[] = [
  { color: "body", d: "M12.24,217.23c20.65-.91,32.11-14.1,37.54-34.94,2.63-10.09,5.12-20.22,7.31-30.41,1.89-8.78,5.25-16.95,10.25-24.26,4.11-6.01,12.38-9.76,19.46-11.94,0,.92-1.26,1.96-1.75,2.38-11.89,10.29-17.82,20.52-19.45,34.89-1.37,12.09-1.62,24.29-4.02,36.3-5.34,26.7-28.32,37.31-49.34,27.99Z" },
  { color: "orange", d: "M64.23,119.11c1.17-4.68,3.9-9.72,5.4-11.56,12.52-15.29,29-22.08,48.43-22.6,11.02-.3,21.87,1.27,32.73,2.76,9.18,1.26,18.3,2.11,27.51.29,9.68-1.92,17.11-6.9,21.87-15.75,1.34,6.74-3.1,14.42-11.43,18.6-10.7,5.38-19.76,5.14-31.49,4.62-15.12-.66-27.25-3.89-42.4-2.74-11.38.86-27.65,6.29-36.95,13.62-3.38,2.66-10.36,9.55-13.67,12.75Z" },
  { color: "orange", d: "M0,191.43c13.5.81,19.92-3.2,25.99-13.65,6.47-11.13,12.02-22.75,17.11-34.54,6.35-14.71,27.17-29.48,42.04-28.32-6.77,2.67-12.84,4.83-18.02,9.01-11.87,9.59-18.07,22.4-21.85,36.7-2,7.56-3.39,15.28-6.32,22.57-6.66,16.58-24.51,20.01-38.95,8.23Z" },
  { color: "body", d: "M251.57,38.18c-5.8,5.25-12.71,5.48-19.72,4.55-5.5-.73-10.91-2.12-16.4-3.01-5.28-.86-10.6-1.47-16.46-2.26,4.78-5.48,21.68-4.01,26.99-.68-12.97-8.13-26.85-8.49-36.29-9.46,9.68-2.34,16.21-1.76,25.31,2.15,4.62,1.99,9.1,4.31,13.75,6.22,7.3,2.99,14.91,3.85,22.83,2.5Z" },
  { color: "body", d: "M179.3,51.28c-2.55-3.38-5.88-6.02-7.01-10.5-.46-1.81-2.3-3.76-4.98-4.01,3.42,10.69-3.25,15.29-25.64,17.16,9.61,3.92,17.35,2.26,25.28-2.68,3.18-1.98,6.87.35,8.77,3.11,2.84,4.13,4.11,8.07,4.23,13.2.1,4-.76,10.07-3.56,12.3-.19.17-.38.32-.58.46.84-.35,1.51-.83,1.85-1.07,9.06-6.33,9.44-17.65,1.64-27.98Z" },
  { color: "body", d: "M145.8,31.4c-7.22,5.41-16.32,10.57-23.69,16.16,1,.85,2.4-.61,4.7,2.77.61.9.8,2.57-1.12,1.74-3.61-1.56-3.01-.2-3.42,1.48-.53,2.14.27,4.16,1.96,5.49,1.35,1.06,2.88,1.77,4.24-.07,2.6-3.54,6.06-4.72,11.11-4.61-4.07,2.33-6.79,4.66-8.75,8.21-1.38,2.49-4.14.83-6.23.3-4.12-1.05-5.19-4.69-5.82-8.63-.58-3.69-.02-6.54,3.15-8.98,9.01-6.95,24.88-16.59,28.67-22.55,1.9-2.99,3.36-3.09,8.09-1.82" },
  { color: "body", d: "M238.26,24.28c-6.7,4.06-12.23,3.07-17.8,1.67-6.73-1.69-13.05-4.68-19.93-5.97-6.06-1.14-11.71-.85-16.78,3.07-2.01-5.3-.1-8.9,5.41-10.29,6.43-1.62,12.38.31,18.19,2.76,9.53,4,18.69,9.13,30.91,8.75Z" },
  { color: "body", d: "M178.28,16.54c-4.15-7.24-13.68-9.55-20.48-11.15,1.85,5.36,9.18,8.92,13,11.39-3.38,2.1-20.38,3.21-26.73,1.53,5.91-.89,10.71-3.28,16.45-3.78-3.27-4.3-7.23-8.42-7.24-14.52,5.81,3.98,12.27,3.77,18.18,5.54,5.99,1.8,7.41,3.97,6.82,11Z" },
  { color: "body", d: "M266.82,67.5c-7.08,3.32-13.76,1.52-20.19-1.43-5.04-2.32-9.81-5.23-14.79-7.69-4.8-2.37-9.71-4.51-15.08-6.98,6.17-3.84,21.9,2.52,26,7.26-10.01-11.57-27.51-20.32-37-20.32,17.02,0,21.1,3.7,28.64,10.11,3.84,3.25,7.43,6.79,11.32,9.98,6.1,5,13.13,8.06,21.1,9.08Z" },
  { color: "body", d: "M226.57,54.4c-.74,0-1.65-.12-2.37,0,9.97,1.65,19.8,22.36,19.8,37.93s-6.68,37.65-16.65,39.3c.72.12,1.2,0,1.94,0,11,0,20.3-22.66,20.3-39.35s-12.02-37.89-23.02-37.89Z" },
];

export function HorseMark({
  className,
  animate = false,
  baseDelay = 0,
  orangeColor = "#E65B2A",
  bodyColor = "#F5EFE6",
  title,
}: {
  className?: string;
  animate?: boolean;
  baseDelay?: number;
  orangeColor?: string;
  bodyColor?: string;
  title?: string;
}) {
  const reduceMotion = useReducedMotion();
  const drawing = animate && !reduceMotion;

  return (
    <svg
      viewBox={VIEWBOX}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
    >
      {PATHS.map((p, i) => {
        const colour = p.color === "orange" ? orangeColor : bodyColor;
        if (!drawing) {
          return <path key={i} d={p.d} fill={colour} fillRule="evenodd" />;
        }
        const delay = baseDelay + i * 0.09;
        return (
          <motion.path
            key={i}
            d={p.d}
            fill={colour}
            fillRule="evenodd"
            stroke={colour}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, fillOpacity: 0, strokeOpacity: 1 }}
            animate={{ pathLength: 1, fillOpacity: 1, strokeOpacity: 0 }}
            transition={{
              pathLength: { duration: 1.0, delay, ease: EASE },
              fillOpacity: { duration: 0.55, delay: delay + 0.7 },
              strokeOpacity: { duration: 0.5, delay: delay + 0.85 },
            }}
          />
        );
      })}
    </svg>
  );
}
