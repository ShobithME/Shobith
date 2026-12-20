import { forwardRef, useImperativeHandle, useRef } from "react";

export type TabWipeHandle = {
  play: (onCovered: () => void) => Promise<void>;
};

const FRAMES = 36;
const COVER_MS = 980;
const UNCOVER_MS = 980;
const PURPLE = "#785bc9";
const PINK = "#e87acd";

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

function torn(seed: number, t: number, amplitude: number) {
  const lobe = (smoothNoise(seed, t * 2.4) - 0.48) * amplitude * 1.05;
  const curve = (smoothNoise(seed + 4, t * 5.6) - 0.5) * amplitude * 0.52;
  let bites = 0;
  for (let index = 0; index < 9; index += 1) {
    const center = 0.05 + hash(seed + 8, index) * 0.9;
    const span = 0.034 + hash(seed + 9, index) * 0.055;
    const distance = Math.abs(t - center);
    if (distance >= span) continue;
    const u = 1 - distance / span;
    const falloff = u * u * (3 - 2 * u);
    const depth = (hash(seed + 10, index) - 0.42) * amplitude * 0.78;
    bites += depth * falloff;
  }
  return lobe + curve + bites;
}

function reachEdges(value: number, target: number, spread: number) {
  const reach = Math.max(0, Math.min(1, (spread - 0.42) / 0.36));
  const eased = reach * reach * (3 - 2 * reach);
  return value + (target - value) * eased;
}

function topShape(width: number, height: number, grow: number, narrow: boolean) {
  const progress = Math.min(1, grow);
  const spread = progress ** 1.12;
  const drop = Math.max(0, (progress - 0.22) / 0.78) ** 1.72;
  const center = width * (narrow ? 0.4 : 0.33);
  const half = width * (0.16 + spread * 0.96);
  const topLeft = Math.max(-18, center - half * 1.28);
  const topRight = Math.min(width + 18, center + half * 1.24);
  const left = reachEdges(Math.max(-18, center - half * (0.74 + spread * 0.46)), -18, spread);
  const right = reachEdges(Math.min(width + 18, center + half * (0.8 + spread * 0.48)), width + 18, spread);
  const depth = height * (0.1 + drop * 1.18);
  const steps = narrow ? 36 : 56;
  const edge: [number, number][] = [];

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const x = right + (left - right) * t;
    const y = depth + torn(21, t + drop * 0.15, height * (narrow ? 0.068 : 0.074));
    edge.push([x, y]);
  }

  const sideSteps = 18;
  const rightSide: [number, number][] = [];
  const leftSide: [number, number][] = [];
  const rightBase = edge[0][1];
  const leftBase = edge[edge.length - 1][1];
  const sideAmp = width * 0.038;
  for (let index = 1; index < sideSteps; index += 1) {
    const t = index / sideSteps;
    const rightX = topRight + (right - topRight) * t + (smoothNoise(33, t * 2.6) - 0.5) * sideAmp * 2 + (smoothNoise(34, t * 6.2) - 0.5) * sideAmp;
    const leftX = left + (topLeft - left) * t + (smoothNoise(39, t * 2.6) - 0.5) * sideAmp * 2 + (smoothNoise(40, t * 6.2) - 0.5) * sideAmp;
    rightSide.push([spread > 0.55 ? Math.max(rightX, width + 8) : rightX, -12 + (rightBase + 12) * t]);
    leftSide.push([spread > 0.55 ? Math.min(leftX, -8) : leftX, leftBase * (1 - t) - 12 * t]);
  }

  return { left: topLeft, right: topRight, edge, rightSide, leftSide };
}

function bottomShape(width: number, height: number, grow: number, narrow: boolean) {
  const progress = Math.min(1, grow);
  const spread = progress ** 1.12;
  const drop = Math.max(0, (progress - 0.22) / 0.78) ** 1.72;
  const center = width * (narrow ? 0.6 : 0.7);
  const half = width * (0.17 + spread * 0.98);
  const baseLeft = Math.max(-18, center - half * 1.24);
  const baseRight = Math.min(width + 18, center + half * 1.28);
  const left = reachEdges(Math.max(-18, center - half * (0.76 + spread * 0.48)), -18, spread);
  const right = reachEdges(Math.min(width + 18, center + half * (0.72 + spread * 0.5)), width + 18, spread);
  const rise = height * (0.1 + drop * 1.18);
  const steps = narrow ? 36 : 56;
  const edge: [number, number][] = [];

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const x = left + (right - left) * t;
    const y = height - rise + torn(47, t + drop * 0.2, height * (narrow ? 0.068 : 0.074));
    edge.push([x, y]);
  }

  const sideSteps = 18;
  const leftSide: [number, number][] = [];
  const rightSide: [number, number][] = [];
  const leftBase = edge[0][1];
  const rightBase = edge[edge.length - 1][1];
  const sideAmp = width * 0.038;
  for (let index = 1; index < sideSteps; index += 1) {
    const t = index / sideSteps;
    const leftX = left + (baseLeft - left) * t + (smoothNoise(53, t * 2.6) - 0.5) * sideAmp * 2 + (smoothNoise(54, t * 6.2) - 0.5) * sideAmp;
    const rightX = baseRight + (right - baseRight) * t + (smoothNoise(59, t * 2.6) - 0.5) * sideAmp * 2 + (smoothNoise(60, t * 6.2) - 0.5) * sideAmp;
    leftSide.push([spread > 0.55 ? Math.min(leftX, -8) : leftX, leftBase + (height + 12 - leftBase) * t]);
    rightSide.push([spread > 0.55 ? Math.max(rightX, width + 8) : rightX, height + 12 - (height + 12 - rightBase) * t]);
  }

  return { left: baseLeft, right: baseRight, edge, leftSide, rightSide };
}

