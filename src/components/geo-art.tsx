import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Abstract scientific-drawing style geometric compositions.
 * Strokes use `currentColor` so they inherit a muted tone from the parent;
 * the few accent elements use the burgundy token. Everything stays
 * intentionally low-contrast.
 */

type Common = {
  className?: string;
};

function Ring({
  cx,
  cy,
  r,
  dashed,
  opacity,
  drawDelay,
}: {
  cx: number;
  cy: number;
  r: number;
  dashed?: boolean;
  opacity?: number;
  drawDelay?: number;
}) {
  const circumference = Math.ceil(2 * Math.PI * r);
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      opacity={opacity ?? 0.65}
      strokeDasharray={dashed ? "3 5" : undefined}
      className={drawDelay !== undefined ? "geo-draw" : undefined}
      style={
        drawDelay !== undefined
          ? ({ "--dash": circumference, "--d": drawDelay } as CSSProperties)
          : undefined
      }
    />
  );
}

function Crosshair({ x, y, size = 9 }: { x: number; y: number; size?: number }) {
  return (
    <g stroke="currentColor" strokeWidth="1" opacity="0.75">
      <line x1={x - size} y1={y} x2={x + size} y2={y} />
      <line x1={x} y1={y - size} x2={x} y2={y + size} />
      <circle cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" />
    </g>
  );
}

function Dot({ x, y, accent }: { x: number; y: number; accent?: boolean }) {
  return (
    <circle
      cx={x}
      cy={y}
      r="2.6"
      fill={accent ? "var(--accent)" : "currentColor"}
      opacity={accent ? 0.95 : 0.68}
    />
  );
}

/** Hero composition — asymmetric rings, crosshairs, ticks and anchor points. */
export function HeroArt({ className }: Common) {
  return (
    <svg
      viewBox="0 0 400 400"
      role="presentation"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <g opacity="0.92">
        {/* Subtle orthogonal axes */}
        <g stroke="currentColor" strokeWidth="0.85" opacity="0.32">
          <line
            x1="205"
            y1="34"
            x2="205"
            y2="362"
            className="geo-draw"
            style={{ "--dash": 330, "--d": 1 } as CSSProperties}
          />
          <line
            x1="42"
            y1="198"
            x2="368"
            y2="198"
            className="geo-draw"
            style={{ "--dash": 330, "--d": 1.5 } as CSSProperties}
          />
        </g>

        <Ring cx={205} cy={198} r={150} opacity={0.68} drawDelay={0.5} />
        <Ring cx={205} cy={198} r={128} dashed opacity={0.55} />
        <Ring cx={282} cy={128} r={74} opacity={0.52} drawDelay={2} />
        <Ring cx={120} cy={300} r={46} opacity={0.44} dashed />

        {/* Primary slow orbital ring — transform-only, 36s, reduced-motion safe */}
        <g
          className="geo-slow"
          style={{ transformBox: "view-box", transformOrigin: "205px 198px" }}
        >
          <Ring cx={205} cy={198} r={100} dashed opacity={0.45} />
          <circle cx="305" cy="198" r="2.6" fill="var(--accent)" opacity="0.95" />
          <Crosshair x={305} y={198} size={6} />
        </g>

        {/* Secondary inner counter-orbit — transform-only, 54s */}
        <g
          className="geo-slow-reverse"
          style={{ transformBox: "view-box", transformOrigin: "205px 198px" }}
        >
          <circle
            cx={205}
            cy={198}
            r={64}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            opacity={0.38}
            strokeDasharray="10 18 3 18"
          />
          <circle cx="141" cy="198" r="2.1" fill="currentColor" opacity="0.65" />
        </g>

        {/* diagonals */}
        <line
          x1="60"
          y1="320"
          x2="150"
          y2="238"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.52"
          className="geo-draw"
          style={{ "--dash": 130, "--d": 2.4 } as CSSProperties}
        />
        <line
          x1="330"
          y1="70"
          x2="360"
          y2="40"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.58"
          className="geo-draw"
          style={{ "--dash": 50, "--d": 2.8 } as CSSProperties}
        />

        {/* crosshairs */}
        <Crosshair x={205} y={48} size={8} />
        <Crosshair x={353} y={198} size={7} />
        <Crosshair x={142} y={120} size={6} />
        <Crosshair x={150} y={260} size={7} />
        <Crosshair x={272} y={272} size={6} />

        {/* measurement ticks */}
        <g stroke="currentColor" strokeWidth="1" opacity="0.5">
          <line x1="40" y1="196" x2="58" y2="196" />
          <line x1="48" y1="198" x2="48" y2="196" />
          <line x1="344" y1="44" x2="344" y2="58" />
          <line x1="200" y1="24" x2="200" y2="38" />
        </g>

        {/* size/radius annotation */}
        <g stroke="currentColor" strokeWidth="0.7" opacity="0.35">
          <line x1="357" y1="150" x2="357" y2="240" />
          <line x1="352" y1="150" x2="362" y2="150" />
          <line x1="352" y1="240" x2="362" y2="240" />
        </g>

        {/* anchor points */}
        <Dot x={205} y={198} />
        <Dot x={282} y={128} accent />
        <Dot x={120} y={300} />
        <Dot x={60} y={320} accent />
        <Dot x={150} y={238} />
        <Dot x={360} y={40} />
      </g>
    </svg>
  );
}

/** Compact corner ornament for footers and section boundaries. */
export function OrnamentArt({ className }: Common) {
  return (
    <svg
      viewBox="0 0 120 120"
      role="presentation"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <g opacity="0.8">
        <Ring cx={24} cy={24} r={84} opacity={0.35} />
        <Ring cx={24} cy={24} r={60} dashed opacity={0.4} />
        <g stroke="currentColor" strokeWidth="1" opacity="0.5">
          <line x1="24" y1="4" x2="24" y2={108 - 24} />
        </g>
        <Crosshair x={24} y={24} size={7} />
        <Dot x={24} y={24} />
        <Dot x={84} y={84} accent />
      </g>
    </svg>
  );
}

/** Blog header composition — wide and shallow. */
export function BlogArt({ className }: Common) {
  return (
    <svg
      viewBox="0 0 360 200"
      role="presentation"
      className={cn("h-auto", className)}
      aria-hidden="true"
    >
      <g opacity="0.85">
        <Ring cx={250} cy={100} r={80} />
        <Ring cx={250} cy={100} r={56} dashed opacity={0.4} />
        <Ring cx={130} cy={140} r={34} opacity={0.3} />
        <line
          x1="20"
          y1="60"
          x2="120"
          y2="60"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.35"
        />
        <line
          x1="20"
          y1="60"
          x2="20"
          y2="150"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.3"
        />
        <Crosshair x={330} y={40} size={8} />
        <Crosshair x={180} y={60} size={6} />
        <Dot x={250} y={100} />
        <Dot x={130} y={140} accent />
      </g>
    </svg>
  );
}