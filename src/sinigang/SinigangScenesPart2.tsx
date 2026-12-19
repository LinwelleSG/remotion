import React, { useEffect } from "react";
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

// ============================================================================
// EDITORIAL PALETTE, TYPOGRAPHY & SHARED TYPES
// ============================================================================

export const SINIGANG_PALETTE = {
  cream: "#FAF5EB",
  warmPaper: "#F1E8D7",
  charcoal: "#1A1512",
  charcoalSoft: "#261E19",
  amber: "#C86D2D",
  amberBright: "#E58B42",
  amberDeep: "#8E4315",
  brothLight: "#F2D9A2",
  brothMid: "#DFB56A",
  brothDeep: "#B58237",
  kamiasGreen: "#5A8F3D",
  kamiasLight: "#93C26E",
  kamiasDark: "#3B6225",
  chiliRed: "#D93829",
  gold: "#E8B949",
  ink: "#231B16",
  muted: "#7A6D61",
  phBlue: "#0038A8",
  phRed: "#CE1126",
  phGold: "#FCD116",
} as const;

export const FONT_SANS = "'Montserrat', 'Arial Black', sans-serif";
export const FONT_SERIF = "'Playfair Display', Georgia, serif";

export interface CaptionSegment {
  startSec: number;
  endSec: number;
  words: string[];
}

let fontsLoaded = false;

export const useLoadSinigangFonts = () => {
  useEffect(() => {
    if (fontsLoaded || typeof document === "undefined") return;
    const handle = delayRender("Load Montserrat & Playfair Display for Sinigang");
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@700;800;900&family=Playfair+Display:ital,wght@0,600;0,700;1,500;1,600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const done = () => {
      fontsLoaded = true;
      continueRender(handle);
    };

    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 1500)),
      ]).then(done);
    } else {
      setTimeout(done, 400);
    }
  }, []);
};

// ============================================================================
// SUBTLE EDITORIAL GRAIN & STEAM RIBBONS
// ============================================================================

export const EditorialGrain: React.FC<{ id: string; opacity?: number }> = ({
  id,
  opacity = 0.055,
}) => (
  <svg
    viewBox="0 0 1080 1920"
    width={1080}
    height={1920}
    style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity }}
  >
    <filter id={id}>
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.82"
        numOctaves="2"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
    </filter>
    <rect width="1080" height="1920" filter={`url(#${id})`} />
  </svg>
);

export const SteamRibbons: React.FC<{
  frame: number;
  cx?: number;
  baseY?: number;
  spread?: number;
  height?: number;
  color?: string;
  opacity?: number;
}> = ({
  frame,
  cx = 540,
  baseY = 820,
  spread = 115,
  height = 240,
  color = "#FAF5EB",
  opacity = 0.5,
}) => {
  const streams = [
    { dx: -spread, phase: 0, w: 11 },
    { dx: -spread * 0.25, phase: 22, w: 15 },
    { dx: spread * 0.35, phase: 44, w: 13 },
    { dx: spread, phase: 60, w: 10 },
  ];

  return (
    <g style={{ pointerEvents: "none" }}>
      {streams.map((s, idx) => {
        const raw = (((frame + s.phase) % 90) + 90) % 90;
        const p = raw / 90;
        const rise = p * height;
        const sway1 = Math.sin(frame * 0.08 + idx * 1.6) * 26;
        const sway2 = Math.cos(frame * 0.07 + idx * 2.1) * 30;
        const alpha = interpolate(p, [0, 0.22, 0.72, 1], [0, 1, 0.72, 0]) * opacity;
        const x0 = cx + s.dx;
        const y0 = baseY - rise * 0.35;
        return (
          <path
            key={idx}
            d={`M ${x0} ${y0} C ${x0 + sway1} ${y0 - 65}, ${x0 - sway2} ${y0 - 125}, ${x0 + sway1 * 0.7} ${y0 - 195}`}
            fill="none"
            stroke={color}
            strokeWidth={s.w}
            strokeLinecap="round"
            opacity={alpha}
          />
        );
      })}
    </g>
  );
};

// ============================================================================
// AUTHENTIC WAVING PHILIPPINE FLAG (Blue/Red + White Triangle + 8-Ray Sun + 3 Stars)
// ============================================================================

export const PhilippineFlag: React.FC<{
  frame: number;
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
  showPole?: boolean;
  poleHeight?: number;
}> = ({
  frame,
  idPrefix,
  x,
  y,
  scale = 1,
  showPole = false,
  poleHeight = 260,
}) => {
  const w = 188;
  const h = 104;
  const hw = w / 2;
  const hh = h / 2;
  const w1 = Math.sin(frame * 0.2) * 5;
  const w2 = Math.cos(frame * 0.2) * 5;
  const clipId = `${idPrefix}_phf`;

  const clothPath = `M ${-hw} ${-hh} C ${-hw * 0.3} ${-hh + w1}, ${hw * 0.3} ${-hh - w2}, ${hw} ${-hh + w1 * 0.6} L ${hw} ${hh + w1 * 0.6} C ${hw * 0.3} ${hh - w2}, ${-hw * 0.3} ${hh + w1}, ${-hw} ${hh} Z`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {showPole && (
        <g>
          <rect x={-hw - 10} y={-hh - 8} width={10} height={poleHeight} rx={4} fill="#8B6B48" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} />
          <circle cx={-hw - 5} cy={-hh - 12} r={8} fill={SINIGANG_PALETTE.phGold} stroke={SINIGANG_PALETTE.ink} strokeWidth={3} />
        </g>
      )}
      <defs>
        <clipPath id={clipId}>
          <path d={clothPath} />
        </clipPath>
        <linearGradient id={`${clipId}_sh`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="38%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="72%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      <path d={clothPath} fill="#0F0B09" opacity={0.28} transform="translate(5, 7)" />
      <g clipPath={`url(#${clipId})`}>
        {/* Royal Blue (Peace, Top) & Scarlet Red (Valor, Bottom) */}
        <rect x={-hw - 8} y={-hh - 12} width={w + 16} height={hh + 12} fill={SINIGANG_PALETTE.phBlue} />
        <rect x={-hw - 8} y={0} width={w + 16} height={hh + 12} fill={SINIGANG_PALETTE.phRed} />
        {/* White Hoist Equilateral Triangle */}
        <polygon points={`${-hw},${-hh - 8} ${-hw + 82},0 ${-hw},${hh + 8}`} fill="#FFFFFF" />
        {/* Golden 8-Ray Philippine Sun */}
        <g transform={`translate(${-hw + 29}, 0)`}>
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i * Math.PI) / 4;
            return (
              <line
                key={i}
                x1={Math.cos(ang) * 7}
                y1={Math.sin(ang) * 7}
                x2={Math.cos(ang) * 18}
                y2={Math.sin(ang) * 18}
                stroke={SINIGANG_PALETTE.phGold}
                strokeWidth={3.5}
                strokeLinecap="round"
              />
            );
          })}
          <circle cx={0} cy={0} r={9.5} fill={SINIGANG_PALETTE.phGold} />
        </g>
        {/* 3 Golden Five-Pointed Stars at Triangle Corners */}
        {[
          [-hw + 12, -hh + 18],
          [-hw + 12, hh - 18],
          [-hw + 62, 0],
        ].map(([sx, sy], i) => (
          <circle key={i} cx={sx} cy={sy} r={4.6} fill={SINIGANG_PALETTE.phGold} />
        ))}
        <rect x={-hw - 10} y={-hh - 14} width={w + 20} height={h + 28} fill={`url(#${clipId}_sh)`} />
      </g>
      <path d={clothPath} fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

// ============================================================================
// AUTHENTIC TOP-DOWN FILIPINO SINIGANG BOWL
// Real translucent hazy ivory-gold tamarind broth (cloudy from gabi starch —
// NEVER dark brown curry!), purple talong slices, lush kangkong, quartered
// ripe red tomatoes, labanos white daikon, whole okra, sitaw beans, translucent
// onion petals, siling haba finger chili, & tender pork rib/belly cuts!
// ============================================================================

