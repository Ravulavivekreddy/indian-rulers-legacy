import { useState } from "react";
import type { Kingdom } from "@/data/kingdoms";
import { STATE_PATHS } from "@/data/indiaMapPaths";
import { cn } from "@/lib/utils";

interface IndiaMapProps {
  kingdoms: Kingdom[];
  selectedId?: string;
  onSelect: (k: Kingdom) => void;
  className?: string;
}

const RADIUS = { major: 15, medium: 12, minor: 10 } as const;

/** Map of present-day India with a pulsing marker for each active kingdom's capital. */
const IndiaMap = ({ kingdoms, selectedId, onSelect, className }: IndiaMapProps) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const label = kingdoms.find((k) => k.id === (hovered ?? selectedId));

  return (
    <svg viewBox="0 95 740 820" className={cn("h-full w-full", className)} role="group" aria-label="Map of the Indian subcontinent">
      <defs>
        <radialGradient id="map-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <filter id="pin-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#000" floodOpacity="0.6" />
        </filter>
      </defs>
      <rect x="0" y="95" width="740" height="820" fill="url(#map-glow)" />

      <g>
        {STATE_PATHS.map((s) => (
          <path
            key={s.name}
            d={s.path}
            className="fill-white/[0.04] stroke-white/15 transition-colors duration-300 hover:fill-white/[0.08]"
            strokeWidth={1}
            strokeLinejoin="round"
          >
            <title>{s.name}</title>
          </path>
        ))}
      </g>

      {kingdoms.map((k) => {
        const { x, y } = k.territory;
        const r = RADIUS[k.importance];
        const active = k.id === selectedId;
        return (
          <g
            key={k.id}
            transform={`translate(${x} ${y})`}
            role="button"
            tabIndex={0}
            aria-label={`${k.name}, capital ${k.capital}`}
            aria-pressed={active}
            className="cursor-pointer outline-none [&:focus-visible>circle:nth-child(2)]:stroke-white"
            onClick={() => onSelect(k)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onSelect(k))}
            onMouseEnter={() => setHovered(k.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <circle r={r * 2.2} fill={k.stateColor} opacity={0.18}>
              <animate attributeName="r" values={`${r};${r * 2.6};${r}`} dur="2.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.35;0;0.35" dur="2.8s" repeatCount="indefinite" />
            </circle>
            <circle
              r={active ? r + 3 : r}
              fill={k.stateColor}
              stroke={active ? "#fff" : "rgba(0,0,0,0.6)"}
              strokeWidth={active ? 3 : 2}
              filter="url(#pin-shadow)"
              className="transition-all duration-300"
            />
            <circle r={r * 0.35} fill="#fff" opacity={0.9} />
          </g>
        );
      })}

      {label && (
        <g transform={`translate(${label.territory.x} ${label.territory.y - 28})`} pointerEvents="none">
          <rect
            x={-(label.name.length * 4.4 + 14)}
            y={-17}
            width={label.name.length * 8.8 + 28}
            height={28}
            rx={14}
            fill="rgba(12,10,9,0.92)"
            stroke="rgba(255,255,255,0.15)"
          />
          <text textAnchor="middle" y={2} className="fill-white text-[14px] font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
            {label.name}
          </text>
        </g>
      )}
    </svg>
  );
};

export default IndiaMap;
