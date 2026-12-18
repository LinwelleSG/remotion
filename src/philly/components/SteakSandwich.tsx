import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAPTION_PHRASES, PALETTE } from "../timings";

const OUTLINE = PALETTE.outline;

// ============================================================================
// FONT LOADER (MONTSERRAT 900 FOR CRISP RETRO AMERICANA & KINETIC CAPTIONS)
// ============================================================================

const MONTSERRAT_STYLESHEET_ID = "philly-montserrat-font";
const MONTSERRAT_STYLESHEET_URL =
  "https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap";

export const useLoadPhillyFont = () => {
  const [handle] = useState(() =>
    delayRender("Loading Montserrat font for Philly Cheesesteak")
  );

  useEffect(() => {
    let settled = false;
    const finish = () => {
      if (!settled) {
        settled = true;
        continueRender(handle);
      }
    };

    const timeout = setTimeout(finish, 4000);

    if (typeof document !== "undefined") {
      const triggerFontLoad = () => {
        Promise.all([
          document.fonts.load("900 64px Montserrat", "PHILLY"),
          document.fonts.load("800 48px Montserrat", "1930"),
        ])
          .then(() => document.fonts.ready)
          .then(finish)
          .catch(finish);
      };

      const existing = document.getElementById(
        MONTSERRAT_STYLESHEET_ID
      ) as HTMLLinkElement | null;
      if (existing) {
        if (existing.sheet) {
          triggerFontLoad();
        } else {
          existing.addEventListener("load", triggerFontLoad, { once: true });
          existing.addEventListener("error", finish, { once: true });
        }
      } else {
        const link = document.createElement("link");
        link.id = MONTSERRAT_STYLESHEET_ID;
        link.rel = "stylesheet";
        link.href = MONTSERRAT_STYLESHEET_URL;
        link.addEventListener("load", triggerFontLoad, { once: true });
        link.addEventListener("error", finish, { once: true });
        document.head.appendChild(link);
      }
    } else {
      finish();
    }

    return () => {
      clearTimeout(timeout);
      finish();
    };
  }, [handle]);
};

// ============================================================================
// AUTHENTIC SHAVED PHILLY RIBEYE BEEF STRIPS (NO MORE ROUND BROWN PEBBLES!)
// Organic jagged shaved-steak ribbons with seared crispy edges, meat grain
// fibers, and creamy marbling veins. Supports raw (0) -> cooked (1) transition!
// ============================================================================