export const SinigangBowl: React.FC<{
  idPrefix: string;
  frame: number;
  cx?: number;
  cy?: number;
  scale?: number;
  showSteam?: boolean;
}> = ({
  idPrefix,
  frame,
  cx = 540,
  cy = 960,
  scale = 1,
  showSteam = true,
}) => {
  const breathe = 1 + Math.sin(frame * 0.09) * 0.01;
  const rippleR = 92 + ((frame * 1.25) % 148);
  const rippleOp = interpolate((frame * 1.25) % 148, [0, 35, 148], [0, 0.42, 0]);

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale * breathe})`}>
      <defs>
        <radialGradient id={`${idPrefix}_ceramic`} cx="35%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="68%" stopColor="#F2ECE0" />
          <stop offset="100%" stopColor="#C4B69F" />
        </radialGradient>
        {/* AUTHENTIC HAZY IVORY-GOLD SINIGANG BROTH (slightly tangy amber + cloudy gabi starch) */}
        <radialGradient id={`${idPrefix}_broth`} cx="46%" cy="40%" r="62%">
          <stop offset="0%" stopColor="#F8E7B9" />
          <stop offset="48%" stopColor="#E6C37B" />
          <stop offset="82%" stopColor="#C79647" />
          <stop offset="100%" stopColor="#9A6B29" />
        </radialGradient>
        <radialGradient id={`${idPrefix}_sheen`} cx="30%" cy="26%" r="54%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Tabletop Drop Shadow */}
      <ellipse cx={10} cy={22} rx={304} ry={296} fill="#000000" opacity={0.42} />

      {/* Outer Classic Filipino Ceramic Soup Bowl */}
      <circle cx={0} cy={0} r={294} fill={`url(#${idPrefix}_ceramic)`} stroke={SINIGANG_PALETTE.ink} strokeWidth={8.5} />
      {/* Subtle Cobalt-Blue / Terracotta Rim Detail */}
      <circle cx={0} cy={0} r={272} fill="none" stroke={SINIGANG_PALETTE.phBlue} strokeWidth={4} opacity={0.35} />
      <circle cx={0} cy={0} r={264} fill="none" stroke={SINIGANG_PALETTE.amber} strokeWidth={2.5} opacity={0.35} />

      {/* Hazy Pale Golden Sour Broth Surface */}
      <circle cx={0} cy={0} r={250} fill={`url(#${idPrefix}_broth)`} stroke={SINIGANG_PALETTE.ink} strokeWidth={6.5} />

      {/* Gentle Cloudy Starch Broth Swirls + Simmer Ripple */}
      <path
        d="M -178 -42 Q -68 -134, 48 -68 T 182 -12"
        fill="none"
        stroke="#FFFDF4"
        strokeWidth={18}
        opacity={0.16}
        strokeLinecap="round"
      />
      <path
        d="M -154 84 Q -24 146, 118 82"
        fill="none"
        stroke="#FFFDF4"
        strokeWidth={14}
        opacity={0.14}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={rippleR} fill="none" stroke="#FFFBEB" strokeWidth={3} opacity={rippleOp} />

      {/* Savory Micro Oil Beads (Glistening Pork/Tomato Sheen) */}
      {[
        [-188, -68, 8],
        [-164, -92, 4.5],
        [176, -86, 7.5],
        [192, -60, 4.5],
        [-146, 148, 8.5],
        [152, 134, 9],
        [-28, -206, 6],
        [46, 206, 7],
      ].map(([ox, oy, or], i) => (
        <circle key={`ob_${i}`} cx={ox} cy={oy} r={or} fill="#F59E0B" opacity={0.44} stroke="#FFFBEB" strokeWidth={1.6} />
      ))}

      {/* 1. LONG PAIRS OF EMERALD STRING BEANS (SITAW) */}
      {[
        { d: "M -182 -118 Q -98 -176, -10 -142", r: 0 },
        { d: "M 54 176 Q 134 152, 186 78", r: 0 },
        { d: "M -166 78 Q -122 148, -48 182", r: 0 },
      ].map((st, i) => (
        <React.Fragment key={`sit_${i}`}>
          <path d={st.d} fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={18} strokeLinecap="round" />
          <path d={st.d} fill="none" stroke="#4F8A32" strokeWidth={11} strokeLinecap="round" />
          <path d={st.d} fill="none" stroke="#A3D477" strokeWidth={3} strokeLinecap="round" opacity={0.55} />
        </React.Fragment>
      ))}

      {/* 2. PURPLE-SKINNED EGGPLANT (TALONG) DIAGONAL SLICES — Huge Sinigang Giveaway! */}
      {[
        { x: -124, y: -28, rot: -26 },
        { x: 118, y: 12, rot: 34 },
      ].map((tl, i) => (
        <g key={`tl_${i}`} transform={`translate(${tl.x}, ${tl.y}) rotate(${tl.rot})`}>
          <ellipse cx={0} cy={0} rx={52} ry={34} fill="#5B2168" stroke={SINIGANG_PALETTE.ink} strokeWidth={5.5} />
          <ellipse cx={0} cy={0} rx={42} ry={26} fill="#EFE6CC" stroke="#9C7BA6" strokeWidth={2.5} />
          {/* Delicate eggplant inner seed dots */}
          {[-14, 0, 14].map((dx, si) => (
            <circle key={si} cx={dx} cy={(si % 2 === 0 ? -4 : 4)} r={2.5} fill="#C4B28F" />
          ))}
        </g>
      ))}

      {/* 3. GENEROUS TENDER PORK BELLY / RIB CUTS (LIEMPO — Unmistakable Cream Fat + Rosy Meat + Bone!) */}
      <g transform="translate(-44, 18) rotate(-14)">
        <path
          d="M -92 -24 C -74 -64, 52 -66, 86 -26 C 98 6, 72 56, 22 60 C -42 64, -98 32, -92 -24 Z"
          fill="#8E4E3A"
          stroke={SINIGANG_PALETTE.ink}
          strokeWidth={6}
        />
        {/* Thick White Fat Layer & Rib Skin */}
        <path d="M -82 -14 C -24 -36, 40 -34, 78 -8" fill="none" stroke="#FBF2E3" strokeWidth={18} strokeLinecap="round" />
        {/* Secondary Tender Pink-Brown Lean Streak */}
        <path d="M -72 16 C -16 2, 36 4, 68 24" fill="none" stroke="#C16F58" strokeWidth={14} strokeLinecap="round" />
        {/* Cut White Rib Bone End */}
        <ellipse cx={-56} cy={-26} rx={17} ry={11} fill="#FAF5EB" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} />
      </g>
      <g transform="translate(86, -78) rotate(24)">
        <path
          d="M -58 -16 C -42 -42, 36 -42, 54 -14 C 60 12, 38 38, 0 38 C -38 38, -62 12, -58 -16 Z"
          fill="#A05A45"
          stroke={SINIGANG_PALETTE.ink}
          strokeWidth={5.5}
        />
        <path d="M -46 -8 Q 0 -22, 46 -6" fill="none" stroke="#FBF2E3" strokeWidth={13} strokeLinecap="round" />
      </g>

      {/* 4. SOFT CREAMY GABI (TARO) CHUNK */}
      <g transform="translate(-8, -112) rotate(12)">
        <path d="M -32 -16 C -18 -34, 24 -32, 34 -12 C 40 14, 22 28, -4 26 C -28 24, -40 4, -32 -16 Z" fill="#F2E7D5" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
        <circle cx={-8} cy={-2} r={3} fill="#9C8798" opacity={0.48} />
        <circle cx={12} cy={6} r={2.5} fill="#9C8798" opacity={0.48} />
      </g>

      {/* 5. TRANSLUCENT WHITE RADISH (LABANOS) ROUNDS & HALF-MOONS */}
      {[
        { x: -132, y: 84, r: -30 },
        { x: 38, y: 128, r: 18 },
        { x: 146, y: -22, r: 58 },
      ].map((lb, i) => (
        <g key={`lb_${i}`} transform={`translate(${lb.x}, ${lb.y}) rotate(${lb.r})`}>
          <path d="M -38 14 A 38 38 0 0 1 38 14 Z" fill="#FFFDF8" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M -28 10 A 28 28 0 0 1 28 10" fill="none" stroke="#E2DAC8" strokeWidth={3} />
        </g>
      ))}

      {/* 6. SOFTENED TRANSLUCENT RED-PURPLE ONION PETALS */}
      {[
        { x: -32, y: -44, r: -28 },
        { x: 124, y: 98, r: 42 },
      ].map((on, i) => (
        <path
          key={`on_${i}`}
          d="M -28 12 Q 0 -20, 28 12"
          fill="none"
          stroke="#F4DCE6"
          strokeWidth={11}
          strokeLinecap="round"
          transform={`translate(${on.x}, ${on.y}) rotate(${on.r})`}
          opacity={0.92}
        />
      ))}

      {/* 7. JUICY QUARTERED RIPE RED TOMATO (KAMATIS) WEDGES */}
      {[
        { x: 24, y: -12, r: -16 },
        { x: -72, y: -102, r: 34 },
        { x: -38, y: 132, r: 18 },
      ].map((tm, i) => (
        <g key={`tm_${i}`} transform={`translate(${tm.x}, ${tm.y}) rotate(${tm.r})`}>
          <path d="M -46 12 A 48 40 0 0 1 46 12 C 26 30, -26 30, -46 12 Z" fill="#D93829" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinejoin="round" />
          <path d="M -32 9 A 32 24 0 0 1 32 9" fill="#F27966" opacity={0.85} />
          <circle cx={-12} cy={4} r={3.2} fill="#FEF08A" />
          <circle cx={10} cy={2} r={3.2} fill="#FEF08A" />
        </g>
      ))}

      {/* 8. CRISP STAR-POD OKRA */}
      <g transform="translate(88, 66) rotate(-32)">
        <path d="M -42 -10 L 34 -6 C 48 -4, 48 12, 32 14 L -42 12 Z" fill="#6AA13F" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round" />
        <rect x={-52} y={-10} width={14} height={22} rx={5} fill="#4D7A2A" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
        <line x1={-30} y1={2} x2={26} y2={4} stroke="#B5E087" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      </g>

      {/* 9. LUSH EMERALD WATER SPINACH (KANGKONG) STEMS & POINTED LEAVES */}
      {[
        { x: -164, y: -4, r: -18, s: 1.08 },
        { x: -146, y: -58, r: -52, s: 0.92 },
        { x: 158, y: 24, r: 122, s: 0.96 },
        { x: 136, y: -118, r: 34, s: 0.98 },
        { x: 24, y: 174, r: 158, s: 0.92 },
      ].map((lf, i) => (
        <g key={`kk_${i}`} transform={`translate(${lf.x}, ${lf.y}) rotate(${lf.r}) scale(${lf.s})`}>
          <path d="M -48 0 C -18 -34, 24 -28, 56 0 C 24 28, -18 34, -48 0 Z" fill="#467E28" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round" />
          <line x1={-36} y1={0} x2={42} y2={0} stroke="#A8D97C" strokeWidth={3} strokeLinecap="round" />
        </g>
      ))}

      {/* 10. ICONIC CURVED GREEN FINGER CHILI (SILING HABA) FLOATING FRONT & CENTER */}
      <g transform="translate(22, -62) rotate(-20)">
        <path d="M -78 10 C -30 -18, 38 -20, 84 6 C 44 20, -28 24, -78 10 Z" fill="#72B03B" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -54 2 Q 0 -11, 52 2" fill="none" stroke="#C6F08A" strokeWidth={4} strokeLinecap="round" opacity={0.68} />
        <path d="M -78 10 L -96 -4" fill="none" stroke="#3B6225" strokeWidth={7} strokeLinecap="round" />
      </g>

      {/* Glossy Liquid Broth Highlight */}
      <circle cx={-38} cy={-44} r={212} fill={`url(#${idPrefix}_sheen)`} style={{ pointerEvents: "none" }} />

      {/* Delicate Oscillating Steam Ribbons */}
      {showSteam && (
        <g transform="translate(0, -110)">
          <SteamRibbons frame={frame} cx={0} baseY={40} spread={125} height={215} opacity={0.54} />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// AUTHENTIC FILIPINO TERRACOTTA CLAY POT (PALAYOK) WITH STEAMING SINIGANG
// ============================================================================

export const PalayokPot: React.FC<{
  idPrefix: string;
  frame: number;
  x?: number;
  y?: number;
  scale?: number;
}> = ({ idPrefix, frame, x = 540, y = 1090, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}_clay`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9E4A2C" />
        <stop offset="32%" stopColor="#C86D43" />
        <stop offset="68%" stopColor="#AE5330" />
        <stop offset="100%" stopColor="#6D2F19" />
      </linearGradient>
      <radialGradient id={`${idPrefix}_soupTop`} cx="45%" cy="40%" r="58%">
        <stop offset="0%" stopColor="#F8E7B9" />
        <stop offset="65%" stopColor="#E1BC72" />
        <stop offset="100%" stopColor="#B88435" />
      </radialGradient>
    </defs>

    {/* Subtle Tabletop Shadow */}
    <ellipse cx={6} cy={184} rx={228} ry={34} fill="#2A180D" opacity={0.42} />

    {/* Traditional Woven Rattan Trivet Ring */}
    <ellipse cx={0} cy={168} rx={165} ry={28} fill="#8C6239" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
    <ellipse cx={0} cy={162} rx={142} ry={20} fill="#B88A56" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />

    {/* Rounded Hand-Thrown Terracotta Palayok Belly */}
    <path
      d="M -182 -26 C -268 42, -252 162, 0 172 C 252 162, 268 42, 182 -26 Z"
      fill={`url(#${idPrefix}_clay)`}
      stroke={SINIGANG_PALETTE.ink}
      strokeWidth={9}
      strokeLinejoin="round"
    />
    {/* Authentic Wood-Fired Soot Shading Along Bottom */}
    <path
      d="M -195 102 C -152 160, 152 160, 195 102 C 166 154, -166 154, -195 102 Z"
      fill="#3B1D12"
      opacity={0.45}
    />
    {/* Subtle Warm Terracotta Highlight */}
    <path d="M -148 28 C -166 68, -148 112, -104 134" fill="none" stroke="#E89B6E" strokeWidth={12} strokeLinecap="round" opacity={0.45} />

    {/* Iconic Flared Palayok Neck & Wide Lip Rim */}
    <path
      d="M -178 -22 L -196 -54 C -196 -86, 196 -86, 196 -54 L 178 -22 Z"
      fill="#B85D38"
      stroke={SINIGANG_PALETTE.ink}
      strokeWidth={8}
      strokeLinejoin="round"
    />
    <ellipse cx={0} cy={-54} rx={198} ry={48} fill="#D4794E" stroke={SINIGANG_PALETTE.ink} strokeWidth={8} />

    {/* Hazy Golden Sinigang Broth & Authentic Ingredients Peeking Out of the Palayok! */}
    <ellipse cx={0} cy={-50} rx={174} ry={34} fill={`url(#${idPrefix}_soupTop)`} stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
    {/* Kangkong Leaves Draping Lushly Over Clay Rim */}
    <path d="M -142 -58 C -186 -98, -158 -134, -112 -98 Z" fill="#467E28" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
    <path d="M 118 -56 C 174 -92, 186 -52, 134 -34 Z" fill="#5A8F3D" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
    {/* Tomato Wedge, Eggplant, Labanos & Siling Haba */}
    <path d="M -78 -48 A 32 24 0 0 1 -16 -48 Z" fill="#D93829" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <ellipse cx={58} cy={-48} rx={30} ry={16} fill="#5B2168" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <ellipse cx={58} cy={-48} rx={21} ry={10} fill="#EFE6CC" />
    <path d="M -20 -64 C 24 -76, 78 -72, 114 -54 C 78 -44, 18 -46, -20 -64 Z" fill="#72B03B" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
    {/* Pork Rib Peak */}
    <path d="M -42 -48 C -22 -74, 34 -74, 48 -46 Z" fill="#9A533E" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
    <path d="M -28 -58 Q 4 -68, 36 -56" fill="none" stroke="#FAF2E3" strokeWidth={7} strokeLinecap="round" />

    {/* Tall Delicate Rising Steam */}
    <SteamRibbons frame={frame} cx={0} baseY={-95} spread={96} height={240} opacity={0.62} />
  </g>
);

// ============================================================================
// EDITORIAL BOTANICAL & PROTEIN SVG ILLUSTRATIONS
// ============================================================================

export const PorkBellyIcon: React.FC<{ x?: number; y?: number; scale?: number; opacity?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
  opacity = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={6} cy={78} rx={125} ry={22} fill="#000000" opacity={0.18} />
    <path d="M -126 -30 C -118 -72, 118 -76, 128 -26 L 122 52 C 110 78, -110 78, -124 48 Z" fill="#F3C9BA" stroke={SINIGANG_PALETTE.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -122 -30 C -116 -68, 114 -72, 124 -26 L 118 -8 C 48 -24, -48 -24, -120 -8 Z" fill="#C8824B" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
    <path d="M -120 4 Q 0 -10, 120 4 L 120 26 Q 0 12, -120 26 Z" fill="#FAF2E6" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <path d="M -120 26 Q 0 12, 120 26 L 118 52 Q 0 68, -118 52 Z" fill="#9E4234" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
  </g>
);

export const BangusFishIcon: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  idPrefix?: string;
}> = ({ x = 0, y = 0, scale = 1, idPrefix = "bng" }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}_body`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#4A6B82" />
        <stop offset="44%" stopColor="#B8CEDB" />
        <stop offset="78%" stopColor="#F1F5F9" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
    </defs>

    <path d="M 135 -10 L 228 -76 C 210 -22, 198 -4, 186 0 C 198 4, 210 22, 228 76 L 135 12 Z" fill="#7A9CB2" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -36 -54 L 6 -102 L 48 -46 Z" fill="#7A9CB2" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 48 48 L 82 78 L 104 38 Z" fill="#94B0C2" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -188 2 C -144 -76, 62 -76, 152 -12 C 160 -2, 160 8, 152 14 C 62 78, -144 76, -188 2 Z" fill={`url(#${idPrefix}_body)`} stroke={SINIGANG_PALETTE.ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -112 -4 C -32 -18, 56 -16, 134 -2" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.72} strokeLinecap="round" />
    <path d="M -52 -32 Q -38 -20, -52 -8 M 2 -32 Q 16 -20, 2 -8 M 56 -26 Q 70 -16, 56 -6" fill="none" stroke="#64748B" strokeWidth={3} opacity={0.45} />
    <path d="M -118 -34 C -94 -8, -94 18, -118 38" fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinecap="round" />
    <path d="M -98 18 L -42 38 L -82 48 Z" fill="#CBD5E1" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round" />
    <circle cx={-146} cy={-10} r={14} fill="#FFFFFF" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <circle cx={-148} cy={-10} r={6.5} fill={SINIGANG_PALETTE.ink} />
    <circle cx={-151} cy={-13} r={2.5} fill="#FFFFFF" />
  </g>
);

export const TamarindPodIcon: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <g transform="translate(-84, -46) rotate(-26)">
      <line x1={0} y1={0} x2={-98} y2={0} stroke={SINIGANG_PALETTE.kamiasDark} strokeWidth={4.5} strokeLinecap="round" />
      {[-20, -44, -68, -88].map((lx, i) => (
        <React.Fragment key={i}>
          <ellipse cx={lx} cy={-12} rx={14} ry={7} fill={SINIGANG_PALETTE.kamiasGreen} stroke={SINIGANG_PALETTE.ink} strokeWidth={3} transform={`rotate(-18, ${lx}, -12)`} />
          <ellipse cx={lx} cy={12} rx={14} ry={7} fill={SINIGANG_PALETTE.kamiasGreen} stroke={SINIGANG_PALETTE.ink} strokeWidth={3} transform={`rotate(18, ${lx}, 12)`} />
        </React.Fragment>
      ))}
    </g>
    <path d="M -112 42 C -122 -24, -68 -64, -28 -36 C -2 -62, 54 -56, 72 -22 C 114 -32, 128 24, 96 54 C 66 78, 28 54, 4 38 C -24 66, -98 84, -112 42 Z" fill="#A46434" stroke={SINIGANG_PALETTE.ink} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={-48} cy={14} rx={28} ry={22} fill="#4B2009" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <ellipse cx={16} cy={4} rx={28} ry={22} fill="#4B2009" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <ellipse cx={72} cy={20} rx={22} ry={18} fill="#4B2009" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <ellipse cx={-48} cy={8} rx={12} ry={7} fill="#D97706" opacity={0.55} />
    <ellipse cx={16} cy={-2} rx={12} ry={7} fill="#D97706" opacity={0.55} />
  </g>
);

export const KamiasFruitIcon: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M -52 -66 Q 0 -46, 56 -64" fill="none" stroke="#5C3D24" strokeWidth={7} strokeLinecap="round" />
    {[
      { dx: -34, dy: 4, rot: -16, sc: 0.94 },
      { dx: 34, dy: 6, rot: 18, sc: 0.92 },
      { dx: 0, dy: 18, rot: 2, sc: 1.06 },
    ].map((f, i) => (
      <g key={i} transform={`translate(${f.dx}, ${f.dy}) rotate(${f.rot}) scale(${f.sc})`}>
        <rect x={-22} y={-52} width={44} height={104} rx={22} fill="#7DB544" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
        <line x1={-6} y1={-40} x2={-6} y2={38} stroke="#B8E07B" strokeWidth={5} strokeLinecap="round" />
        <line x1={9} y1={-36} x2={9} y2={34} stroke="#4C7A22" strokeWidth={4} strokeLinecap="round" />
        <circle cx={0} cy={-54} r={5} fill="#3B6225" />
      </g>
    ))}
  </g>
);

export const BatuanFruitIcon: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <g transform="translate(-22, -4)">
      <circle cx={0} cy={0} r={58} fill="#6CA13C" stroke={SINIGANG_PALETTE.ink} strokeWidth={6.5} />
      <path d="M -28 -36 C -10 -46, 14 -44, 24 -28" fill="none" stroke="#C0E589" strokeWidth={7} strokeLinecap="round" />
      <path d="M -18 -56 L -6 -44 L 0 -64 L 6 -44 L 18 -56 L 8 -40 L -8 -40 Z" fill="#3B6225" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} strokeLinejoin="round" />
    </g>
    <g transform="translate(34, 22)">
      <circle cx={0} cy={0} r={38} fill="#4D7C28" stroke={SINIGANG_PALETTE.ink} strokeWidth={5.5} />
      <circle cx={0} cy={0} r={29} fill="#E9F5BE" stroke="#9AC25D" strokeWidth={2.5} />
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse key={deg} cx={0} cy={-13} rx={6} ry={9} fill="#CBE68A" transform={`rotate(${deg})`} />
      ))}
    </g>
  </g>
);