function fillTop(ctx: CanvasRenderingContext2D, shape: ReturnType<typeof topShape>) {
  ctx.beginPath();
  ctx.moveTo(shape.left, -12);
  ctx.lineTo(shape.right, -12);
  for (const [x, y] of shape.rightSide) ctx.lineTo(x, y);
  for (const [x, y] of shape.edge) ctx.lineTo(x, y);
  for (const [x, y] of shape.leftSide) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

function fillBottom(ctx: CanvasRenderingContext2D, height: number, shape: ReturnType<typeof bottomShape>) {
  ctx.beginPath();
  ctx.moveTo(shape.left, height + 12);
  ctx.lineTo(shape.right, height + 12);
  for (const [x, y] of shape.rightSide) ctx.lineTo(x, y);
  for (let index = shape.edge.length - 1; index >= 0; index -= 1) {
    ctx.lineTo(shape.edge[index][0], shape.edge[index][1]);
  }
  for (const [x, y] of shape.leftSide) ctx.lineTo(x, y);
  ctx.closePath();
  ctx.fill();
}

function edgeY(edge: [number, number][], x: number) {
  const points = edge[0][0] <= edge[edge.length - 1][0] ? edge : [...edge].reverse();
  if (x < points[0][0] - 1 || x > points[points.length - 1][0] + 1) return null;
  for (let index = 1; index < points.length; index += 1) {
    const [x0, y0] = points[index - 1];
    const [x1, y1] = points[index];
    if (x > x1) continue;
    const span = x1 - x0;
    const t = span === 0 ? 0 : (x - x0) / span;
    return y0 + (y1 - y0) * t;
  }
  return points[points.length - 1][1];
}

function sealMeeting(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  top: ReturnType<typeof topShape>,
  bottom: ReturnType<typeof bottomShape>,
) {
  const limit = height * 0.2;
  const samples = Math.max(64, Math.floor(width / 6));
  let upper: [number, number][] = [];
  let lower: [number, number][] = [];

  const flush = () => {
    const span = upper.length > 1 ? upper[upper.length - 1][0] - upper[0][0] : 0;
    if (upper.length < 2 || span < width * 0.22) {
      upper = [];
      lower = [];
      return;
    }
    ctx.beginPath();
    ctx.moveTo(upper[0][0], upper[0][1]);
    for (const [x, y] of upper) ctx.lineTo(x, y);
    for (let index = lower.length - 1; index >= 0; index -= 1) ctx.lineTo(lower[index][0], lower[index][1]);
    ctx.closePath();
    ctx.fill();
    upper = [];
    lower = [];
  };

  for (let index = 0; index <= samples; index += 1) {
    const x = (index / samples) * width;
    const topY = edgeY(top.edge, x);
    const bottomY = edgeY(bottom.edge, x);
    if (topY == null || bottomY == null || bottomY - topY > limit) {
      flush();
      continue;
    }
    upper.push([x, Math.min(topY, bottomY) - 3]);
    lower.push([x, Math.max(topY, bottomY) + 3]);
  }
  flush();
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  narrow: boolean,
) {
  ctx.fillStyle = PURPLE;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = PINK;
  const bottom = bottomShape(width, height, progress, narrow);
  const top = topShape(width, height, progress, narrow);
  fillBottom(ctx, height, bottom);
  fillTop(ctx, top);
  if (progress > 0.52) sealMeeting(ctx, width, height, top, bottom);
  if (progress >= 0.66) {
    ctx.fillStyle = PINK;
    ctx.fillRect(0, 0, width, height);
  }
}

function revealEdge(width: number, height: number, seed: number, narrow: boolean, base: number) {
  const steps = narrow ? 88 : 140;
  const edge: [number, number][] = [];
  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const y = height * base + torn(seed, t, height * (narrow ? 0.1 : 0.12));
    edge.push([t * width, y]);
  }
  return edge;
}

function drawUncover(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  narrow: boolean,
) {
  if (progress <= 0.015) {
    ctx.fillStyle = PINK;
    ctx.fillRect(0, 0, width, height);
    return;
  }

  const pull = ease((progress - 0.015) / 0.985);
  const seam = revealEdge(width, height, 21, narrow, 0.5);
  const overlap = height * 0.045;
  const topEdge = seam.map(([x, y]) => [x, y + overlap - pull * height * 0.78] as [number, number]);
  const bottomEdge = seam.map(([x, y]) => [x, y - overlap + pull * height * 0.78] as [number, number]);

  ctx.fillStyle = PINK;
  ctx.beginPath();
  ctx.moveTo(-8, height + 8);
  ctx.lineTo(width + 8, height + 8);
  for (let index = bottomEdge.length - 1; index >= 0; index -= 1) ctx.lineTo(bottomEdge[index][0], bottomEdge[index][1]);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-8, -8);
  ctx.lineTo(width + 8, -8);
  for (let index = topEdge.length - 1; index >= 0; index -= 1) ctx.lineTo(topEdge[index][0], topEdge[index][1]);
  ctx.closePath();
  ctx.fill();
}

function drawFrame(canvas: HTMLCanvasElement, frame: number, phase: "cover" | "uncover") {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const width = canvas.width;
  const height = canvas.height;
  const narrow = window.innerWidth < 700;
  const progress = frame / (FRAMES - 1);
  ctx.clearRect(0, 0, width, height);
  if (phase === "cover") {
    if (frame <= 0) return;
    drawCover(ctx, width, height, Math.min(1, progress), narrow);
    return;
  }
  if (progress >= 0.99) return;
  drawUncover(ctx, width, height, progress, narrow);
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
          return new Promise((resolve) => window.setTimeout(resolve, 60));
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
