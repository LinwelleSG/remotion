import React, { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAPTION_PHRASES, OUTLINE } from "./phoData";

// ============================================================================
// FONT LOADER (MONTSERRAT 900 WITH FULL VIETNAMESE SUPPORT FOR "PHỞ")
// ============================================================================

const MONTSERRAT_STYLESHEET_ID = "pho-montserrat-font";
const MONTSERRAT_STYLESHEET_URL =
  "https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap";

export const useLoadCaptionFont = () => {
  const [handle] = useState(() =>
    delayRender("Loading Montserrat caption font")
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
          document.fonts.load("900 64px Montserrat", "PHỞ"),
          document.fonts.load("900 64px Montserrat", "VIETNAM"),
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
// SHARED CEL-SHADED SVG VISUAL PRIMITIVES
// ============================================================================

/** Clean bottom gradient scrim ensuring subtitles pop in y: 1420–1920 safe zone. */
export const LowerSubtitleBand: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#140904" stopOpacity="0" />
        <stop offset="42%" stopColor="#140904" stopOpacity="0.48" />
        <stop offset="100%" stopColor="#0d0502" stopOpacity="0.82" />
      </linearGradient>
    </defs>
    <rect x={0} y={1360} width={1080} height={560} fill={`url(#${id})`} />
  </g>
);

/** Spinning anime radial speed-line burst for viral hook & reveal energy. */
export const RadialActionBurst: React.FC<{
  frame: number;
  cx?: number;
  cy?: number;
  color?: string;
  opacity?: number;
  rays?: number;
  speed?: number;
}> = ({
  frame,
  cx = 540,
  cy = 880,
  color = "#ffd966",
  opacity = 0.24,
  rays = 18,
  speed = 0.35,
}) => (
  <g transform={`translate(${cx}, ${cy})`} opacity={opacity}>
    {Array.from({ length: rays }).map((_, i) => (
      <polygon
        key={i}
        points="0,0 -24,-920 24,-920"
        fill={color}
        transform={`rotate(${(i * 360) / rays + frame * speed})`}
      />
    ))}
  </g>
);

/** Animated cel-shaded wood/charcoal hearth fire. */
export const WoodEmberFire: React.FC<{
  frame: number;
  cx: number;
  cy: number;
  scale?: number;
}> = ({ frame, cx, cy, scale = 1 }) => {
  const flames = [
    { x: -120, y: 10, s: 0.78, speed: 0.42, phase: 0.2 },
    { x: -55, y: 16, s: 1.05, speed: 0.37, phase: 1.4 },
    { x: 0, y: 5, s: 1.18, speed: 0.46, phase: 2.6 },
    { x: 60, y: 16, s: 1.0, speed: 0.39, phase: 3.8 },
    { x: 122, y: 10, s: 0.76, speed: 0.44, phase: 5.0 },
  ];

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      {/* Glowing ember bed */}
      <ellipse cx={0} cy={30} rx={185} ry={34} fill="#5e1b09" stroke={OUTLINE} strokeWidth={5} />
      <ellipse cx={0} cy={26} rx={155} ry={22} fill="#ff6a1a" opacity={0.85} />
      {[-110, -45, 25, 95].map((ex, i) => (
        <ellipse
          key={i}
          cx={ex}
          cy={24 + (i % 2) * 8}
          rx={24}
          ry={12}
          fill={i % 2 === 0 ? "#2e160d" : "#3f1e10"}
          stroke="#ff9e2c"
          strokeWidth={3}
        />
      ))}
      {/* Flames */}
      {flames.map((fl, i) => {
        const flicker = 1 + Math.sin(frame * fl.speed + fl.phase) * 0.16;
        const sway = Math.cos(frame * fl.speed * 0.85 + fl.phase) * 7;
        return (
          <g
            key={i}
            transform={`translate(${fl.x + sway}, ${fl.y}) scale(${fl.s * flicker})`}
          >
            <path
              d="M 0 -92 C 30 -54, 48 -18, 38 16 C 28 40, -28 40, -38 16 C -48 -18, -30 -54, 0 -92 Z"
              fill="#ff7b1c"
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M 0 -55 C 16 -30, 24 -8, 17 14 C 12 28, -12 28, -17 14 C -24 -8, -16 -30, 0 -55 Z"
              fill="#ffe469"
            />
          </g>
        );
      })}
    </g>
  );
};

