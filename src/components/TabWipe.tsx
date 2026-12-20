import { forwardRef, useImperativeHandle, useRef } from "react";

export type TabWipeHandle = {
  play: (onCovered: () => void) => Promise<void>;
};

const FRAMES = 34;
const COVER_MS = 720;
const UNCOVER_MS = 980;
const PAPER = "#8b5cf6";
const PAPER_DEEP = "#5b21b6";
const FIBER = "#f3ead7";

function hash(seed: number, index: number) {
  const value = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

function ease(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
}

function smoothNoise(seed: number, x: number) {
  const left = Math.floor(x);
  const t = x - left;
  const blend = t * t * (3 - 2 * t);
  return hash(seed, left) * (1 - blend) + hash(seed, left + 1) * blend;
}

function tearPoints(width: number, height: number, seed: number, narrow: boolean) {
  const steps = Math.max(narrow ? 56 : 80, Math.round(width / (narrow ? 5 : 10)));
  const startY = height * (narrow ? 0.41 : 0.33);
  const endY = height * (narrow ? 0.59 : 0.67);
  const points: [number, number][] = [];

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const x = t * width;
    const wander = (smoothNoise(seed, t * 5.1) - 0.5) * height * (narrow ? 0.032 : 0.046);
    const chunk = (smoothNoise(seed + 4, t * 13) - 0.5) * height * 0.022;
    const rough = (hash(seed + 7, index) - 0.5) * height * 0.01;
    const nick = hash(seed + 9, Math.floor(index / 3)) > 0.8 ? (hash(seed + 10, index) - 0.5) * height * 0.024 : 0;
    points.push([x, startY + (endY - startY) * t + wander + chunk + rough + nick]);
  }
  return points;
}

function offsetEdge(edge: [number, number][], amount: number, seed: number) {
  return edge.map(([x, y], index) => {
    const prev = edge[Math.max(0, index - 1)];
    const next = edge[Math.min(edge.length - 1, index + 1)];
    const dx = next[0] - prev[0];
    const dy = next[1] - prev[1];
    const length = Math.hypot(dx, dy) || 1;
    const ragged = amount * (0.72 + smoothNoise(seed, index / 2.4) * 0.5);
    return [x - (dy / length) * ragged, y + (dx / length) * ragged] as [number, number];
  });
}

function fillPiece(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  edge: [number, number][],
  side: "top" | "bottom",
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  if (side === "top") {
    ctx.moveTo(-width, -height);
    ctx.lineTo(width * 2, -height);
    for (let index = edge.length - 1; index >= 0; index -= 1) ctx.lineTo(edge[index][0], edge[index][1]);
  } else {
    ctx.moveTo(-width, height * 2);
    ctx.lineTo(width * 2, height * 2);
    for (let index = edge.length - 1; index >= 0; index -= 1) ctx.lineTo(edge[index][0], edge[index][1]);
  }
  ctx.closePath();
  ctx.fill();
}

function drawFiberBorder(
  ctx: CanvasRenderingContext2D,
  edge: [number, number][],
  side: "top" | "bottom",
  seed: number,
  unit: number,
) {
  const outward = side === "top" ? 1 : -1;
  const rim = offsetEdge(edge, outward * 11 * unit, seed);
  ctx.fillStyle = FIBER;
  ctx.beginPath();
  edge.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  for (let index = rim.length - 1; index >= 0; index -= 1) ctx.lineTo(rim[index][0], rim[index][1]);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = FIBER;
  ctx.lineCap = "round";
  for (let index = 1; index < edge.length - 1; index += 1) {
    if (hash(seed + 11, index) < 0.22) continue;
    const [x, y] = edge[index];
    const length = (7 + hash(seed + 12, index) * 16) * unit;
    const tilt = (hash(seed + 13, index) - 0.5) * 1.2;
    ctx.lineWidth = Math.max(0.8, (0.7 + hash(seed + 14, index)) * unit);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(tilt) * length * 0.45, y + outward * length);
    ctx.stroke();
  }
}

function drawLayer(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  edge: [number, number][],
  side: "top" | "bottom",
  unit: number,
  seed: number,
) {
  const shift = side === "top" ? 14 * unit : -14 * unit;
  const under = edge.map(([x, y]) => [x - 8 * unit, y + shift] as [number, number]);
  fillPiece(ctx, width, height, under, side, PAPER_DEEP);
  drawFiberBorder(ctx, under, side, seed + 20, unit);
  fillPiece(ctx, width, height, edge, side, PAPER);
  drawFiberBorder(ctx, edge, side, seed, unit);
}