const SHAVED_RIBBONS = [
  // Back/upper jagged folded ribeye slices
  {
    x: -178,
    y: -26,
    rot: -14,
    s: 1.0,
    shade: 0,
    path: "M -62 6 C -54 -22, -26 -30, -4 -18 C 14 -32, 48 -24, 64 -2 C 54 18, 28 24, 6 16 C -18 28, -48 22, -62 6 Z",
  },
  {
    x: -92,
    y: -46,
    rot: 10,
    s: 1.08,
    shade: 1,
    path: "M -70 8 C -58 -24, -18 -34, 8 -20 C 32 -32, 62 -18, 72 4 C 58 22, 24 26, -2 18 C -28 28, -56 22, -70 8 Z",
  },
  {
    x: 4,
    y: -54,
    rot: -6,
    s: 1.12,
    shade: 2,
    path: "M -74 4 C -60 -28, -24 -32, 2 -22 C 26 -34, 58 -24, 74 0 C 60 24, 28 24, 2 18 C -26 28, -58 24, -74 4 Z",
  },
  {
    x: 100,
    y: -44,
    rot: 15,
    s: 1.06,
    shade: 1,
    path: "M -68 6 C -56 -24, -20 -30, 6 -18 C 28 -30, 60 -18, 68 4 C 54 22, 22 26, -4 16 C -30 26, -56 20, -68 6 Z",
  },
  {
    x: 180,
    y: -24,
    rot: 22,
    s: 0.96,
    shade: 0,
    path: "M -58 6 C -48 -20, -20 -28, 2 -16 C 22 -28, 50 -16, 60 4 C 46 20, 18 22, -4 14 C -26 24, -48 20, -58 6 Z",
  },
  // Mid-layer tightly chopped thin steak curls
  {
    x: -142,
    y: -2,
    rot: 12,
    s: 1.04,
    shade: 2,
    path: "M -64 4 C -48 -20, -18 -24, 6 -14 C 28 -26, 56 -14, 66 6 C 50 22, 20 22, -4 14 C -28 24, -52 18, -64 4 Z",
  },
  {
    x: -44,
    y: -14,
    rot: -10,
    s: 1.14,
    shade: 0,
    path: "M -72 6 C -56 -22, -22 -28, 4 -16 C 30 -28, 60 -16, 72 6 C 56 24, 22 24, -2 16 C -28 26, -58 22, -72 6 Z",
  },
  {
    x: 56,
    y: -12,
    rot: 8,
    s: 1.12,
    shade: 2,
    path: "M -70 6 C -54 -22, -20 -26, 6 -14 C 30 -26, 58 -16, 70 4 C 54 22, 22 24, -4 14 C -28 24, -56 20, -70 6 Z",
  },
  {
    x: 146,
    y: 0,
    rot: -16,
    s: 1.0,
    shade: 1,
    path: "M -62 4 C -48 -18, -18 -24, 4 -14 C 26 -24, 52 -14, 62 6 C 48 20, 18 22, -4 14 C -26 22, -50 18, -62 4 Z",
  },
  // Front thin-shaved crispy seared ribeye flaps overlapping roll rim
  {
    x: -96,
    y: 12,
    rot: -6,
    s: 0.96,
    shade: 1,
    path: "M -58 2 C -42 -18, -14 -22, 6 -12 C 26 -22, 48 -12, 58 6 C 42 18, 16 20, -6 12 C -26 20, -48 16, -58 2 Z",
  },
  {
    x: 12,
    y: 12,
    rot: 5,
    s: 1.0,
    shade: 0,
    path: "M -64 4 C -46 -18, -16 -22, 8 -12 C 30 -22, 54 -10, 64 6 C 46 20, 18 20, -6 12 C -28 20, -52 16, -64 4 Z",
  },
  {
    x: 108,
    y: 14,
    rot: -8,
    s: 0.94,
    shade: 2,
    path: "M -56 4 C -40 -16, -14 -20, 6 -10 C 24 -20, 48 -10, 56 6 C 42 18, 16 18, -4 12 C -24 18, -46 14, -56 4 Z",
  },
] as const;

