function Katana() {
  return (
    <g className="katana">
      <path className="katana-blade" d="M16 -1 C32 -8 46 -20 56 -36" />
      <path className="katana-edge" d="M18 2 C33 -4 45 -15 54 -30" />
      <ellipse className="katana-guard" cx="14" cy="1" rx="4" ry="6" />
      <path className="katana-handle" d="M12 2 L-10 9" />
      <path className="katana-wrap" d="M8 3 L4 5 M2 5 L-2 7 M-4 7 L-8 9" />
      <circle className="katana-pommel" cx="-11" cy="9.4" r="2.1" />
    </g>
  );
}

function Samurai({ side }: { side: "left" | "right" }) {
  const alt = side === "right" ? " is-alt" : "";
  return (
    <g className={`samurai samurai-${side}`}>
      <ellipse className="samurai-shadow" cx="0" cy="78" rx="34" ry="5" />
      <path className={`samurai-sandal${alt}`} d="M-18 70 H-6 L-4 76 H-20 Z" />
      <path className={`samurai-sandal${alt}`} d="M6 70 H18 L20 76 H4 Z" />
      <path className={`samurai-greave${alt}`} d="M-17 52 H-7 L-6 70 H-18 Z" />
      <path className={`samurai-greave${alt}`} d="M7 52 H17 L18 70 H6 Z" />
      <path className="samurai-lace" d="M-16 58 H-8 M-16 64 H-8 M8 58 H16 M8 64 H16" />
      <path className={`samurai-hakama${alt}`} d="M-22 34 H22 L26 56 H-26 Z" />
      <path className={`samurai-thigh${alt}`} d="M-20 36 H-4 L-3 50 H-21 Z" />
      <path className={`samurai-thigh${alt}`} d="M4 36 H20 L21 50 H3 Z" />
      <path className="samurai-lace" d="M-18 42 H-6 M6 42 H18" />
      <path className={`samurai-cuirass${alt}`} d="M-20 8 H20 L22 36 H-22 Z" />
      <path className={`samurai-plate${alt}`} d="M-16 12 H16 V18 H-16 Z" />
      <path className={`samurai-plate${alt}`} d="M-17 20 H17 V26 H-17 Z" />
      <path className="samurai-lace" d="M-14 15 H14 M-15 23 H15" />
      <path className="samurai-sash" d="M-22 30 H22" />
      <path className={`samurai-scabbard${alt}`} d="M-24 28 C-30 34 -34 46 -32 58" />
      <path className="samurai-cord" d="M-26 30 L-20 34" />
      <path className={`samurai-sode${alt}`} d="M-28 6 H-16 L-14 24 H-30 Z" />
      <path className={`samurai-sode${alt}`} d="M16 6 H28 L30 24 H14 Z" />
      <path className="samurai-lace" d="M-27 12 H-17 M17 12 H27 M-28 18 H-16 M16 18 H28" />
      <path className={`samurai-kote${alt}`} d="M18 16 L30 22 L26 30 L16 24 Z" />
      <path className={`samurai-kabuto${alt}`} d="M-13 -14 Q0 -32 13 -14 L15 -10 H-15 Z" />
      <path className={`samurai-shikoro${alt}`} d="M-17 -12 H-8 V2 H-18 Z" />
      <path className={`samurai-shikoro${alt}`} d="M8 -12 H17 L18 2 H8 Z" />
      <path className="samurai-lace" d="M-16 -6 H-9 M9 -6 H16" />
      <path className="samurai-crest" d="M-8 -28 L0 -40 L8 -28 L3 -26 L0 -32 L-3 -26 Z" />
      <circle className={`samurai-face${alt}`} cx="0" cy="-8" r="9" />
      <path className={`samurai-mask${alt}`} d="M-8 -6 Q0 6 8 -6 L7 1 Q0 7 -7 1 Z" />
      <path className="samurai-eye" d="M-5 -10 H-2 M2 -10 H5" />
      <g transform="translate(24 18)">
        <g className={`samurai-arm samurai-arm-${side}`}>
          <Katana />
        </g>
      </g>
    </g>
  );
}

export default function SamuraiDuel() {
  return (
    <div className="samurai-duel" aria-hidden="true">
      <svg viewBox="0 0 280 190" focusable="false">
        <g transform="translate(78 96)">
          <g className="duelist duelist-left">
            <Samurai side="left" />
          </g>
        </g>
        <g transform="translate(202 96)">
          <g className="duelist duelist-right">
            <g transform="scale(-1 1)">
              <Samurai side="right" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