function shifted(tear: [number, number][], topShift: number, bottomShift: number) {
  return {
    top: tear.map(([x, y]) => [x, y - topShift] as [number, number]),
    bottom: tear.map(([x, y]) => [x, y + bottomShift] as [number, number]),
  };
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  tear: [number, number][],
  unit: number,
) {
  const closed = ease(progress);
  const travel = height * 0.58;
  const edges = shifted(tear, travel * (1 - closed), travel * (1 - closed));
  drawLayer(ctx, width, height, edges.bottom, "bottom", unit, 31);
  drawLayer(ctx, width, height, edges.top, "top", unit, 19);
}

function drawUncover(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  tear: [number, number][],
  unit: number,
  narrow: boolean,
) {
  const travel = Math.min(1, progress / 0.42);
  const tip = ease(travel) * width;
  const openSpan = height * (narrow ? 0.16 : 0.12);
  const open = progress < 0.42 ? ease(progress / 0.42) * openSpan : openSpan;
  const pull = progress < 0.5 ? 0 : ease((progress - 0.5) / 0.5) * height * 0.64;
  const top: [number, number][] = [];
  const bottom: [number, number][] = [];
  const finished = tip >= width - 1;

  for (const [x, y] of tear) {
    const behind = x <= tip ? 1 : 0;
    const lip = x <= tip ? Math.min(1, (tip - x) / Math.max(width * 0.12, 1)) : 0;
    const gap = finished ? open + pull : behind * (open * (0.25 + 0.75 * lip) + pull);
    top.push([x, y - gap]);
    bottom.push([x, y + gap]);
  }

  drawLayer(ctx, width, height, bottom, "bottom", unit, 31);
  drawLayer(ctx, width, height, top, "top", unit, 19);

  if (!finished) {
    const y = tear[Math.min(tear.length - 1, Math.round((tip / width) * (tear.length - 1)))]?.[1] ?? height * 0.5;
    ctx.strokeStyle = FIBER;
    ctx.lineWidth = Math.max(2, 2.6 * unit);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(tip - 8 * unit, y - 10 * unit);
    ctx.lineTo(tip + 12 * unit, y);
    ctx.lineTo(tip - 6 * unit, y + 11 * unit);
    ctx.stroke();
  }
}

function drawFrame(canvas: HTMLCanvasElement, frame: number, phase: "cover" | "uncover") {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  const unit = width / Math.max(window.innerWidth, 1);
  const narrow = window.innerWidth < 700;
  const progress = frame / (FRAMES - 1);
  const tear = tearPoints(width, height, 17, narrow);
  ctx.clearRect(0, 0, width, height);
  if (phase === "cover") {
    if (frame <= 0) return;
    drawCover(ctx, width, height, Math.min(1, progress), tear, unit);
    return;
  }
  if (progress >= 0.99) return;
  drawUncover(ctx, width, height, progress, tear, unit, narrow);
}

function resize(canvas: HTMLCanvasElement) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
}

function waitFrames(
  canvas: HTMLCanvasElement,
  phase: "cover" | "uncover",
  from: number,
  to: number,
  duration: number,
) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const frame = Math.round(from + (to - from) * t);
      drawFrame(canvas, frame, phase);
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
      const nav = document.querySelector(".nav");
      if (nav instanceof HTMLElement) {
        document.documentElement.style.setProperty("--nav-lock-height", `${nav.offsetHeight}px`);
      }
      canvas.classList.add("is-on");
      document.body.classList.add("wipe-lock");

      return waitFrames(canvas, "cover", 0, FRAMES - 1, COVER_MS)
        .then(() => {
          drawFrame(canvas, FRAMES - 1, "cover");
          onCovered();
          return new Promise((resolve) => window.setTimeout(resolve, 80));
        })
        .then(() => waitFrames(canvas, "uncover", 0, FRAMES - 1, UNCOVER_MS))
        .finally(() => {
          const ctx = canvas.getContext("2d");
          ctx?.clearRect(0, 0, canvas.width, canvas.height);
          canvas.classList.remove("is-on");
          document.body.classList.remove("wipe-lock");
          document.documentElement.style.removeProperty("--nav-lock-height");
        });
    },
  }));

  return <canvas ref={canvasRef} className="tab-wipe" aria-hidden="true" />;
});

export default TabWipe;
