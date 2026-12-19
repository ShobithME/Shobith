import { CSSProperties } from "react";
import type { ThemeWave } from "../hooks/useTheme";

const COLORS = ["red", "blue", "green"] as const;
const EDGE_TILES = 120;
const TRACK_ROWS = 3;
const TOTAL_TILES = EDGE_TILES * TRACK_ROWS * 4;

type LegoFrameProps = {
  wave: ThemeWave;
};

function Tile({
  color,
  waveIndex,
}: {
  color: (typeof COLORS)[number];
  waveIndex: number;
}) {
  return (
    <span
      className={`lego-tile ${color}`}
      style={
        {
          "--wave-delay": `${Math.round((waveIndex / TOTAL_TILES) * 1100)}ms`,
        } as CSSProperties
      }
    />
  );
}

function Edge({
  edge,
  startIndex,
}: {
  edge: "top" | "right" | "bottom" | "left";
  startIndex: number;
}) {
  const tiles = [];

  for (let row = 0; row < TRACK_ROWS; row += 1) {
    for (let i = 0; i < EDGE_TILES; i += 1) {
      const color = COLORS[i % COLORS.length];
      tiles.push(
        <Tile
          key={`${edge}-${row}-${i}`}
          color={color}
          waveIndex={startIndex + row * EDGE_TILES + i}
        />,
      );
    }
  }

  return (
    <div className={`lego-edge lego-edge-${edge}`} aria-hidden="true">
      <div className="lego-track">{tiles}</div>
    </div>
  );
}

export default function LegoFrame({ wave }: LegoFrameProps) {
  return (
    <div className={wave ? `lego-frame is-waving ${wave}` : "lego-frame"} aria-hidden="true">
      <Edge edge="top" startIndex={0} />
      <Edge edge="right" startIndex={EDGE_TILES * TRACK_ROWS} />
      <Edge edge="bottom" startIndex={EDGE_TILES * TRACK_ROWS * 2} />
      <Edge edge="left" startIndex={EDGE_TILES * TRACK_ROWS * 3} />
    </div>
  );
}