export const ShavedRibeyePile: React.FC<{
  /** 0 = raw ruby-red butcher beef, 1 = caramelized seared Philly ribeye */
  cookProgress?: number;
  frame?: number;
  sizzleJitter?: number;
}> = ({ cookProgress = 1, frame = 0, sizzleJitter = 0 }) => {
  const shadeColors = [
    interpolateColors(cookProgress, [0, 0.5, 1], ["#C83E3E", "#96462E", "#693118"]),
    interpolateColors(cookProgress, [0, 0.5, 1], ["#B43232", "#843B24", "#572611"]),
    interpolateColors(cookProgress, [0, 0.5, 1], ["#DA4F4F", "#A65136", "#7D3C1E"]),
  ];
  const searEdgeColor = interpolateColors(
    cookProgress,
    [0, 0.5, 1],
    ["#8F2424", "#592212", "#341509"]
  );
  const marbleColor = interpolateColors(
    cookProgress,
    [0, 0.5, 1],
    ["#FFE8DE", "#F2CFB8", "#C89B74"]
  );

  return (
    <g>
      {SHAVED_RIBBONS.map((r, i) => {
        const jx = sizzleJitter > 0 ? Math.sin(frame * 0.75 + i * 1.7) * sizzleJitter : 0;
        const jy = sizzleJitter > 0 ? Math.cos(frame * 0.85 + i * 2.1) * sizzleJitter : 0;
        return (
          <g
            key={i}
            transform={`translate(${r.x + jx}, ${r.y + jy}) rotate(${r.rot}) scale(${r.s})`}
          >
            {/* Jagged Shaved Ribeye Ribbon */}
            <path
              d={r.path}
              fill={shadeColors[r.shade]}
              stroke={OUTLINE}
              strokeWidth={4.5}
              strokeLinejoin="round"
            />
            {/* Crispy Maillard-seared underside fold edge */}
            <path
              d="M -46 12 Q -12 20, 18 12 T 50 8"
              fill="none"
              stroke={searEdgeColor}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={0.75}
            />
            {/* Realistic fine meat-fiber grain & fat marbling streaks */}
            <path
              d="M -42 -4 Q -14 -14, 14 -4 T 44 -6"
              fill="none"
              stroke={marbleColor}
              strokeWidth={3.5}
              strokeLinecap="round"
              opacity={0.78}
            />
            <path
              d="M -26 4 Q 0 -2, 26 5"
              fill="none"
              stroke={marbleColor}
              strokeWidth={2.5}
              strokeLinecap="round"
              opacity={0.55}
            />
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// REUSABLE EVOLVING STEAK SANDWICH COMPONENT
// cheeseType: 'none' (1930 original) | 'provolone' (1940s white round slices) | 'whiz' (1952 liquid gold)
// ============================================================================

export type CheeseType = "none" | "provolone" | "whiz";

export const SteakSandwich: React.FC<{
  cheeseType: CheeseType;
  idPrefix: string;
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
  meltProgress?: number;
}> = ({
  cheeseType,
  idPrefix,
  x = 540,
  y = 980,
  scale = 1,
  rot = 0,
  meltProgress = 1,
}) => {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}_rollTop`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F4C57A" />
          <stop offset="55%" stopColor="#D99B52" />
          <stop offset="100%" stopColor="#A66B2C" />
        </linearGradient>
        <linearGradient id={`${idPrefix}_rollBot`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6B265" />
          <stop offset="100%" stopColor="#8F5720" />
        </linearGradient>
        <linearGradient id={`${idPrefix}_whiz`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="48%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Drop shadow */}
      <ellipse cx={6} cy={122} rx={255} ry={34} fill="#140A05" opacity={0.42} />

      {/* Back Half of Split Crusty Italian Hoagie Roll */}
      <path
        d="M -268 -6 C -264 -86, -172 -118, 0 -118 C 172 -118, 264 -86, 268 -6 Z"
        fill={`url(#${idPrefix}_rollTop)`}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {[-150, -50, 50, 150].map((sx, i) => (
        <path
          key={i}
          d={`M ${sx - 24} -92 Q ${sx} -74, ${sx + 26} -60`}
          fill="none"
          stroke="#9A6229"
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.75}
        />
      ))}

      {/* Soft Cream Inner Bread Crumb */}
      <ellipse cx={0} cy={-4} rx={246} ry={48} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={5} />

      {/* AUTHENTIC LAYERED SHAVED PHILLY RIBEYE STEAK */}
      <ShavedRibeyePile cookProgress={1} />

      {/* Caramelized Grilled White Onions Folded Into the Steak */}
      <g>
        {[
          { x: -152, y: -36, rot: -22 },
          { x: -66, y: -52, rot: 14 },
          { x: 22, y: -26, rot: -12 },
          { x: 112, y: -48, rot: 24 },
          { x: 176, y: -24, rot: -18 },
          { x: -96, y: -4, rot: 8 },
          { x: 84, y: -8, rot: -20 },
        ].map((on, i) => (
          <path
            key={i}
            d="M -26 4 Q 0 -16, 26 4"
            fill="none"
            stroke="#FDE68A"
            strokeWidth={8}
            strokeLinecap="round"
            transform={`translate(${on.x}, ${on.y}) rotate(${on.rot})`}
          />
        ))}
      </g>

      {/* EVOLUTION STAGE 2: 1940s White Round Provolone Slices (Joe Lorenza) */}
      {cheeseType === "provolone" && meltProgress > 0.01 && (
        <g opacity={Math.min(1, meltProgress * 1.4)}>
          {[-130, -42, 46, 132].map((px, i) => {
            const droop = interpolate(meltProgress, [0, 1], [0, 18]);
            const dropY = interpolate(meltProgress, [0, 0.5], [-46, 0], {
              extrapolateRight: "clamp",
            });
            return (
              <g key={i} transform={`translate(${px}, ${-36 + dropY})`}>
                <path
                  d={`M -54 -6 C -54 -36, 54 -36, 54 -6 C 56 ${18 + droop}, 32 ${34 + droop}, 0 ${30 + droop} C -32 ${34 + droop}, -56 ${18 + droop}, -54 -6 Z`}
                  fill="#F9FAFB"
                  stroke={OUTLINE}
                  strokeWidth={5.5}
                  strokeLinejoin="round"
                />
                <path
                  d="M -30 -12 Q 0 -22, 28 -10"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={0.9}
                />
              </g>
            );
          })}
        </g>
      )}

      {/* EVOLUTION STAGE 3: 1952 Golden Liquid Cheez Whiz Ribbon */}
      {cheeseType === "whiz" && meltProgress > 0.01 && (
        <g opacity={Math.min(1, meltProgress * 1.5)}>
          <path
            d={`M -212 -22 C -175 -56, -120 -52, -75 -36 C -25 -62, 35 -58, 85 -36 C 135 -54, 182 -48, 214 -20 C 220 ${12 * meltProgress}, 182 ${42 * meltProgress}, 162 ${28 * meltProgress} C 142 ${54 * meltProgress}, 114 ${56 * meltProgress}, 98 ${22 * meltProgress} C 64 ${46 * meltProgress}, 34 ${62 * meltProgress}, 8 ${24 * meltProgress} C -26 ${58 * meltProgress}, -62 ${56 * meltProgress}, -82 ${22 * meltProgress} C -118 ${54 * meltProgress}, -154 ${52 * meltProgress}, -172 ${20 * meltProgress} C -196 ${34 * meltProgress}, -222 ${14 * meltProgress}, -212 -22 Z`}
            fill={`url(#${idPrefix}_whiz)`}
            stroke={OUTLINE}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <path
            d="M -165 -26 Q -115 -42, -62 -24"
            fill="none"
            stroke="#FEF9C3"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.85}
          />
          <path
            d="M 15 -34 Q 72 -46, 138 -24"
            fill="none"
            stroke="#FEF9C3"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.85}
          />
        </g>
      )}

      {/* Front Half of Crusty Split Italian Roll */}
      <path
        d="M -274 8 C -256 92, -168 118, 0 118 C 168 118, 256 92, 274 8 C 182 42, -182 42, -274 8 Z"
        fill={`url(#${idPrefix}_rollBot)`}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      <path
        d="M -236 28 Q 0 58, 236 28"
        fill="none"
        stroke="#FBE1A8"
        strokeWidth={7}
        strokeLinecap="round"
        opacity={0.65}
      />
    </g>
  );
};