export const UnripeMangoIcon: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <g transform="translate(-18, -6) rotate(-20)">
      <path d="M -6 -62 C -46 -56, -62 -8, -42 36 C -26 68, 20 74, 42 52 C 56 38, 42 26, 48 -4 C 54 -36, 30 -66, -6 -62 Z" fill="#5C9438" stroke={SINIGANG_PALETTE.ink} strokeWidth={6.5} strokeLinejoin="round" />
      <path d="M -26 -36 C -38 -12, -34 18, -20 34" fill="none" stroke="#9FD16B" strokeWidth={8} strokeLinecap="round" />
      <path d="M -4 -62 L 6 -82" fill="none" stroke="#5C3D24" strokeWidth={7} strokeLinecap="round" />
    </g>
    <g transform="translate(36, 22) rotate(14)">
      <path d="M -24 -44 C 24 -28, 38 14, 18 52 C -12 34, -22 -4, -24 -44 Z" fill="#E9F2A8" stroke={SINIGANG_PALETTE.ink} strokeWidth={5.5} strokeLinejoin="round" />
      <path d="M 18 52 C 36 16, 22 -26, -24 -44" fill="none" stroke="#4F842F" strokeWidth={7} strokeLinecap="round" />
    </g>
  </g>
);

export const KangkongSprigIcon: React.FC<{ x?: number; y?: number; scale?: number }> = ({
  x = 0,
  y = 0,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M 0 68 C -6 18, 4 -18, 0 -64" fill="none" stroke="#4C7A22" strokeWidth={9} strokeLinecap="round" />
    {[
      { x: -34, y: -22, r: -42 },
      { x: 34, y: -14, r: 44 },
      { x: -28, y: 24, r: -54 },
      { x: 28, y: 30, r: 52 },
      { x: 0, y: -58, r: -8 },
    ].map((l, i) => (
      <g key={i} transform={`translate(${l.x}, ${l.y}) rotate(${l.r})`}>
        <path d="M -30 0 C -12 -22, 18 -20, 36 0 C 18 20, -12 22, -30 0 Z" fill={SINIGANG_PALETTE.kamiasGreen} stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
        <line x1={-22} y1={0} x2={26} y2={0} stroke="#B5E087" strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

// ============================================================================
// MUCH MORE ACCURATE, RECOGNIZABLE PHILIPPINE ARCHIPELAGO MAP
// ============================================================================

export const PhilippineArchipelago: React.FC<{
  idPrefix?: string;
  x?: number;
  y?: number;
  scale?: number;
  color?: string;
  glow?: number;
}> = ({
  idPrefix = "ph_map",
  x = 540,
  y = 860,
  scale = 1,
  color = SINIGANG_PALETTE.gold,
  glow = 0.34,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <defs>
      <radialGradient id={`${idPrefix}_glow`} cx="50%" cy="50%" r="52%">
        <stop offset="0%" stopColor={color} stopOpacity={glow} />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </radialGradient>
    </defs>
    <ellipse cx={0} cy={0} rx={240} ry={340} fill={`url(#${idPrefix}_glow)`} />

    <g fill={color} stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round">
      {/* LUZON — Authentic Ilocos Coast, Cagayan Valley, Manila Bay Notch, Batangas & Bicol Peninsula! */}
      <path d="M -52 -258 L -28 -276 L 6 -272 L 22 -248 L 28 -204 L 22 -162 L 10 -128 L 36 -110 L 66 -102 L 62 -86 L 96 -74 L 118 -46 L 102 -32 L 78 -48 L 52 -54 L 30 -64 L 20 -78 L 2 -68 L -18 -78 L -34 -64 L -50 -74 L -40 -98 L -58 -116 L -66 -144 L -58 -182 L -56 -222 Z" />
      {/* Catanduanes */}
      <ellipse cx={128} cy={-64} rx={8} ry={12} transform="rotate(14, 128, -64)" />
      {/* Marinduque */}
      <circle cx={14} cy={-46} r={9} />
      {/* Mindoro */}
      <path d="M -64 -52 C -48 -68, -22 -52, -16 -24 C -26 -4, -46 2, -58 -18 Z" />
      {/* Calamian & Palawan (Long Diagonal Southwest Island!) */}
      <ellipse cx={-94} cy={-10} rx={9} ry={13} transform="rotate(30, -94, -10)" />
      <path d="M -102 18 L -84 26 L -144 134 L -162 124 Z" />
      {/* Masbate */}
      <path d="M 38 -20 L 64 -26 L 68 8 L 46 2 Z" />
      {/* Samar (Eastern Visayas Upper) */}
      <path d="M 88 -12 L 128 -24 L 146 18 L 126 38 L 96 24 Z" />
      {/* Leyte (Elongated Island Below Samar) */}
      <path d="M 92 26 L 114 28 L 118 86 L 98 92 L 88 58 Z" />
      {/* Panay (Triangular Western Visayas) */}
      <path d="M -22 10 L 18 4 L 26 34 L -4 48 L -28 32 Z" />
      {/* Negros (Distinctive L-Boot Shape!) */}
      <path d="M 28 34 L 54 16 L 62 44 L 50 86 L 24 88 L 16 68 L 28 56 Z" />
      {/* Cebu (Long Slender Island) */}
      <path d="M 64 26 L 78 24 L 74 96 L 60 98 Z" />
      {/* Bohol */}
      <ellipse cx={92} cy={78} rx={16} ry={11} transform="rotate(-12, 92, 78)" />
      {/* MINDANAO — Authentic Zamboanga Peninsula, Northern Coast, Davao Gulf & Sarangani Bay! */}
      <path d="M -52 192 L -14 176 L 14 162 L 42 146 L 64 128 L 96 122 L 124 130 L 142 162 L 148 206 L 128 242 L 116 218 L 98 228 L 88 262 L 58 258 L 32 238 L 4 226 L -12 204 L -38 214 L -60 206 Z" />
      {/* Basilan & Sulu Archipelago Chain */}
      <circle cx={-56} cy={226} r={9} />
      <circle cx={-78} cy={240} r={6.5} />
      <circle cx={-98} cy={250} r={5} />
      {/* Small Luzon Northern Tip Islands (Batanes/Babuyan hint) */}
      <circle cx={-28} cy={-298} r={5} />
      <circle cx={-6} cy={-292} r={6} />
    </g>
  </g>
);

// ============================================================================
// NON-REALISTIC CHARMING EDITORIAL PORTRAIT OF DOREEN FERNANDEZ (NO YEAR, NO "DF"!)
// ============================================================================

export const DoreenPortraitIllustration: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
}> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <clipPath id="df_oval_clip">
      <ellipse cx={0} cy={0} rx={174} ry={218} />
    </clipPath>

    {/* Outer Ornate Double Archival Oval Frame */}
    <ellipse cx={0} cy={0} rx={198} ry={242} fill="#251D18" stroke={SINIGANG_PALETTE.gold} strokeWidth={5.5} />
    <ellipse cx={0} cy={0} rx={174} ry={218} fill="#3A2D24" />

    <g clipPath="url(#df_oval_clip)">
      {/* Soft Warm Cream Editorial Portrait Backdrop */}
      <rect x={-180} y={-230} width={360} height={460} fill="#EBDDC3" />
      <circle cx={0} cy={-38} r={145} fill="#F6EDDC" opacity={0.85} />

      {/* Classic Warm Cream-and-Gold Filipiniana-Inspired Collared Blouse */}
      <path d="M -148 230 C -138 118, -78 86, 0 86 C 78 86, 138 118, 148 230 Z" fill="#FAF5EB" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
      {/* Subtle Golden Embroidered Collar Lapels */}
      <path d="M -62 90 L 0 158 L 62 90 L 42 78 L 0 124 L -42 78 Z" fill={SINIGANG_PALETTE.amber} stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinejoin="round" />
      {/* Pearl Necklace Strand */}
      {[-34, -20, -7, 7, 20, 34].map((px, i) => (
        <circle key={i} cx={px} cy={104 + Math.cos((px / 40) * 1.4) * 12} r={5.5} fill="#FFFFFF" stroke={SINIGANG_PALETTE.ink} strokeWidth={2} />
      ))}

      {/* Neck */}
      <rect x={-26} y={42} width={52} height={62} rx={12} fill="#DDA884" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />

      {/* Soft Wavy Classic Swept-Back Short Bob Hair (Back Layer) */}
      <path
        d="M -108 -18 C -122 -106, -68 -164, 0 -164 C 68 -164, 122 -106, 108 -18 C 118 28, 92 66, 58 66 L -58 66 C -92 66, -118 28, -108 -18 Z"
        fill="#3B312B"
        stroke={SINIGANG_PALETTE.ink}
        strokeWidth={6}
      />

      {/* Pearl Earrings */}
      <circle cx={-82} cy={-4} r={9} fill="#FFFDF5" stroke={SINIGANG_PALETTE.ink} strokeWidth={3} />
      <circle cx={82} cy={-4} r={9} fill="#FFFDF5" stroke={SINIGANG_PALETTE.ink} strokeWidth={3} />

      {/* Warm Smiling Editorial Face */}
      <ellipse cx={0} cy={-26} rx={78} ry={88} fill="#E4B18D" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
      {/* Soft Rosy Cheeks */}
      <ellipse cx={-42} cy={-4} rx={16} ry={9} fill="#E17C6A" opacity={0.35} />
      <ellipse cx={42} cy={-4} rx={16} ry={9} fill="#E17C6A" opacity={0.35} />

      {/* Elegant Swept Bangs with Subtle Silver Scholar Highlights */}
      <path
        d="M -82 -52 C -62 -118, 12 -128, 82 -58 C 46 -78, -28 -86, -82 -52 Z"
        fill="#3B312B"
        stroke={SINIGANG_PALETTE.ink}
        strokeWidth={4}
      />
      <path d="M -50 -92 Q -4 -116, 48 -90" fill="none" stroke="#8F8379" strokeWidth={5} strokeLinecap="round" opacity={0.7} />

      {/* Friendly Eyebrows */}
      <path d="M -46 -48 Q -28 -58, -12 -48 M 12 -48 Q 28 -58, 46 -48" fill="none" stroke="#3B312B" strokeWidth={4.5} strokeLinecap="round" />

      {/* Classic Round Editorial Tortoiseshell Glasses */}
      <circle cx={-30} cy={-24} r={24} fill="#FFFFFF" fillOpacity={0.28} stroke="#5C3A21" strokeWidth={6} />
      <circle cx={30} cy={-24} r={24} fill="#FFFFFF" fillOpacity={0.28} stroke="#5C3A21" strokeWidth={6} />
      <line x1={-6} y1={-24} x2={6} y2={-24} stroke="#5C3A21" strokeWidth={5.5} />
      <line x1={-54} y1={-26} x2={-74} y2={-32} stroke="#5C3A21" strokeWidth={5} />
      <line x1={54} y1={-26} x2={74} y2={-32} stroke="#5C3A21" strokeWidth={5} />

      {/* Warm Kind Eyes Behind Glasses */}
      <circle cx={-30} cy={-23} r={6} fill={SINIGANG_PALETTE.ink} />
      <circle cx={30} cy={-23} r={6} fill={SINIGANG_PALETTE.ink} />
      <circle cx={-32} cy={-25} r={2} fill="#FFFFFF" />
      <circle cx={28} cy={-25} r={2} fill="#FFFFFF" />

      {/* Gentle Nose & Warm Knowledgeable Smile */}
      <path d="M 0 -14 Q 6 -2, -2 6" fill="none" stroke="#8E5B3E" strokeWidth={3.5} strokeLinecap="round" />
      <path d="M -24 22 Q 0 42, 24 22" fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} strokeLinecap="round" />
      <path d="M -18 26 Q 0 38, 18 26" fill="#FFFFFF" opacity={0.85} />
    </g>

    {/* Crisp Inner Gold Ring Border */}
    <ellipse cx={0} cy={0} rx={174} ry={218} fill="none" stroke={SINIGANG_PALETTE.cream} strokeWidth={3} opacity={0.75} />
  </g>
);

// ============================================================================
// ELEGANT-FUN GOLDEN CROWN (Appears on "crowned it the...")
// ============================================================================

export const FiligreedCrown: React.FC<{
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
}> = ({ x = 0, y = 0, scale = 1, rot = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    {/* Radiant Warm Gold Glow Behind Crown */}
    <ellipse cx={0} cy={-16} rx={78} ry={46} fill={SINIGANG_PALETTE.phGold} opacity={0.34} />
    {/* Crown Body */}
    <path
      d="M -62 24 L -72 -28 L -34 2 L 0 -52 L 34 2 L 72 -28 L 62 24 Z"
      fill={SINIGANG_PALETTE.phGold}
      stroke={SINIGANG_PALETTE.ink}
      strokeWidth={6}
      strokeLinejoin="round"
    />
    {/* Rich Band Trim & Jewels */}
    <rect x={-64} y={12} width={128} height={22} rx={8} fill="#E5A218" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
    <circle cx={-34} cy={23} r={5} fill={SINIGANG_PALETTE.chiliRed} />
    <circle cx={0} cy={23} r={6} fill={SINIGANG_PALETTE.phBlue} />
    <circle cx={34} cy={23} r={5} fill={SINIGANG_PALETTE.kamiasGreen} />
    {/* Fun Pearl Tipped Peaks */}
    <circle cx={-72} cy={-32} r={8} fill="#FFFDF5" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
    <circle cx={0} cy={-58} r={10} fill="#FFFDF5" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
    <circle cx={72} cy={-32} r={8} fill="#FFFDF5" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
  </g>
);

// ============================================================================
// SAFE-ZONE EDITORIAL WORD-BY-WORD CAPTIONS
// ============================================================================

export const EditorialCaptions: React.FC<{
  captions: CaptionSegment[];
  darkThemeAtSec?: (sec: number) => boolean;
}> = ({ captions, darkThemeAtSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeSeg = captions.find(
    (seg) => sec >= seg.startSec && sec <= seg.endSec
  );
  if (!activeSeg) return null;

  const progress = Math.max(
    0,
    Math.min(
      0.999,
      (sec - activeSeg.startSec) / Math.max(0.1, activeSeg.endSec - activeSeg.startSec)
    )
  );
  const activeWordIdx = Math.floor(progress * activeSeg.words.length);

  const chunkSize = 6;
  const chunkIndex = Math.floor(activeWordIdx / chunkSize);
  const visibleWords = activeSeg.words.slice(
    chunkIndex * chunkSize,
    chunkIndex * chunkSize + chunkSize
  );
  const localActive = activeWordIdx - chunkIndex * chunkSize;

  const segPop = spring({
    frame: Math.max(0, frame - Math.round(activeSeg.startSec * fps)),
    fps,
    config: { damping: 15, stiffness: 220, mass: 0.5 },
  });

  const isDark = darkThemeAtSec ? darkThemeAtSec(sec) : true;

  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 295,
      }}
    >
      <div
        style={{
          maxWidth: 910,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px 16px",
          padding: "16px 32px",
          borderRadius: 24,
          background: isDark
            ? "rgba(26, 21, 18, 0.54)"
            : "rgba(250, 245, 235, 0.78)",
          backdropFilter: "blur(6px)",
          transform: `scale(${interpolate(segPop, [0, 1], [0.94, 1])})`,
        }}
      >
        {visibleWords.map((word, idx) => {
          const isCurrent = idx === localActive;
          return (
            <span
              key={`${chunkIndex}_${idx}`}
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 900,
                fontSize: isCurrent ? 58 : 54,
                lineHeight: 1.12,
                letterSpacing: "0.5px",
                color: isCurrent
                  ? SINIGANG_PALETTE.amberBright
                  : isDark
                    ? SINIGANG_PALETTE.cream
                    : SINIGANG_PALETTE.charcoal,
                textShadow: isDark ? "0 4px 12px rgba(0,0,0,0.65)" : "none",
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 5 (1148–1523 | 38.28s–50.78s): BACKYARD SOURING AGENTS
// Clean Sampalok pod (NO light-brown circle bg!) -> 3 regional home cooks
// joyfully tossing DIFFERENT sour fruits into their own palayok pots (showing
// "didn't follow one strict recipe" visually!) -> KAMIAS, BATUAN, UNRIPE MANGO!
// ============================================================================

const RegionalHomeCook: React.FC<{
  x: number;
  y: number;
  shirt: string;
  hatColor: string;
  frame: number;
  phaseOffset: number;
  fruit: React.ReactNode;
}> = ({ x, y, shirt, hatColor, frame, phaseOffset, fruit }) => {
  const tossP = ((frame + phaseOffset) % 44) / 44;
  const fx = interpolate(tossP, [0, 0.55, 1], [-46, 0, 22]);
  const fy = interpolate(tossP, [0, 0.4, 1], [-8, -68, 22]);

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Smiling Filipino Home Cook */}
      <circle cx={-38} cy={-64} r={30} fill="#E0AA87" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
      <path d="M -76 -74 Q -38 -118, 0 -74 Z" fill={hatColor} stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} />
      <circle cx={-46} cy={-66} r={3.8} fill={SINIGANG_PALETTE.ink} />
      <circle cx={-28} cy={-66} r={3.8} fill={SINIGANG_PALETTE.ink} />
      <path d="M -46 -50 Q -37 -40, -28 -50" fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.8} strokeLinecap="round" />
      <path d="M -72 -26 L -4 -26 L 2 44 L -78 44 Z" fill={shirt} stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
      {/* Mini Bubbling Palayok Pot in Front of Each Cook */}
      <g transform="translate(26, 26)">
        <ellipse cx={0} cy={18} rx={44} ry={28} fill="#B85D38" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
        <ellipse cx={0} cy={-4} rx={40} ry={12} fill="#E6C37B" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
      </g>
      {/* Tossing Their Own Regional Sour Fruit Right Into the Pot! */}
      <g transform={`translate(${fx}, ${fy}) scale(0.32)`}>{fruit}</g>
    </g>
  );
};

export const Scene05SouringAgents: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tamPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.75 },
  });
  const dockUp = spring({
    frame: Math.max(0, frame - 102),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.8 },
  });

  // Regional home cooks vignette appears right on "But for centuries, cooks didn't follow one strict recipe" (local f104–f280)
  const cooksPop = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.8 },
  });
  const showBackyardCards = frame >= 282;

  const cards = [
    {
      title: "KAMIAS",
      sub: "Bilimbi fruit",
      enter: 288,
      x: 205,
      y: 1090,
      node: <KamiasFruitIcon scale={0.92} />,
      accent: "#5A8F3D",
    },
    {
      title: "BATUAN",
      sub: "Visayan sour fruit",
      enter: 314,
      x: 540,
      y: 1015,
      node: <BatuanFruitIcon scale={0.94} />,
      accent: "#4D7C28",
    },
    {
      title: "UNRIPE MANGO",
      sub: "Manggang hilaw",
      enter: 337,
      x: 875,
      y: 1090,
      node: <UnripeMangoIcon scale={0.92} />,
      accent: "#65A30D",
    },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.cream, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="sg5_spot" cx="50%" cy="40%" r="48%">
            <stop offset="0%" stopColor="#FFFBF2" />
            <stop offset="68%" stopColor={SINIGANG_PALETTE.cream} />
            <stop offset="100%" stopColor="#EAE0CD" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#sg5_spot)" />

        <g transform="translate(540, 278)">
          <text x={0} y={0} textAnchor="middle" fill={SINIGANG_PALETTE.amber} fontFamily={FONT_SANS} fontWeight={800} fontSize={28} letterSpacing="4">
            NO SINGLE RULEBOOK
          </text>
          <line x1={-120} y1={22} x2={120} y2={22} stroke={SINIGANG_PALETTE.amber} strokeWidth={3} opacity={0.5} />
        </g>

        {/* Clean Floating Sampalok Pod — NO Light-Brown Circle Background! */}
        <g
          transform={`translate(540, ${interpolate(dockUp, [0, 1], [810, 535])}) scale(${interpolate(tamPop, [0, 1], [0.55, 1]) * interpolate(dockUp, [0, 1], [1.48, 0.92])})`}
        >
          <TamarindPodIcon scale={1.12} />
          <g transform="translate(0, 134)">
            <rect x={-196} y={-28} width={392} height={56} rx={28} fill={SINIGANG_PALETTE.charcoal} />
            <text x={0} y={9} textAnchor="middle" fill={SINIGANG_PALETTE.cream} fontFamily={FONT_SANS} fontWeight={800} fontSize={24} letterSpacing="1.8">
              SAMPALOK • TODAY
            </text>
          </g>
        </g>

        {/* 3 DISTINCT FILIPINO HOME COOKS TOSSING DIFFERENT SOURING FRUITS (NO STRICT RULEBOOK!) */}
        {frame >= 106 && !showBackyardCards && (
          <g opacity={Math.min(1, cooksPop * 1.4)} transform={`translate(0, ${interpolate(cooksPop, [0, 1], [90, 0])})`}>
            <text x={540} y={770} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={44}>
              Every cook soured it their own way:
            </text>
            {/* Subtle kitchen countertop line */}
            <line x1={76} y1={1135} x2={1004} y2={1135} stroke={SINIGANG_PALETTE.ink} strokeWidth={6} opacity={0.28} />
            <g transform="translate(215, 1068) scale(1.18)"><RegionalHomeCook x={0} y={0} shirt="#C86D2D" hatColor="#E5C88B" frame={frame} phaseOffset={0} fruit={<KamiasFruitIcon scale={1} />} /></g>
            <g transform="translate(540, 1068) scale(1.18)"><RegionalHomeCook x={0} y={0} shirt="#5A8F3D" hatColor="#C95042" frame={frame} phaseOffset={15} fruit={<BatuanFruitIcon scale={1} />} /></g>
            <g transform="translate(865, 1068) scale(1.18)"><RegionalHomeCook x={0} y={0} shirt="#0038A8" hatColor="#F2DFB4" frame={frame} phaseOffset={30} fruit={<UnripeMangoIcon scale={1} />} /></g>
            {/* Labels Beneath Each Cook */}
            {[
              { x: 215, label: "KAMIAS" },
              { x: 540, label: "BATUAN" },
              { x: 865, label: "GREEN MANGO" },
            ].map((lbl) => (
              <text key={lbl.label} x={lbl.x} y={1195} textAnchor="middle" fill={SINIGANG_PALETTE.amberDeep} fontFamily={FONT_SANS} fontWeight={900} fontSize={24} letterSpacing="1.2">
                + {lbl.label}
              </text>
            ))}
          </g>
        )}

        {/* Backyard Sub-Heading + 3 Staggered Botanical Cards */}
        {frame >= 282 && (
          <text x={540} y={790} textAnchor="middle" fill={SINIGANG_PALETTE.kamiasDark} fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={44}>
            Whatever grew in the backyard:
          </text>
        )}

        {cards.map((c, idx) => {
          if (frame < c.enter) return null;
          const p = spring({
            frame: frame - c.enter,
            fps,
            config: { damping: 14, stiffness: 180, mass: 0.7 },
          });
          const floatY = Math.sin(frame * 0.09 + idx * 1.4) * 5;
          return (
            <g
              key={c.title}
              transform={`translate(${c.x}, ${c.y + interpolate(p, [0, 1], [120, 0]) + floatY}) scale(${interpolate(p, [0, 1], [0.76, 1])})`}
              opacity={Math.min(1, p * 1.6)}
            >
              <rect x={-146} y={-158} width={292} height={336} rx={24} fill="#231B16" opacity={0.14} transform="translate(0, 12)" />
              <rect x={-146} y={-158} width={292} height={336} rx={24} fill="#FFFFFF" stroke={SINIGANG_PALETTE.ink} strokeWidth={5.5} />
              <rect x={-146} y={-158} width={292} height={14} rx={7} fill={c.accent} />
              <g transform="translate(0, -18)">{c.node}</g>
              <text x={0} y={104} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={c.title.length > 8 ? 28 : 34} letterSpacing="1">
                {c.title}
              </text>
              <text x={0} y={138} textAnchor="middle" fill={SINIGANG_PALETTE.muted} fontFamily={FONT_SERIF} fontStyle="italic" fontSize={24}>
                {c.sub}
              </text>
            </g>
          );
        })}
      </svg>
      <EditorialGrain id="sg5_grain" opacity={0.045} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 6 (1523–1754 | 50.78s–58.48s): DOREEN FERNANDEZ TRIBUTE
// Stylized portrait of Doreen Fernandez (NO "DF", NO 1934-2002!) +
// accurate Philippine archipelago map + elegant-fun Crown on "crowned it"!
// ============================================================================

export const Scene06DoreenFernandez: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const framePop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.9 },
  });
  const mapFade = interpolate(frame, [10, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Elegant-fun golden crown descends right when "crowned it the..." is spoken (local f144 = 55.6s)!
  const crownDrop = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: { damping: 10, stiffness: 205, mass: 0.6 },
  });
  const quoteWords = [
    { text: "“The", f: 148 },
    { text: "truest", f: 162 },
    { text: "dish", f: 174 },
    { text: "of", f: 186 },
    { text: "the", f: 194 },
    { text: "Philippines.”", f: 202 },
  ];
  const underlineP = interpolate(frame, [168, 204], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.charcoal, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="sg6_vignette" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#2C221C" />
            <stop offset="70%" stopColor={SINIGANG_PALETTE.charcoal} />
            <stop offset="100%" stopColor="#100C0A" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#sg6_vignette)" />

        <rect x={52} y={200} width={976} height={1200} rx={24} fill="none" stroke={SINIGANG_PALETTE.gold} strokeWidth={2} opacity={0.28} />

        {/* Accurate Glowing Philippine Archipelago Map (Right Side) */}
        <g opacity={mapFade * (0.9 + Math.sin(frame * 0.08) * 0.08)}>
          <PhilippineArchipelago
            idPrefix="sg6_ph"
            x={768}
            y={605}
            scale={0.96}
            color={SINIGANG_PALETTE.gold}
            glow={0.34}
          />
        </g>

        {/* Non-Realistic Stylized Portrait of Doreen Fernandez (NO "DF", NO 1934-2002!) */}
        <g
          transform={`translate(322, 600) scale(${interpolate(framePop, [0, 1], [0.85, 1])})`}
          opacity={Math.min(1, framePop * 1.4)}
        >
          <DoreenPortraitIllustration scale={0.96} />
          <text x={0} y={292} textAnchor="middle" fill={SINIGANG_PALETTE.cream} fontFamily={FONT_SERIF} fontWeight={700} fontSize={42}>
            Doreen Fernandez
          </text>
          <text x={0} y={334} textAnchor="middle" fill={SINIGANG_PALETTE.gold} fontFamily={FONT_SANS} fontWeight={700} fontSize={22} letterSpacing="3">
            FOOD HISTORIAN
          </text>
        </g>

        {/* ELEGANT-FUN GOLDEN CROWN DROPPING ON "CROWNED IT THE..." */}
        {frame >= 142 && (
          <g
            transform={`translate(540, ${interpolate(crownDrop, [0, 1], [860, 1024])}) scale(${interpolate(crownDrop, [0, 1], [1.4, 0.94])})`}
          >
            <FiligreedCrown rot={-5 + Math.sin(frame * 0.14) * 2.5} scale={1} />
            {/* Delicate golden sparkle glints */}
            {frame >= 152 &&
              [
                [-98, -28],
                [102, -32],
                [0, -90],
              ].map(([sx, sy], i) => {
                const twinkle = 0.55 + 0.45 * Math.sin(frame * 0.35 + i * 2);
                return (
                  <polygon
                    key={i}
                    points="0,-14 3.5,-3.5 14,0 3.5,3.5 0,14 -3.5,3.5 -14,0 -3.5,-3.5"
                    fill="#FFF7D6"
                    transform={`translate(${sx}, ${sy}) scale(${twinkle})`}
                  />
                );
              })}
          </g>
        )}

        {/* Refined Editorial Serif Pull-Quote + Golden Underline */}
        <g transform="translate(540, 1185)">
          <text x={0} y={-42} textAnchor="middle" fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={72}>
            {quoteWords.slice(0, 3).map((w, i) => (
              <tspan key={w.text} fill={i >= 1 ? SINIGANG_PALETTE.gold : SINIGANG_PALETTE.cream} opacity={frame >= w.f ? 1 : 0}>
                {w.text}
                {i < 2 ? " " : ""}
              </tspan>
            ))}
          </text>

          {underlineP > 0.01 && (
            <path
              d="M -112 -22 Q 46 -12, 232 -24"
              fill="none"
              stroke={SINIGANG_PALETTE.gold}
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="360"
              strokeDashoffset={360 * (1 - underlineP)}
            />
          )}

          <text x={0} y={52} textAnchor="middle" fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={68}>
            {quoteWords.slice(3).map((w, i) => (
              <tspan key={w.text} fill={SINIGANG_PALETTE.cream} opacity={frame >= w.f ? 1 : 0}>
                {w.text}
                {i < 2 ? " " : ""}
              </tspan>
            ))}
          </text>
        </g>
      </svg>
      <EditorialGrain id="sg6_grain" opacity={0.075} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 7 (1754–1943 | 58.48s–64.78s): ISLAND-BY-ISLAND MAP PINS -> SEAMLESS LOOP!
// Shows HOW different Philippine islands make Sinigang differently with real
// map pins & souring ingredient callouts -> snaps seamlessly to Scene 1 Frame 0!
// ============================================================================

const ISLAND_VARIATIONS = [
  {
    id: "luzon",
    label: "LUZON",
    sub: "Sampalok • Pork",
    pinX: 522,
    pinY: 645,
    cardX: 205,
    cardY: 540,
    enter: 18,
    accent: "#C86D2D",
    icon: <TamarindPodIcon scale={0.42} />,
  },
  {
    id: "bicol",
    label: "QUEZON / BICOL",
    sub: "Kamias • Fish",
    pinX: 608,
    pinY: 745,
    cardX: 855,
    cardY: 565,
    enter: 42,
    accent: "#5A8F3D",
    icon: <KamiasFruitIcon scale={0.54} />,
  },
  {
    id: "visayas",
    label: "VISAYAS (NEGROS)",
    sub: "Batuan • Tangy",
    pinX: 566,
    pinY: 888,
    cardX: 205,
    cardY: 960,
    enter: 66,
    accent: "#4D7C28",
    icon: <BatuanFruitIcon scale={0.52} />,
  },
  {
    id: "mindanao",
    label: "MINDANAO",
    sub: "Green Mango • Sea",
    pinX: 620,
    pinY: 1030,
    cardX: 855,
    cardY: 1030,
    enter: 90,
    accent: "#65A30D",
    icon: <UnripeMangoIcon scale={0.52} />,
  },
];

export const Scene07SeamlessLoopFinale: React.FC<{ totalDuration: number }> = ({
  totalDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Final seamless handoff to Scene 1 Frame 0 (Deep Tamarind Charcoal + centered SinigangBowl @ scale 1.06!)
  const snapP = interpolate(frame, [totalDuration - 32, totalDuration - 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const mapOpacity = interpolate(snapP, [0, 0.55], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bowlReveal = interpolate(snapP, [0.25, 0.92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.charcoal, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="sg7_bg" cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#2E2219" />
            <stop offset="68%" stopColor={SINIGANG_PALETTE.charcoal} />
            <stop offset="100%" stopColor="#0F0B09" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#sg7_bg)" />

        {/* REGIONAL ISLAND VARIATIONS MAP */}
        <g opacity={mapOpacity}>
          {/* Editorial Top Heading */}
          <text x={540} y={292} textAnchor="middle" fill={SINIGANG_PALETTE.gold} fontFamily={FONT_SANS} fontWeight={800} fontSize={27} letterSpacing="4">
            NOT JUST ONE RECIPE
          </text>
          <text x={540} y={356} textAnchor="middle" fill={SINIGANG_PALETTE.cream} fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={48}>
            The taste of every island.
          </text>

          {/* Subtle Ocean Bathymetry Rings Framing the Archipelago */}
          <ellipse cx={540} cy={835} rx={275} ry={340} fill="none" stroke={SINIGANG_PALETTE.gold} strokeWidth={1.5} strokeDasharray="8 12" opacity={0.22} />
          <ellipse cx={540} cy={835} rx={365} ry={420} fill="none" stroke={SINIGANG_PALETTE.gold} strokeWidth={1.5} strokeDasharray="8 12" opacity={0.14} />

          {/* Center Glowing Accurate Philippine Map */}
          <PhilippineArchipelago
            idPrefix="sg7_ph"
            x={540}
            y={835}
            scale={1.18}
            color="#D6A954"
            glow={0.32}
          />

          {/* 4 Animated Regional Island Pins + Leader Lines + Illustrated Cards! */}
          {ISLAND_VARIATIONS.map((iv) => {
            if (frame < iv.enter) return null;
            const pop = spring({
              frame: frame - iv.enter,
              fps,
              config: { damping: 12, stiffness: 205, mass: 0.6 },
            });
            const pulse = ((frame - iv.enter) % 36) / 36;
            const cardEdgeX = iv.cardX < 540 ? iv.cardX + 150 : iv.cardX - 150;

            return (
              <g key={iv.id} opacity={Math.min(1, pop * 1.5)}>
                {/* Dotted Connector Line From Map Pin -> Regional Card */}
                <line
                  x1={iv.pinX}
                  y1={iv.pinY}
                  x2={cardEdgeX}
                  y2={iv.cardY}
                  stroke={SINIGANG_PALETTE.gold}
                  strokeWidth={3.5}
                  strokeDasharray="8 8"
                  opacity={0.85}
                />

                {/* Pulsing Map Pin Ring & Dot */}
                <circle
                  cx={iv.pinX}
                  cy={iv.pinY}
                  r={12 + pulse * 26}
                  fill="none"
                  stroke={SINIGANG_PALETTE.chiliRed}
                  strokeWidth={3.5}
                  opacity={(1 - pulse) * 0.9}
                />
                <circle cx={iv.pinX} cy={iv.pinY} r={11} fill={SINIGANG_PALETTE.chiliRed} stroke="#FFFFFF" strokeWidth={3.5} />

                {/* Compact Editorial Ingredient Variation Card */}
                <g transform={`translate(${iv.cardX}, ${iv.cardY}) scale(${interpolate(pop, [0, 1], [0.55, 1])})`}>
                  <rect x={-152} y={-86} width={304} height={172} rx={20} fill={SINIGANG_PALETTE.cream} stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
                  <rect x={-152} y={-86} width={304} height={12} rx={6} fill={iv.accent} />
                  <g transform="translate(0, -24)">{iv.icon}</g>
                  <text x={0} y={40} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={21} letterSpacing="0.8">
                    {iv.label}
                  </text>
                  <text x={0} y={68} textAnchor="middle" fill={SINIGANG_PALETTE.muted} fontFamily={FONT_SERIF} fontStyle="italic" fontSize={21}>
                    {iv.sub}
                  </text>
                </g>
              </g>
            );
          })}
        </g>

        {/* Seamless Fade-In of Authentic Top-Down Sinigang Bowl Matching Scene 1 Frame 0 Pixel-for-Pixel! */}
        {bowlReveal > 0.01 && (
          <g opacity={bowlReveal}>
            <SinigangBowl
              idPrefix="sg7_endbowl"
              frame={frame - totalDuration}
              cx={540}
              cy={980}
              scale={interpolate(bowlReveal, [0, 1], [0.78, 1.06])}
              showSteam={true}
            />
          </g>
        )}

        {/* Slot Lines Priming Scene 1 Frame 0 */}
        {snapP > 0.45 && (
          <g opacity={interpolate(snapP, [0.45, 1], [0, 0.42])}>
            {[140, 290, 790, 940].map((lx, i) => (
              <line key={i} x1={lx} y1={0} x2={lx} y2={1920} stroke={SINIGANG_PALETTE.amber} strokeWidth={3} strokeDasharray="110 90" strokeDashoffset={-frame * 58} />
            ))}
          </g>
        )}
      </svg>
      <EditorialGrain id="sg7_grain" opacity={0.055} />
    </AbsoluteFill>
  );
};
