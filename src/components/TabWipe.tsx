import { forwardRef, useImperativeHandle, useRef } from "react";

export type TabWipeHandle = {
  play: (onCovered: () => void) => Promise<void>;
};

const FRAMES = 30;
const COVER_MS = 780;
const UNCOVER_MS = 680;
const COVER = "#2e1065";

type Edge = "left" | "right" | "top" | "bottom";

const SHEETS: { edge: Edge; color: string; delay: number; seed: number; reach: number }[] = [
  { edge: "left", color: "#6d28d9", delay: 0, seed: 11, reach: 1.08 },
  { edge: "right", color: "#5b21b6", delay: 0.03, seed: 23, reach: 1.05 },
  { edge: "top", color: "#7c3aed", delay: 0.02, seed: 37, reach: 1.02 },
  { edge: "bottom", color: "#4c1d95", delay: 0.05, seed: 41, reach: 1.06 },
  { edge: "left", color: "#ff4fd8", delay: 0.1, seed: 53, reach: 0.46 },
  { edge: "right", color: "#d6ff4b", delay: 0.12, seed: 67, reach: 0.4 },
  { edge: "top", color: "#8b5cf6", delay: 0.08, seed: 71, reach: 0.52 },
  { edge: "bottom", color: "#ff4fd8", delay: 0.14, seed: 83, reach: 0.38 },
];

function noise(seed: number, index: number) {
  const value = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function smoothNoise(seed: number, t: number) {
  const x = t * 6;
  const index = Math.floor(x);
  const frac = x - index;
  const blend = frac * frac * (3 - 2 * frac);
  return noise(seed, index) + (noise(seed, index + 1) - noise(seed, index)) * blend;
}

function tornOffset(seed: number, t: number, span: number) {
  const wave = (smoothNoise(seed, t) - 0.5) * span * 0.08;
  const swell = (smoothNoise(seed + 5, t * 0.42) - 0.5) * span * 0.045;
  const fiberIndex = Math.floor(t * 42);
  const fiberBlend = t * 42 - fiberIndex;
  const fiber =
    (noise(seed + 9, fiberIndex) * (1 - fiberBlend) + noise(seed + 9, fiberIndex + 1) * fiberBlend - 0.5) *
    span *
    0.012;
  const tearSlot = Math.floor(t * 11);
  const tear = noise(seed + 13, tearSlot) > 0.78 ? -span * (0.018 + noise(seed + 17, tearSlot) * 0.02) : 0;
  return wave + swell + fiber + tear;
}

function drawSheet(
  ctx: CanvasRenderingContext2D,
  edge: Edge,
  progress: number,
  seed: number,
  color: string,
  width: number,
  height: number,
) {
  const steps = 96;
  const points: [number, number][] = [];

  if (edge === "left" || edge === "right") {
    const lead = progress * width;
    for (let index = 0; index <= steps; index += 1) {
      const t = index / steps;
      const offset = tornOffset(seed, t, width);
      const x = edge === "left" ? lead + offset : width - lead + offset;
      points.push([x, t * height]);
    }
  } else {
    const lead = progress * height;
    for (let index = 0; index <= steps; index += 1) {
      const t = index / steps;
      const offset = tornOffset(seed, t, height);
      const y = edge === "top" ? lead + offset : height - lead + offset;
      points.push([t * width, y]);
    }
  }

  ctx.beginPath();
  if (edge === "left" || edge === "right") ctx.moveTo(edge === "left" ? 0 : width, 0);
  else ctx.moveTo(0, edge === "top" ? 0 : height);
  ctx.lineTo(points[0][0], points[0][1]);
  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index];
    const next = points[index + 1];
    ctx.quadraticCurveTo(current[0], current[1], (current[0] + next[0]) / 2, (current[1] + next[1]) / 2);
  }
  const last = points[points.length - 1];
  ctx.lineTo(last[0], last[1]);
  if (edge === "left" || edge === "right") ctx.lineTo(edge === "left" ? 0 : width, height);
  else ctx.lineTo(width, edge === "top" ? 0 : height);

  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawFrame(canvas: HTMLCanvasElement, frame: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  const progress = frame / (FRAMES - 1);
  ctx.clearRect(0, 0, width, height);
  if (frame <= 0) return;

  if (progress >= 0.84) {
    ctx.fillStyle = COVER;
    ctx.fillRect(0, 0, width, height);
    return;
  }

  for (const sheet of SHEETS) {
    const local = Math.max(0, (progress - sheet.delay) / (0.84 - sheet.delay));
    if (local <= 0) continue;
    drawSheet(ctx, sheet.edge, local * sheet.reach, sheet.seed, sheet.color, width, height);
  }
}

function resize(canvas: HTMLCanvasElement) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
}

function waitFrames(
  canvas: HTMLCanvasElement,
  from: number,
  to: number,
  duration: number,
) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const frame = Math.round(from + (to - from) * t);
      drawFrame(canvas, frame);
      if (t < 1) requestAnimationFrame(step);
      else resolve();
    };
    requestAnimationFrame(step);
  });
}

const TabWipe = forwardRef<TabWipeHandle>(function TabWipe(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => ({
    play(onCovered) {
      const canvas = canvasRef.current;
      if (!canvas) {
        onCovered();
        return Promise.resolve();
      }

      resize(canvas);
      canvas.classList.add("is-on");
      document.body.classList.add("wipe-lock");

      return waitFrames(canvas, 0, FRAMES - 1, COVER_MS)
        .then(() => {
          drawFrame(canvas, FRAMES - 1);
          onCovered();
          return new Promise((resolve) => window.setTimeout(resolve, 90));
        })
        .then(() => waitFrames(canvas, FRAMES - 1, 0, UNCOVER_MS))
        .finally(() => {
          const ctx = canvas.getContext("2d");
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
          canvas.classList.remove("is-on");
          document.body.classList.remove("wipe-lock");
        });
    },
  }));

  return <canvas ref={canvasRef} className="tab-wipe" aria-hidden="true" />;
});

export default TabWipe;