// ============================================================================
// US MAP PINNING PHILADELPHIA + WAVING US FLAG (FOR SCENE 01)
// ============================================================================

export const WavingUSFlag: React.FC<{
  frame: number;
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
}> = ({ frame, idPrefix, x, y, scale = 1, opacity = 1 }) => {
  const w = 186;
  const h = 114;
  const hw = w / 2;
  const hh = h / 2;
  const w1 = Math.sin(frame * 0.16) * 6;
  const w2 = Math.cos(frame * 0.16) * 6;
  const clothPath = `M ${-hw} ${-hh} C ${-hw / 3} ${-hh - w1}, ${hw / 3} ${-hh + w2}, ${hw} ${-hh - w1 * 0.6} L ${hw} ${hh - w1 * 0.6} C ${hw / 3} ${hh + w2}, ${-hw / 3} ${hh - w1}, ${-hw} ${hh} Z`;
  const clipId = `${idPrefix}_usflag_clip`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <clipPath id={clipId}>
          <path d={clothPath} />
        </clipPath>
        <linearGradient id={`${clipId}_fold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000" stopOpacity="0.14" />
          <stop offset="30%" stopColor="#fff" stopOpacity="0.18" />
          <stop offset="60%" stopColor="#000" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path d={clothPath} fill="#140904" opacity={0.42} transform="translate(6, 10)" />
      <g clipPath={`url(#${clipId})`}>
        <rect x={-hw - 10} y={-hh - 20} width={w + 20} height={h + 40} fill="#FFFFFF" />
        {/* 7 Red Stripes */}
        {Array.from({ length: 7 }).map((_, i) => (
          <rect
            key={i}
            x={-hw - 10}
            y={-hh + i * (h / 6.5)}
            width={w + 20}
            height={h / 13 + 1}
            fill="#B91C1C"
          />
        ))}
        {/* Navy Blue Canton + Crisp White Stars */}
        <rect x={-hw - 8} y={-hh - 14} width={w * 0.44 + 8} height={h * 0.54 + 14} fill="#1E3A8A" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <circle
              key={`${r}_${c}`}
              cx={-hw + 14 + c * 18 + (r % 2) * 8}
              cy={-hh + 12 + r * 17}
              r={3.2}
              fill="#FFFFFF"
            />
          ))
        )}
        <rect x={-hw - 10} y={-hh - 20} width={w + 20} height={h + 40} fill={`url(#${clipId}_fold)`} />
      </g>
      <path d={clothPath} fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

