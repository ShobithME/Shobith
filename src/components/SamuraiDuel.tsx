export default function SamuraiDuel() {
  return (
    <div className="samurai-duel" aria-hidden="true">
      <svg viewBox="0 0 240 168" focusable="false">
        <g className="samurai samurai-left">
          <ellipse className="samurai-shadow" cx="64" cy="154" rx="32" ry="5" />
          <path className="samurai-leg" d="M50 112 L44 146 L56 146 L60 114 Z" />
          <path className="samurai-leg" d="M70 112 L78 146 L90 146 L80 114 Z" />
          <path className="samurai-robe" d="M40 74 H86 L92 114 H34 Z" />
          <path className="samurai-sleeve" d="M78 78 L98 90 L92 98 L74 86 Z" />
          <circle className="samurai-head" cx="63" cy="56" r="12" />
          <path className="samurai-helm" d="M46 54 Q63 30 80 54 L84 60 H42 Z" />
          <path className="samurai-brim" d="M40 58 H86" />
          <circle className="samurai-knot" cx="63" cy="32" r="4.5" />
          <path className="samurai-sash" d="M40 92 H88" />
          <g className="samurai-arm samurai-arm-left">
            <path className="samurai-blade" d="M96 96 L148 62" />
            <path className="samurai-hilt" d="M90 100 L102 92" />
          </g>
        </g>
        <g className="samurai samurai-right">
          <ellipse className="samurai-shadow" cx="176" cy="154" rx="32" ry="5" />
          <path className="samurai-leg" d="M162 112 L150 146 L162 146 L170 114 Z" />
          <path className="samurai-leg" d="M182 112 L194 146 L206 146 L190 114 Z" />
          <path className="samurai-robe samurai-robe-alt" d="M154 74 H200 L206 114 H148 Z" />
          <path className="samurai-sleeve samurai-sleeve-alt" d="M162 78 L142 90 L148 98 L166 86 Z" />
          <circle className="samurai-head samurai-head-alt" cx="177" cy="56" r="12" />
          <path className="samurai-helm samurai-helm-alt" d="M160 54 Q177 30 194 54 L198 60 H156 Z" />
          <path className="samurai-brim" d="M154 58 H200" />
          <circle className="samurai-knot samurai-knot-alt" cx="177" cy="32" r="4.5" />
          <path className="samurai-sash" d="M152 92 H200" />
          <g className="samurai-arm samurai-arm-right">
            <path className="samurai-blade" d="M144 96 L92 62" />
            <path className="samurai-hilt" d="M150 100 L138 92" />
          </g>
        </g>
      </svg>
    </div>
  );
}
