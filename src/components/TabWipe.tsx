import { forwardRef, useImperativeHandle, useRef } from "react";

export type TabWipeHandle = {
  play: (onCovered: () => void) => Promise<void>;
};

const FRAMES = 30;
const COVER_MS = 780;
const UNCOVER_MS = 680;
const COVER = "#2e1065";

const BLOBS = [
  { x: -0.04, y: -0.02, color: "#7c3aed", delay: 0, reach: 0.92, seed: 11 },
  { x: 1.04, y: 0.02, color: "#ff4fd8", delay: 0.03, reach: 0.78, seed: 23 },
  { x: 0.08, y: 1.05, color: "#5b21b6", delay: 0.02, reach: 0.86, seed: 37 },
  { x: 0.96, y: 1.02, color: "#d6ff4b", delay: 0.07, reach: 0.62, seed: 41 },
  { x: -0.06, y: 0.42, color: "#6d28d9", delay: 0.05, reach: 0.82, seed: 53 },
  { x: 1.06, y: 0.58, color: "#8b5cf6", delay: 0.04, reach: 0.8, seed: 67 },
  { x: 0.48, y: -0.08, color: "#ff4fd8", delay: 0.09, reach: 0.7, seed: 71 },
  { x: 0.42, y: 1.08, color: "#4c1d95", delay: 0.06, reach: 0.84, seed: 83 },
  { x: 0.28, y: 0.32, color: "#7c3aed", delay: 0.16, reach: 0.88, seed: 97 },
  { x: 0.74, y: 0.62, color: "#5b21b6", delay: 0.18, reach: 0.9, seed: 109 },
  { x: 0.18, y: 0.78, color: "#d6ff4b", delay: 0.14, reach: 0.48, seed: 127 },
  { x: 0.82, y: 0.28, color: "#ff4fd8", delay: 0.12, reach: 0.5, seed: 139 },
];

function noise(seed: number, index: number) {
  const value = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function drawTorn(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  seed: number,
  color: string,
) {
  const points = 34;
  ctx.beginPath();
  for (let index = 0; index <= points; index += 1) {
    const angle = (index / points) * Math.PI * 2 + noise(seed, 99) * 0.4;
    const tear = noise(seed, index);
    const bite = noise(seed + 7, index) > 0.72 ? 0.22 : 0;
    const distance = radius * (0.68 + tear * 0.42 - bite);
    const x = cx + Math.cos(angle) * distance;
    const y = cy + Math.sin(angle) * distance * (0.86 + noise(seed + 3, index) * 0.28);
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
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

  const span = Math.max(width, height);
  for (const blob of BLOBS) {
    const local = Math.max(0, (progress - blob.delay) / (0.84 - blob.delay));
    if (local <= 0) continue;
    const radius = span * blob.reach * local;
    drawTorn(ctx, blob.x * width, blob.y * height, radius, blob.seed, blob.color);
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