/** Large Obvious Contiguous US Map Pinning PHILADELPHIA, PA + Waving US Flag. */
export const USMapPhillyCard: React.FC<{
  frame: number;
  fps: number;
  x: number;
  y: number;
  scale?: number;
}> = ({ frame, fps, x, y, scale = 1 }) => {
  const cardPop = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 185, mass: 0.65 },
  });
  const pinPop =
    frame >= 6
      ? spring({
          frame: frame - 6,
          fps,
          config: { damping: 10, stiffness: 230, mass: 0.5 },
        })
      : 0;
  const flagPop =
    frame >= 10
      ? spring({
          frame: frame - 10,
          fps,
          config: { damping: 12, stiffness: 200, mass: 0.55 },
        })
      : 0;

  // Philadelphia exact East-Coast location inside contiguous US silhouette: (146, -16)
  const phX = 146;
  const phY = -16;
  const pulse = (frame % 32) / 32;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * interpolate(cardPop, [0, 1], [0.76, 1])})`}
      opacity={Math.min(1, cardPop * 1.5)}
    >
      {/* Card Drop Shadow */}
      <rect x={-250} y={-136} width={500} height={272} rx={26} fill="#120804" opacity={0.48} transform="translate(8, 12)" />

      {/* Vintage Parchment Map Frame */}
      <rect x={-250} y={-136} width={500} height={272} rx={26} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
      <rect x={-236} y={-122} width={472} height={244} rx={18} fill="#BAE6FD" stroke="#8C693E" strokeWidth={3.5} />

      {/* Subtle Map Grid */}
      {[-60, 0, 60].map((gy, i) => (
        <line key={`ul${i}`} x1={-234} y1={gy} x2={234} y2={gy} stroke="#7DD3FC" strokeWidth={2} strokeDasharray="6 8" opacity={0.65} />
      ))}
      {[-120, 0, 120].map((gx, i) => (
        <line key={`ug${i}`} x1={gx} y1={-120} x2={gx} y2={120} stroke="#7DD3FC" strokeWidth={2} strokeDasharray="6 8" opacity={0.65} />
      ))}

      {/* Unmistakable Contiguous United States Silhouette */}
      <path
        d="M -204 -78 L -142 -84 L -48 -84 L 22 -84 C 46 -76, 62 -56, 84 -58 L 122 -64 L 158 -78 L 194 -94 C 204 -86, 206 -68, 192 -56 L 176 -42 C 168 -28, 160 -12, 152 4 L 136 32 C 128 52, 134 78, 124 98 C 114 106, 102 92, 96 74 C 82 54, 58 52, 34 58 C 12 64, -8 82, -24 96 C -38 86, -48 64, -66 56 L -114 52 C -144 48, -172 34, -190 12 C -204 -10, -214 -46, -204 -78 Z"
        fill="#6FA856"
        stroke={OUTLINE}
        strokeWidth={5.5}
        strokeLinejoin="round"
      />
      {/* Subtle state region lines for authentic US map readability */}
      <path
        d="M -112 -82 L -108 50 M -22 -82 L -20 82 M 72 -62 L 66 54 M -204 -16 L 154 -16"
        fill="none"
        stroke="#4D7C3B"
        strokeWidth={2.5}
        opacity={0.45}
      />
      {/* Highlighted Pennsylvania / Philadelphia Region Glow */}
      <circle cx={phX} cy={phY} r={8 + pulse * 26} fill="none" stroke={PALETTE.cabYellow} strokeWidth={4} opacity={(1 - pulse) * 0.95} />
      <circle cx={phX} cy={phY} r={7} fill={PALETTE.brickRed} stroke={PALETTE.cabYellow} strokeWidth={3} />

      {/* Dropping Red & Gold Map Pin Right on PHILADELPHIA */}
      {pinPop > 0.01 && (
        <g transform={`translate(${phX}, ${phY + interpolate(pinPop, [0, 1], [-44, 0])}) scale(${interpolate(pinPop, [0, 1], [0.25, 1.08])})`}>
          <path
            d="M 0 0 C -14 -16, -20 -26, -20 -36 A 20 20 0 1 1 20 -36 C 20 -26, 14 -16, 0 0 Z"
            fill={PALETTE.brickRed}
            stroke={OUTLINE}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <circle cx={0} cy={-36} r={7.5} fill={PALETTE.cabYellow} stroke={OUTLINE} strokeWidth={3} />
        </g>
      )}

      {/* Crisp "PHILADELPHIA, PA" Header Ribbon */}
      <rect x={-232} y={-158} width={330} height={46} rx={14} fill={PALETTE.charcoal} stroke={PALETTE.cabYellow} strokeWidth={4.5} />
      <text
        x={-67}
        y={-127}
        textAnchor="middle"
        fill={PALETTE.cabYellow}
        fontFamily="'Montserrat', 'Arial Black', sans-serif"
        fontWeight={900}
        fontSize={24}
        letterSpacing="1.2"
      >
        PHILADELPHIA, PA
      </text>

      {/* Waving US Flag Mounted Cleanly on Upper-Right Corner */}
      {flagPop > 0.01 && (
        <WavingUSFlag
          frame={frame}
          idPrefix="ph1_us"
          x={278}
          y={-58}
          scale={interpolate(flagPop, [0, 1], [0.3, 0.88])}
          opacity={Math.min(1, flagPop * 1.6)}
        />
      )}
    </g>
  );
};

// ============================================================================
// SHARED RETRO AMERICANA PROPS & HELPERS
// ============================================================================

export const LowerSubtitleBand: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#140905" stopOpacity="0" />
        <stop offset="45%" stopColor="#140905" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#0D0604" stopOpacity="0.88" />
      </linearGradient>
    </defs>
    <rect x={0} y={1360} width={1080} height={560} fill={`url(#${id})`} />
  </g>
);