/** Cel-shaded rising white steam curls matching Adobo cartoon style. */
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
  rise = 380,
  opacityMult = 1,
}) => {
  const curls = [
    { dx: -spread, dy: 12, start: 0, flip: 1, drift: 24 },
    { dx: 0, dy: -22, start: 26, flip: -1, drift: -28 },
    { dx: spread, dy: 16, start: 54, flip: 1, drift: 22 },
  ];
  return (
    <g>
      {curls.map((c, i) => {
        const progress = ((frame + c.start) % 90) / 90;
        const y = baseY + c.dy - progress * rise;
        const x = cx + c.dx + Math.sin(progress * Math.PI * 2 + i) * c.drift;
        const opacity =
          interpolate(progress, [0, 0.16, 0.8, 1], [0, 0.88, 0.78, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * opacityMult;
        const s = 0.68 + progress * 0.36;
        return (
          <g
            key={i}
            transform={`translate(${x}, ${y}) scale(${s * c.flip}, ${s})`}
            opacity={opacity}
          >
            <path
              d="M 0 65 C -38 35, -36 -10, 4 -34 C 34 -52, 26 -96, -8 -108 C -26 -114, -22 -136, -2 -138 C 44 -142, 64 -82, 22 -42 C -6 -16, -8 24, 22 52 Z"
              fill="#fffdf7"
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </g>
  );
};

/** Classic cel-shaded beef marrow bone (used in Scenes 1, 6, 7). */
export const BeefMarrowBone: React.FC<{
  x: number;
  y: number;
  rot?: number;
  scale?: number;
}> = ({ x, y, rot = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <path
      d="M -68 -18 C -86 -36, -110 -24, -104 -4 C -98 6, -98 14, -104 22 C -110 40, -84 52, -68 32 L 68 32 C 84 52, 110 40, 104 22 C 98 14, 98 6, 104 -4 C 110 -24, 86 -36, 68 -18 Z"
      fill="#f5ecdc"
      stroke={OUTLINE}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Bone cel shadow */}
    <path
      d="M -64 14 L 64 14 C 76 30, 94 26, 94 18 C 80 34, 72 34, 62 24 L -62 24 C -74 34, -84 34, -94 18 C -92 26, -74 30, -64 14 Z"
      fill="#d4c3a7"
    />
    {/* Marrow center hint */}
    <ellipse cx={0} cy={6} rx={34} ry={7} fill="#e8d6bc" />
    {/* Specular highlight */}
    <line
      x1={-52}
      y1={-7}
      x2={46}
      y2={-7}
      stroke="#ffffff"
      strokeWidth={6}
      strokeLinecap="round"
      opacity={0.75}
    />
  </g>
);

/**
 * Authentic Northern Phở Bắc Ceramic Bowl:
 * Crystal-clear light golden-amber broth, flat white bánh phở rice noodles,
 * tender rare/cooked beef slices, sliced green scallions & thin white onion rings.
 * ZERO bean sprouts, ZERO basil, ZERO lime, ZERO hoisin (unless showSouthernHerbs=true in Scene 12).
 */
export const PhoCeramicBowl: React.FC<{
  frame: number;
  idPrefix: string;
  cx?: number;
  cy?: number;
  scale?: number;
  showSouthernHerbs?: boolean;
}> = ({
  frame,
  idPrefix,
  cx = 540,
  cy = 960,
  scale = 1,
  showSouthernHerbs = false,
}) => {
  const ripple = Math.sin(frame * 0.28);
  const beefBob = Math.sin(frame * 0.18) * 3;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}_bowlBody`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f9f5eb" />
          <stop offset="60%" stopColor="#e6decb" />
          <stop offset="100%" stopColor="#c4b89f" />
        </linearGradient>
        <radialGradient id={`${idPrefix}_clearGoldenBroth`} cx="50%" cy="46%" r="58%">
          <stop offset="0%" stopColor="#ffe794" />
          <stop offset="55%" stopColor="#eab342" />
          <stop offset="100%" stopColor="#c48120" />
        </radialGradient>
        <linearGradient id={`${idPrefix}_rareBeef`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d96b6b" />
          <stop offset="55%" stopColor="#b94c4c" />
          <stop offset="100%" stopColor="#8c3b36" />
        </linearGradient>
      </defs>

      {/* Drop shadow on table */}
      <ellipse cx={0} cy={220} rx={255} ry={46} fill="#160a04" opacity={0.45} />

      {/* Bowl Foot Ring */}
      <path
        d="M -145 182 L -128 222 C -50 242, 50 242, 128 222 L 145 182 Z"
        fill="#d6ccb5"
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinejoin="round"
      />

      {/* Ceramic Bowl Outer Body */}
      <path
        d="M -325 -30 C -315 128, -210 205, 0 212 C 210 205, 315 128, 325 -30 Z"
        fill={`url(#${idPrefix}_bowlBody)`}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
      />

      {/* Traditional Vietnamese Indigo Blue Ceramic Wave Motifs */}
      <path
        d="M -288 48 Q -220 92, -150 56 T -10 66 T 135 58 T 288 48"
        fill="none"
        stroke="#2f528f"
        strokeWidth={11}
        strokeLinecap="round"
        opacity={0.85}
      />
      <path
        d="M -250 112 Q -140 156, 0 144 Q 140 156, 250 112"
        fill="none"
        stroke="#2f528f"
        strokeWidth={8}
        strokeDasharray="18 14"
        strokeLinecap="round"
        opacity={0.72}
      />
      {/* Bowl cel shadow */}
      <path
        d="M -292 68 C -240 165, -135 208, 0 212 C 140 208, 248 162, 294 64 C 218 148, 118 182, 0 182 C -118 182, -218 148, -292 68 Z"
        fill="#705d47"
        opacity={0.32}
      />

      {/* Outer Bowl Rim */}
      <ellipse
        cx={0}
        cy={-30}
        rx={325}
        ry={118}
        fill="#f7f2e4"
        stroke={OUTLINE}
        strokeWidth={8}
      />
      {/* Indigo rim band */}
      <ellipse
        cx={0}
        cy={-30}
        rx={308}
        ry={106}
        fill="none"
        stroke="#2f528f"
        strokeWidth={7}
      />

      {/* Crystal-Clear Golden-Amber Broth Surface */}
      <ellipse
        cx={0}
        cy={-22}
        rx={290}
        ry={94}
        fill={`url(#${idPrefix}_clearGoldenBroth)`}
        stroke={OUTLINE}
        strokeWidth={5}
      />

      {/* Translucent shimmering golden oil pearls & broth ripples */}
      <ellipse
        cx={0}
        cy={-20}
        rx={220 + ripple * 8}
        ry={66 + ripple * 3}
        fill="none"
        stroke="#fff3b8"
        strokeWidth={4}
        opacity={0.55}
      />
      {[
        { x: -195, y: -38, r: 9 },
        { x: -120, y: 24, r: 7 },
        { x: 145, y: 28, r: 10 },
        { x: 205, y: -25, r: 8 },
        { x: 65, y: -64, r: 7 },
      ].map((oil, i) => (
        <circle
          key={i}
          cx={oil.x + Math.sin(frame * 0.1 + i) * 3}
          cy={oil.y + Math.cos(frame * 0.12 + i) * 2}
          r={oil.r}
          fill="#fff5b8"
          opacity={0.75}
        />
      ))}

      {/* Flat White Rice Noodles (Bánh Phở) */}
      <g transform={`translate(0, ${beefBob * 0.4})`}>
        {[
          "M -225 -10 Q -145 -52, -65 -14 T 95 -20 T 220 -8",
          "M -210 14 Q -120 -26, -30 14 T 145 10 T 218 16",
          "M -175 -38 Q -85 -74, 10 -34 T 185 -38",
          "M -155 36 Q -55 4, 45 36 T 165 26",
          "M -195 -2 Q -95 34, 15 -4 T 195 4",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="#fffdf5"
            strokeWidth={16}
            strokeLinecap="round"
            opacity={0.94}
          />
        ))}
        {/* Subtle noodle ink edges for cel-shaded readability */}
        {[
          "M -225 -10 Q -145 -52, -65 -14 T 95 -20 T 220 -8",
          "M -210 14 Q -120 -26, -30 14 T 145 10 T 218 16",
        ].map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.45}
          />
        ))}
      </g>

      {/* Thin Slices of Tender Beef (Tái & Chín) */}
      <g transform={`translate(0, ${beefBob})`}>
        {[
          { x: -118, y: -22, rot: -16, fill: `url(#${idPrefix}_rareBeef)` },
          { x: -18, y: -38, rot: 8, fill: `url(#${idPrefix}_rareBeef)` },
          { x: 96, y: -18, rot: 22, fill: "#9c6248" },
          { x: 35, y: 18, rot: -6, fill: "#a86b4e" },
        ].map((slice, i) => (
          <g
            key={i}
            transform={`translate(${slice.x}, ${slice.y}) rotate(${slice.rot})`}
          >
            <path
              d="M -62 -16 C -48 -42, 46 -40, 66 -12 C 74 16, 42 36, -8 34 C -54 32, -74 10, -62 -16 Z"
              fill={slice.fill}
              stroke={OUTLINE}
              strokeWidth={5}
            />
            {/* Beef marbling highlight */}
            <path
              d="M -38 -6 Q 0 -18, 38 -4"
              fill="none"
              stroke="#f5c6c0"
              strokeWidth={4}
              strokeLinecap="round"
              opacity={0.65}
            />
          </g>
        ))}
      </g>

      {/* Thin White Onion Slivers & Sliced Green Scallions (Strict Northern Garnish) */}
      <g transform={`translate(0, ${beefBob * 0.7})`}>
        {/* White onion crescent rings */}
        <path
          d="M -52 -52 A 42 22 0 0 1 32 -48"
          fill="none"
          stroke="#fffef9"
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d="M 18 -36 A 38 18 0 0 1 92 -28"
          fill="none"
          stroke="#fffef9"
          strokeWidth={7}
          strokeLinecap="round"
        />
        {/* Crisp sliced green scallion rings */}
        {[
          { x: -34, y: -26 },
          { x: -10, y: -12 },
          { x: 16, y: -28 },
          { x: 42, y: -14 },
          { x: -64, y: 4 },
          { x: 6, y: 6 },
          { x: 68, y: 2 },
          { x: -24, y: 22 },
          { x: 28, y: -44 },
        ].map((sc, i) => (
          <ellipse
            key={i}
            cx={sc.x}
            cy={sc.y}
            rx={13}
            ry={8}
            fill="#4ca83b"
            stroke={OUTLINE}
            strokeWidth={3.5}
          />
        ))}
      </g>

      {/* Optional Southern Phở Nam Herbs (ONLY in Scene 12!) */}
      {showSouthernHerbs && (
        <g transform={`translate(0, ${beefBob * 0.8})`}>
          {/* Crisp white bean sprouts nestled on side */}
          {[
            { x: -165, y: 12, rot: -25 },
            { x: -148, y: 24, rot: 10 },
            { x: -126, y: 18, rot: -42 },
            { x: 148, y: 16, rot: 30 },
            { x: 168, y: 6, rot: -15 },
          ].map((sp, i) => (
            <g key={i} transform={`translate(${sp.x}, ${sp.y}) rotate(${sp.rot})`}>
              <path
                d="M -26 6 Q 0 -14, 24 4"
                fill="none"
                stroke="#fffef4"
                strokeWidth={8}
                strokeLinecap="round"
              />
              <circle cx={24} cy={4} r={6} fill="#e8d274" stroke={OUTLINE} strokeWidth={2.5} />
            </g>
          ))}
          {/* Fresh Thai basil leaves perched on rim */}
          {[
            { x: -140, y: -56, rot: -28 },
            { x: -96, y: -68, rot: 14 },
            { x: 128, y: -54, rot: 26 },
          ].map((lf, i) => (
            <g key={i} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.rot})`}>
              <path
                d="M 0 24 C -24 6, -22 -24, 0 -38 C 22 -24, 24 6, 0 24 Z"
                fill="#2f9e44"
                stroke={OUTLINE}
                strokeWidth={4}
              />
              <line x1={0} y1={18} x2={0} y2={-26} stroke="#74d680" strokeWidth={3} />
            </g>
          ))}
          {/* Red chili rings */}
          {[
            { x: 86, y: -26 },
            { x: -78, y: -32 },
          ].map((ch, i) => (
            <ellipse
              key={i}
              cx={ch.x}
              cy={ch.y}
              rx={12}
              ry={8}
              fill="#e03131"
              stroke={OUTLINE}
              strokeWidth={3.5}
            />
          ))}
        </g>
      )}

      {/* Bright Broth Specular Glint */}
      <path
        d="M -230 -45 A 240 72 0 0 1 -115 -84"
        fill="none"
        stroke="#fffbe6"
        strokeWidth={8}
        strokeLinecap="round"
        opacity={0.75}
      />
    </g>
  );
};

/** Authentic Vietnamese Conical Palm Hat (Nón Lá). */
export const NonLaHat: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
}> = ({ x = 0, y = 0, scale = 1, rot = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <path
      d="M -118 28 L 0 -64 L 118 28 Q 0 54, -118 28 Z"
      fill="#e8c87d"
      stroke={OUTLINE}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Palm leaf concentric ribs */}
    <path d="M -78 -2 Q 0 18, 78 -2" fill="none" stroke="#b89242" strokeWidth={3.5} />
    <path d="M -46 -28 Q 0 -14, 46 -28" fill="none" stroke="#b89242" strokeWidth={3.5} />
    {/* Cel shadow underside */}
    <path d="M -112 28 Q 0 52, 112 28 Q 0 38, -112 28 Z" fill="#a67c33" />
    {/* Highlight slope */}
    <path d="M -90 16 L -4 -52" fill="none" stroke="#fff0bd" strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
);

const fivePointStar = (cx: number, cy: number, rOuter: number, rInner: number, rotDeg = -90) => {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = ((rotDeg + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")} Z`;
};

/**
 * Cel-shaded gently waving animated flag (Vietnam, Cantonese/China, or France).
 * Drawn with cloth ripple wave, soft cel shading folds, and bold dark outline.
 */
export const WavingFlag: React.FC<{
  country: "vietnam" | "cantonese" | "france";
  frame: number;
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
}> = ({ country, frame, idPrefix, x, y, scale = 1, opacity = 1 }) => {
  const w = 186;
  const h = 118;
  const hw = w / 2;
  const hh = h / 2;

  const wave1 = Math.sin(frame * 0.16) * 7;
  const wave2 = Math.cos(frame * 0.16) * 7;

  // Waving cloth silhouette path
  const clothPath = `M ${-hw} ${-hh} C ${-hw / 3} ${-hh - wave1}, ${hw / 3} ${-hh + wave2}, ${hw} ${-hh - wave1 * 0.6} L ${hw} ${hh - wave1 * 0.6} C ${hw / 3} ${hh + wave2}, ${-hw / 3} ${hh - wave1}, ${-hw} ${hh} Z`;
  const clipId = `${idPrefix}_${country}_clip`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <clipPath id={clipId}>
          <path d={clothPath} />
        </clipPath>
        <linearGradient id={`${clipId}_fold`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.14" />
          <stop offset="28%" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="56%" stopColor="#000000" stopOpacity="0.16" />
          <stop offset="82%" stopColor="#ffffff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      {/* Soft drop shadow */}
      <path d={clothPath} fill="#140904" opacity={0.42} transform="translate(6, 10)" />

      {/* Flag artwork clipped cleanly to waving silhouette */}
      <g clipPath={`url(#${clipId})`}>
        {country === "vietnam" && (
          <>
            <rect x={-hw - 10} y={-hh - 20} width={w + 20} height={h + 40} fill="#da251d" />
            <path
              d={fivePointStar(0, wave2 * 0.15, 34, 13.2)}
              fill="#ffde00"
              stroke={OUTLINE}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          </>
        )}

        {country === "cantonese" && (
          <>
            <rect x={-hw - 10} y={-hh - 20} width={w + 20} height={h + 40} fill="#de2910" />
            {/* Large gold star + 4 small arced gold stars */}
            <path d={fivePointStar(-54, -22 - wave1 * 0.2, 20, 7.8)} fill="#ffde00" />
            <path d={fivePointStar(-20, -40 - wave1 * 0.1, 7.5, 3, -65)} fill="#ffde00" />
            <path d={fivePointStar(-8, -24, 7.5, 3, -40)} fill="#ffde00" />
            <path d={fivePointStar(-8, -4, 7.5, 3, -15)} fill="#ffde00" />
            <path d={fivePointStar(-20, 12, 7.5, 3, 15)} fill="#ffde00" />
          </>
        )}

        {country === "france" && (
          <>
            <rect x={-hw - 10} y={-hh - 20} width={w / 3 + 11} height={h + 40} fill="#002654" />
            <rect x={-hw + w / 3} y={-hh - 20} width={w / 3 + 1} height={h + 40} fill="#ffffff" />
            <rect x={-hw + (2 * w) / 3} y={-hh - 20} width={w / 3 + 11} height={h + 40} fill="#ce1126" />
          </>
        )}

        {/* Animated cel cloth shading folds */}
        <rect
          x={-hw - 10}
          y={-hh - 20}
          width={w + 20}
          height={h + 40}
          fill={`url(#${clipId}_fold)`}
        />
      </g>

      {/* Bold cel-shaded dark ink outline around waving flag */}
      <path
        d={clothPath}
        fill="none"
        stroke={OUTLINE}
        strokeWidth={6}
        strokeLinejoin="round"
      />
    </g>
  );
};

// ============================================================================
// GEOGRAPHICALLY ACCURATE CEL-SHADED VIETNAM S-SHAPED MAP WITH ANIMATED PINS
// Coordinates inside local map box (0..240 x 0..460):
//   - Hanoi    (21.03°N, 105.85°E): (112, 100) — Northern Red River Delta
//   - Nam Định (20.43°N, 106.17°E): (130, 124) — SE of Hanoi near Gulf of Tonkin
//   - Saigon   (10.82°N, 106.63°E): (152, 370) — Southern Vietnam / Mekong edge
// ============================================================================

const VIETNAM_SILHOUETTE_PATH =
  "M 92 22 C 118 18, 144 30, 166 42 C 186 54, 198 70, 188 86 C 174 96, 152 104, 146 118 C 142 130, 134 142, 128 158 C 124 172, 134 190, 148 206 C 164 224, 184 242, 194 264 C 204 286, 206 312, 198 334 C 190 354, 174 374, 158 388 C 146 398, 134 416, 120 434 C 110 444, 98 440, 96 426 C 95 410, 104 396, 98 384 C 92 372, 106 356, 122 346 C 138 336, 152 322, 154 302 C 156 280, 146 258, 130 238 C 114 218, 96 196, 84 172 C 74 152, 74 134, 62 122 C 48 110, 32 98, 30 80 C 28 62, 46 44, 66 32 C 76 26, 84 23, 92 22 Z";

const MapPinMarker: React.FC<{
  x: number;
  y: number;
  label: string;
  labelSide: "left" | "right";
  pop: number;
  frame: number;
  pulseColor?: string;
}> = ({
  x,
  y,
  label,
  labelSide,
  pop,
  frame,
  pulseColor = "#fbbf24",
}) => {
  if (pop <= 0.01) return null;
  const s = interpolate(pop, [0, 1], [0.2, 1]);
  const dropY = interpolate(pop, [0, 1], [-36, 0]);
  const pulse = (frame % 36) / 36;
  const isRight = labelSide === "right";
  const labelW = label.length * 15 + 28;
  const lx = isRight ? 26 : -(labelW + 26);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Pulsing radar ring at exact city coordinate */}
      <circle
        cx={0}
        cy={0}
        r={8 + pulse * 26}
        fill="none"
        stroke={pulseColor}
        strokeWidth={4}
        opacity={(1 - pulse) * 0.9 * Math.min(1, pop * 1.5)}
      />
      <circle cx={0} cy={0} r={6} fill={pulseColor} stroke={OUTLINE} strokeWidth={3} />

      {/* Dropping cel-shaded map teardrop pin */}
      <g transform={`translate(0, ${dropY}) scale(${s})`}>
        <path
          d="M 0 0 C -14 -16, -20 -26, -20 -36 A 20 20 0 1 1 20 -36 C 20 -26, 14 -16, 0 0 Z"
          fill="#e03131"
          stroke={OUTLINE}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <circle cx={0} cy={-36} r={7.5} fill="#ffde00" stroke={OUTLINE} strokeWidth={3} />
      </g>

      {/* Crisp city label tag with pointer */}
      <g
        transform={`scale(${Math.min(1, pop * 1.15)})`}
        opacity={Math.min(1, pop * 1.6)}
      >
        <line
          x1={isRight ? 10 : -10}
          y1={-12}
          x2={isRight ? 28 : -28}
          y2={-18}
          stroke={OUTLINE}
          strokeWidth={4}
        />
        <rect
          x={lx}
          y={-36}
          width={labelW}
          height={36}
          rx={10}
          fill="#26130a"
          stroke="#fbbf24"
          strokeWidth={3.5}
        />
        <text
          x={lx + labelW / 2}
          y={-11}
          textAnchor="middle"
          fill="#fff9e6"
          fontFamily="'Montserrat', 'Arial Black', sans-serif"
          fontWeight={900}
          fontSize={20}
          letterSpacing="0.5"
        >
          {label}
        </text>
      </g>
    </g>
  );
};

export const VietnamMapCard: React.FC<{
  mode: "north" | "migration";
  frame: number;
  fps: number;
  x: number;
  y: number;
  scale?: number;
}> = ({ mode, frame, fps, x, y, scale = 1 }) => {
  const cardPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.7 },
  });

  // Scene 03 ("north"): both Nam Dinh & Hanoi pins pop in together quickly
  const namDinhPop =
    mode === "north" && frame >= 4
      ? spring({
          frame: frame - 4,
          fps,
          config: { damping: 11, stiffness: 220, mass: 0.55 },
        })
      : 0;
  const hanoiPop =
    mode === "north"
      ? frame >= 10
        ? spring({
            frame: frame - 10,
            fps,
            config: { damping: 11, stiffness: 220, mass: 0.55 },
          })
        : 0
      : spring({
          frame: Math.max(0, frame - 8),
          fps,
          config: { damping: 13, stiffness: 190, mass: 0.6 },
        });

  // Scene 11 ("migration"): animated golden route draws south (f36 -> f86), then Saigon pin pops (f82)
  const routeDraw =
    mode === "migration"
      ? interpolate(frame, [36, 86], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        })
      : 0;

  const saigonPop =
    mode === "migration" && frame >= 80
      ? spring({
          frame: frame - 80,
          fps,
          config: { damping: 10, stiffness: 220, mass: 0.55 },
        })
      : 0;

  const routeLength = 340;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * interpolate(cardPop, [0, 1], [0.78, 1])})`}
      opacity={Math.min(1, cardPop * 1.5)}
    >
      {/* Warm Vintage Parchment Map Card Backing */}
      <rect
        x={-215}
        y={-245}
        width={430}
        height={490}
        rx={28}
        fill="#f5e6c8"
        fillOpacity={0.94}
        stroke={OUTLINE}
        strokeWidth={7}
      />
      <rect
        x={-201}
        y={-231}
        width={402}
        height={462}
        rx={20}
        fill="#cde5eb"
        stroke="#8c693e"
        strokeWidth={4}
      />

      {/* Subtle Map Grid & Compass Rose Accent */}
      {[-120, 0, 120].map((gy, i) => (
        <line
          key={`mg${i}`}
          x1={-200}
          y1={gy}
          x2={200}
          y2={gy}
          stroke="#7faab5"
          strokeWidth={2}
          strokeDasharray="6 8"
          opacity={0.45}
        />
      ))}
      <g transform="translate(-152, 178)" opacity={0.75}>
        <circle cx={0} cy={0} r={24} fill="#f5e6c8" stroke={OUTLINE} strokeWidth={3} />
        <polygon points="0,-20 6,0 0,20 -6,0" fill="#c9362b" stroke={OUTLINE} strokeWidth={2} />
        <polygon points="-20,0 0,-6 20,0 0,6" fill="#2b1910" />
        <text
          x={0}
          y={-27}
          textAnchor="middle"
          fill={OUTLINE}
          fontFamily="'Montserrat', sans-serif"
          fontWeight={900}
          fontSize={14}
        >
          N
        </text>
      </g>

      {/* Geographically Accurate S-Shaped Vietnam Silhouette (centered in card) */}
      <g transform="translate(-122, -230)">
        {/* Drop shadow */}
        <path
          d={VIETNAM_SILHOUETTE_PATH}
          fill="#5c828c"
          opacity={0.4}
          transform="translate(7, 9)"
        />
        {/* Lush green landmass */}
        <path
          d={VIETNAM_SILHOUETTE_PATH}
          fill="#6fa856"
          stroke={OUTLINE}
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
        {/* Subtle highland shading */}
        <path
          d="M 68 58 Q 108 62, 134 118 Q 108 165, 136 226 Q 178 278, 168 342"
          fill="none"
          stroke="#558c40"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={0.45}
        />
        {/* Phú Quốc Island */}
        <ellipse
          cx={76}
          cy={398}
          rx={6}
          ry={11}
          fill="#6fa856"
          stroke={OUTLINE}
          strokeWidth={3}
          transform="rotate(-14, 76, 398)"
        />

        {/* Scene 03: Highlight subtle connector between Hanoi & Nam Định */}
        {mode === "north" && (
          <line
            x1={112}
            y1={100}
            x2={130}
            y2={124}
            stroke="#fbbf24"
            strokeWidth={4}
            strokeDasharray="5 4"
          />
        )}

        {/* Scene 11: Animated 1954 Migration Route Path Drawing South from Hanoi to Saigon */}
        {mode === "migration" && routeDraw > 0 && (
          <path
            d="M 112 100 C 128 165, 168 232, 178 292 C 184 328, 168 354, 152 370"
            fill="none"
            stroke="#e03131"
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray={routeLength}
            strokeDashoffset={routeLength * (1 - routeDraw)}
          />
        )}

        {/* Pins & Labels */}
        {mode === "north" && (
          <>
            <MapPinMarker
              x={112}
              y={100}
              label="HANOI"
              labelSide="left"
              pop={hanoiPop}
              frame={frame}
            />
            <MapPinMarker
              x={130}
              y={124}
              label="NAM ĐỊNH"
              labelSide="right"
              pop={namDinhPop}
              frame={frame + 12}
            />
          </>
        )}

        {mode === "migration" && (
          <>
            {/* Compact Northern Origin Dot (Hanoi) */}
            <circle cx={112} cy={100} r={8} fill="#fbbf24" stroke={OUTLINE} strokeWidth={3.5} />
            <g opacity={Math.min(1, hanoiPop * 1.5)}>
              <rect x={14} y={84} width={84} height={30} rx={8} fill="#26130a" stroke="#fbbf24" strokeWidth={2.5} />
              <text
                x={56}
                y={105}
                textAnchor="middle"
                fill="#fde68a"
                fontFamily="'Montserrat', sans-serif"
                fontWeight={900}
                fontSize={16}
              >
                NORTH
              </text>
            </g>

            {/* Southern Destination Pin: SAIGON */}
            <MapPinMarker
              x={152}
              y={370}
              label="SAIGON"
              labelSide="left"
              pop={saigonPop}
              frame={frame}
            />
          </>
        )}
      </g>

      {/* Top Header Strip */}
      <rect
        x={-112}
        y={-265}
        width={224}
        height={44}
        rx={14}
        fill="#26130a"
        stroke="#fbbf24"
        strokeWidth={4.5}
      />
      <text
        x={0}
        y={-236}
        textAnchor="middle"
        fill="#fde68a"
        fontFamily="'Montserrat', 'Arial Black', sans-serif"
        fontWeight={900}
        fontSize={24}
        letterSpacing="1.5"
      >
        {mode === "north" ? "VIETNAM" : "1954 • SOUTH"}
      </text>
    </g>
  );
};

// ============================================================================
// CEL-SHADED WORLD MAP CARD WITH VIETNAM PINNED + WAVING VIETNAM FLAG (SCENE 01)
// ============================================================================

export const WorldMapVietnamCard: React.FC<{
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
    frame >= 5
      ? spring({
          frame: frame - 5,
          fps,
          config: { damping: 10, stiffness: 230, mass: 0.5 },
        })
      : 0;
  const flagPop =
    frame >= 8
      ? spring({
          frame: frame - 8,
          fps,
          config: { damping: 12, stiffness: 200, mass: 0.55 },
        })
      : 0;

  // Vietnam exact coordinates inside the -220..+220 x -115..+115 world map projection:
  // ~106°E, ~16°N => (116, 12)
  const vnX = 116;
  const vnY = 12;
  const pulse = (frame % 32) / 32;

  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale * interpolate(cardPop, [0, 1], [0.75, 1])})`}
      opacity={Math.min(1, cardPop * 1.5)}
    >
      {/* Drop shadow */}
      <rect
        x={-230}
        y={-124}
        width={460}
        height={248}
        rx={24}
        fill="#120804"
        opacity={0.48}
        transform="translate(8, 12)"
      />

      {/* Vintage Parchment Frame */}
      <rect
        x={-230}
        y={-124}
        width={460}
        height={248}
        rx={24}
        fill="#f5e6c8"
        stroke={OUTLINE}
        strokeWidth={6.5}
      />
      {/* Ocean Blue Canvas */}
      <rect
        x={-216}
        y={-110}
        width={432}
        height={220}
        rx={16}
        fill="#b8dce6"
        stroke="#8c693e"
        strokeWidth={3.5}
      />

      {/* Subtle Latitude & Longitude Graticule */}
      {[-55, 0, 55].map((gy, i) => (
        <line
          key={`wlat${i}`}
          x1={-214}
          y1={gy}
          x2={214}
          y2={gy}
          stroke="#7ba8b5"
          strokeWidth={1.8}
          strokeDasharray="5 7"
          opacity={0.5}
        />
      ))}
      {[-110, 0, 110].map((gx, i) => (
        <line
          key={`wlon${i}`}
          x1={gx}
          y1={-108}
          x2={gx}
          y2={108}
          stroke="#7ba8b5"
          strokeWidth={1.8}
          strokeDasharray="5 7"
          opacity={0.5}
        />
      ))}

      {/* Cel-Shaded World Continents */}
      <g fill="#74a859" stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round">
        {/* North America */}
        <path d="M -204 -78 C -185 -95, -135 -96, -108 -78 C -98 -62, -112 -40, -124 -26 C -134 -14, -132 -2, -122 8 L -132 14 C -148 4, -162 -16, -172 -34 C -188 -46, -206 -58, -204 -78 Z" />
        {/* Greenland */}
        <path d="M -92 -95 C -78 -102, -58 -96, -62 -80 C -72 -74, -88 -80, -92 -95 Z" />
        {/* South America */}
        <path d="M -124 18 C -106 16, -86 30, -82 48 C -80 68, -94 90, -108 102 C -118 92, -120 68, -126 48 C -132 34, -132 22, -124 18 Z" />
        {/* Europe */}
        <path d="M -32 -84 C -12 -94, 16 -92, 34 -76 C 32 -60, 16 -46, -4 -44 C -18 -42, -30 -52, -32 -66 Z" />
        {/* Africa */}
        <path d="M -34 -34 C -10 -40, 18 -34, 34 -14 C 42 4, 30 34, 18 64 C 8 76, -4 72, -10 54 C -16 32, -20 18, -32 8 C -42 -4, -44 -22, -34 -34 Z" />
        {/* Asia (with India & Southeast Asian Indochina Peninsula clearly defined!) */}
        <path d="M 32 -82 C 74 -96, 138 -94, 186 -72 C 194 -52, 174 -30, 152 -16 C 142 -6, 132 10, 122 22 C 114 26, 108 18, 104 8 C 98 18, 92 22, 86 12 C 80 2, 74 -4, 66 12 C 58 20, 50 12, 46 -2 C 36 -12, 26 -24, 24 -42 C 22 -58, 24 -72, 32 -82 Z" />
        {/* Maritime SE Asia (Indonesia & Philippines accents) */}
        <ellipse cx={128} cy={42} rx={16} ry={5} transform="rotate(14, 128, 42)" />
        <ellipse cx={144} cy={18} rx={4} ry={9} />
        {/* Japan */}
        <path d="M 164 -44 C 172 -38, 174 -24, 166 -16 C 160 -22, 160 -36, 164 -44 Z" />
        {/* Australia */}
        <path d="M 134 56 C 154 50, 178 56, 184 74 C 184 92, 164 100, 144 96 C 128 92, 124 72, 134 56 Z" />
      </g>

      {/* Vietnam Highlighted Glow Dot on SE Asian Mainland Coast */}
      <circle
        cx={vnX}
        cy={vnY}
        r={7 + pulse * 24}
        fill="none"
        stroke="#ffde00"
        strokeWidth={3.5}
        opacity={(1 - pulse) * 0.95}
      />
      <circle cx={vnX} cy={vnY} r={6} fill="#da251d" stroke="#ffde00" strokeWidth={2.5} />

      {/* Dropping Red & Gold Map Pin Right on Vietnam */}
      {pinPop > 0.01 && (
        <g
          transform={`translate(${vnX}, ${vnY + interpolate(pinPop, [0, 1], [-42, 0])}) scale(${interpolate(pinPop, [0, 1], [0.25, 1.05])})`}
        >
          <path
            d="M 0 0 C -14 -16, -20 -26, -20 -36 A 20 20 0 1 1 20 -36 C 20 -26, 14 -16, 0 0 Z"
            fill="#e03131"
            stroke={OUTLINE}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <circle cx={0} cy={-36} r={7.5} fill="#ffde00" stroke={OUTLINE} strokeWidth={3} />
        </g>
      )}

      {/* Crisp "VIETNAM" Label Tag Pointing to Pin */}
      {pinPop > 0.1 && (
        <g opacity={Math.min(1, pinPop * 1.4)}>
          <rect
            x={-204}
            y={-144}
            width={176}
            height={42}
            rx={13}
            fill="#26130a"
            stroke="#fbbf24"
            strokeWidth={4}
          />
          <text
            x={-116}
            y={-116}
            textAnchor="middle"
            fill="#fde68a"
            fontFamily="'Montserrat', 'Arial Black', sans-serif"
            fontWeight={900}
            fontSize={23}
            letterSpacing="1.2"
          >
            VIETNAM
          </text>
        </g>
      )}

      {/* Waving Vietnam Flag Mounted Beside the World Map */}
      {flagPop > 0.01 && (
        <WavingFlag
          country="vietnam"
          frame={frame}
          idPrefix="p1_world"
          x={288}
          y={-34}
          scale={interpolate(flagPop, [0, 1], [0.3, 0.84])}
          opacity={Math.min(1, flagPop * 1.6)}
        />
      )}
    </g>
  );
};

// ============================================================================
// KINETIC SUBTITLE OVERLAY (Bottom: 320px, maxWidth: 860px, 64px, #FBBF24)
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
    config: { damping: 16, stiffness: 260, mass: 0.5 },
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
          maxWidth: 860,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "14px 26px",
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
                fontSize: 64,
                lineHeight: 1.12,
                textTransform: "uppercase",
                letterSpacing: "0.01em",
                color: isActive ? "#FBBF24" : "#FFFFFF",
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