export const SteamCurls: React.FC<{
  frame: number;
  cx?: number;
  baseY?: number;
  spread?: number;
  rise?: number;
  opacityMult?: number;
}> = ({
  frame,
  cx = 540,
  baseY = 820,
  spread = 155,
  rise = 340,
  opacityMult = 0.9,
}) => {
  const curls = [
    { dx: -spread, dy: 12, start: 0, flip: 1, drift: 22 },
    { dx: 0, dy: -18, start: 26, flip: -1, drift: -26 },
    { dx: spread, dy: 14, start: 54, flip: 1, drift: 20 },
  ];
  return (
    <g>
      {curls.map((c, i) => {
        const progress = ((frame + c.start) % 90) / 90;
        const y = baseY + c.dy - progress * rise;
        const x = cx + c.dx + Math.sin(progress * Math.PI * 2 + i) * c.drift;
        const opacity =
          interpolate(progress, [0, 0.18, 0.8, 1], [0, 0.85, 0.72, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * opacityMult;
        const s = 0.65 + progress * 0.34;
        return (
          <g
            key={i}
            transform={`translate(${x}, ${y}) scale(${s * c.flip}, ${s})`}
            opacity={opacity}
          >
            <path
              d="M 0 65 C -38 35, -36 -10, 4 -34 C 34 -52, 26 -96, -8 -108 C -26 -114, -22 -136, -2 -138 C 44 -142, 64 -82, 22 -42 C -6 -16, -8 24, 22 52 Z"
              fill="#FFFDF7"
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/** 1930s Stylized Yellow-and-Black Checkered Philadelphia Taxi Cab (supports flipX for Scene 06!). */
export const CheckeredTaxi: React.FC<{
  frame: number;
  x: number;
  y: number;
  scale?: number;
  flipX?: boolean;
  showCabbieLeaning?: boolean;
  showCabbiePointing?: boolean;
  wheelsMoving?: boolean;
  wheelAngle?: number;
}> = ({
  frame,
  x,
  y,
  scale = 1,
  flipX = false,
  showCabbieLeaning = true,
  showCabbiePointing = false,
  wheelsMoving = true,
  wheelAngle,
}) => {
  const wheelSpin = wheelAngle ?? (wheelsMoving ? frame * 18 : 0);
  const bounce = wheelsMoving ? Math.sin(frame * 0.65) * 3 : Math.sin(frame * 0.25) * 1.2;

  return (
    <g transform={`translate(${x}, ${y + bounce}) scale(${flipX ? -scale : scale}, ${scale})`}>
      <ellipse cx={0} cy={132} rx={270} ry={28} fill="#0F172A" opacity={0.48} />

      {/* Retro 1930s Rounded Cab Body */}
      <path
        d="M -260 64 L -246 -8 C -234 -42, -172 -52, -134 -54 L -88 -126 C -72 -148, 86 -148, 112 -124 L 154 -52 L 236 -38 C 266 -32, 276 8, 272 64 Z"
        fill={PALETTE.cabYellow}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {/* Roof "TAXI" Sign (counter-flipped so text always reads left-to-right!) */}
      <g transform={`translate(0, -156) scale(${flipX ? -1 : 1}, 1)`}>
        <rect x={-52} y={-18} width={104} height={36} rx={10} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={6} />
        <text
          x={0}
          y={8}
          textAnchor="middle"
          fill={OUTLINE}
          fontFamily="'Montserrat', 'Arial Black', sans-serif"
          fontWeight={900}
          fontSize={22}
        >
          TAXI
        </text>
      </g>

      {/* Cab Side Windows */}
      <path d="M -112 -56 L -74 -120 L 2 -120 L 2 -56 Z" fill="#BAE6FD" stroke={OUTLINE} strokeWidth={6} />
      <path d="M 22 -56 L 22 -120 L 96 -120 L 132 -56 Z" fill="#7DD3FC" stroke={OUTLINE} strokeWidth={6} />

      {/* Cabbie INSIDE Cab Leaning Out Driver Window */}
      {showCabbieLeaning && (
        <g transform="translate(88, -86)">
          <circle cx={0} cy={0} r={38} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
          <path
            d="M -42 -12 C -42 -48, 38 -48, 44 -14 L 58 -8 L -42 -12 Z"
            fill="#374151"
            stroke={OUTLINE}
            strokeWidth={6}
            strokeLinejoin="round"
          />
          <circle cx={10} cy={-2} r={11} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={4} />
          <circle cx={14} cy={-2} r={5} fill={OUTLINE} />
          <circle cx={29} cy={-2} r={10} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={4} />
          <circle cx={33} cy={-2} r={4.5} fill={OUTLINE} />
          <path d="M 4 16 Q 18 30, 32 16 Z" fill="#991B1B" stroke={OUTLINE} strokeWidth={4} />
          {/* Optional pointing arm reaching excitedly out the open cab window! */}
          {showCabbiePointing && (
            <g transform={`translate(34, ${26 + Math.sin(frame * 0.35) * 6})`}>
              <path d="M -6 0 L 82 -14" stroke={OUTLINE} strokeWidth={30} strokeLinecap="round" />
              <path d="M -6 0 L 82 -14" stroke={PALETTE.charcoal} strokeWidth={20} strokeLinecap="round" />
              <ellipse cx={88} cy={-16} rx={20} ry={15} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={5} />
              <rect x={92} y={-24} width={36} height={13} rx={6} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={5} />
            </g>
          )}
        </g>
      )}

      {/* Iconic Black-and-White Checkerboard Stripe */}
      <g>
        {Array.from({ length: 13 }).map((_, i) => (
          <React.Fragment key={i}>
            <rect x={-230 + i * 36} y={-18} width={18} height={16} fill={i % 2 === 0 ? "#111827" : "#FFFFFF"} stroke={OUTLINE} strokeWidth={2} />
            <rect x={-230 + i * 36} y={-2} width={18} height={16} fill={i % 2 === 0 ? "#FFFFFF" : "#111827"} stroke={OUTLINE} strokeWidth={2} />
          </React.Fragment>
        ))}
      </g>

      {/* Chrome Bumpers & Headlight */}
      <rect x={-278} y={48} width={44} height={24} rx={10} fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} />
      <rect x={242} y={48} width={44} height={24} rx={10} fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} />
      <ellipse cx={264} cy={10} rx={14} ry={22} fill="#FEF9C3" stroke={OUTLINE} strokeWidth={5} />

      {/* Spinning Vintage Whitewall Wheels */}
      {[-152, 148].map((wx, idx) => (
        <g key={idx} transform={`translate(${wx}, 78) rotate(${wheelSpin})`}>
          <circle cx={0} cy={0} r={54} fill="#1F2937" stroke={OUTLINE} strokeWidth={7} />
          <circle cx={0} cy={0} r={34} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={5} />
          <circle cx={0} cy={0} r={18} fill="#FACC15" stroke={OUTLINE} strokeWidth={5} />
          <line x1={-16} y1={0} x2={16} y2={0} stroke={OUTLINE} strokeWidth={4} />
          <line x1={0} y1={-16} x2={0} y2={16} stroke={OUTLINE} strokeWidth={4} />
        </g>
      ))}
    </g>
  );
};

/** Retro Cartoon Hot Dog with Mustard Squiggle. */
export const CartoonHotDog: React.FC<{
  x: number;
  y: number;
  rot?: number;
  scale?: number;
}> = ({ x, y, rot = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-72} y={-24} width={144} height={54} rx={26} fill="#E6B265" stroke={OUTLINE} strokeWidth={6} />
    <rect x={-86} y={-14} width={172} height={32} rx={16} fill="#B91C1C" stroke={OUTLINE} strokeWidth={6} />
    <path d="M -68 2 Q -52 -12, -36 2 T -4 2 T 28 2 T 60 2" fill="none" stroke={PALETTE.cabYellow} strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Vintage Retro Americana Era / Title Badge. */
export const VintageBadge: React.FC<{
  text: string;
  x?: number;
  y?: number;
  scale?: number;
  bg?: string;
  border?: string;
  textColor?: string;
  fontSize?: number;
}> = ({
  text,
  x = 540,
  y = 355,
  scale = 1,
  bg = PALETTE.charcoal,
  border = PALETTE.cabYellow,
  textColor = PALETTE.cream,
  fontSize = 44,
}) => {
  const width = Math.max(260, text.length * (fontSize * 0.64) + 74);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x={-width / 2 + 6} y={-46 + 8} width={width} height={92} rx={22} fill="#0F0906" opacity={0.45} />
      <rect x={-width / 2} y={-46} width={width} height={92} rx={22} fill={bg} stroke={border} strokeWidth={7} />
      <text
        x={0}
        y={fontSize * 0.36}
        textAnchor="middle"
        fill={textColor}
        fontFamily="'Montserrat', 'Arial Black', sans-serif"
        fontWeight={900}
        fontSize={fontSize}
        letterSpacing="1.5"
      >
        {text}
      </text>
    </g>
  );
};

// ============================================================================
// KINETIC WORD-BY-WORD CAPTIONS
// ============================================================================

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activePhrase = CAPTION_PHRASES.find(
    (p) => frame >= p.start && frame < p.end
  );
  if (!activePhrase) return null;

  const phrasePop = spring({
    frame: frame - activePhrase.start,
    fps,
    config: { damping: 14, stiffness: 260, mass: 0.5 },
  });
  const containerScale = interpolate(phrasePop, [0, 1], [0.92, 1]);

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 320,
      }}
    >
      <div
        style={{
          maxWidth: 880,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "14px 24px",
          transform: `scale(${containerScale})`,
          padding: "0 24px",
        }}
      >
        {activePhrase.words.map((word, idx) => {
          const isActive = frame >= word.start && frame < word.end;
          const wordPop = isActive
            ? spring({
                frame: frame - word.start,
                fps,
                config: { damping: 12, stiffness: 320, mass: 0.4 },
              })
            : 0;
          const wordScale = isActive
            ? interpolate(wordPop, [0, 1], [1.0, 1.1])
            : 1;

          return (
            <span
              key={`${activePhrase.start}-${idx}`}
              style={{
                fontFamily:
                  "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
                fontWeight: 900,
                fontSize: 62,
                lineHeight: 1.12,
                textTransform: "uppercase",
                letterSpacing: "0.01em",
                color: isActive ? PALETTE.cabYellow : "#FFFFFF",
                WebkitTextStroke: "8px #000000",
                paintOrder: "stroke fill",
                textShadow:
                  "0 8px 18px rgba(0, 0, 0, 0.85), 0 3px 0 #000000",
                transform: `scale(${wordScale})`,
                display: "inline-block",
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
