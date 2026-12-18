import React, { useEffect } from "react";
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
import { PADTHAI_CAPTIONS, PADTHAI_PALETTE } from "../timings";

const OUTLINE = PADTHAI_PALETTE.outline;

// ============================================================================
// GOOGLE FONT LOADER (Montserrat ExtraBold/Black for Viral Captions & Posters)
// ============================================================================

let fontLoaded = false;

export const useLoadPadThaiFont = () => {
  useEffect(() => {
    if (fontLoaded || typeof document === "undefined") return;
    const handle = delayRender("Load Montserrat font for Pad Thai");
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Montserrat:wght@800;900&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    const done = () => {
      fontLoaded = true;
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
// AUTHENTIC THAI FLAG TRICOLOR BACKDROP (Shared by Scene 01 & Scene 08 for 100% Seamless Loop!)
// Authentic 1:1:2:1:1 Thai Thong Trairong proportions: Crimson / Cream-White / Royal Navy / Cream-White / Crimson
// ============================================================================

export const ThaiFlagBackdrop: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <radialGradient id={`${idPrefix}_centerGlow`} cx="50%" cy="50%" r="48%">
        <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.46" />
        <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.14" />
        <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${idPrefix}_sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
        <stop offset="50%" stopColor="#000000" stopOpacity="0" />
        <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
      </linearGradient>
    </defs>

    {/* Authentic Thai Flag Horizontal Tricolor Bands (1 : 1 : 2 : 1 : 1 across 1920px) */}
    <rect x={0} y={0} width={1080} height={320} fill="#B91C1C" />
    <rect x={0} y={320} width={1080} height={280} fill="#FEF3C7" />
    <rect x={0} y={600} width={1080} height={720} fill="#1E3A8A" />
    <rect x={0} y={1320} width={1080} height={280} fill="#FEF3C7" />
    <rect x={0} y={1600} width={1080} height={320} fill="#B91C1C" />

    {/* Subtle Vintage Silk Divider Lines */}
    <line x1={0} y1={320} x2={1080} y2={320} stroke={OUTLINE} strokeWidth={5} opacity={0.35} />
    <line x1={0} y1={600} x2={1080} y2={600} stroke={OUTLINE} strokeWidth={5} opacity={0.35} />
    <line x1={0} y1={1320} x2={1080} y2={1320} stroke={OUTLINE} strokeWidth={5} opacity={0.35} />
    <line x1={0} y1={1600} x2={1080} y2={1600} stroke={OUTLINE} strokeWidth={5} opacity={0.35} />

    {/* Subtle Warm Spotlight & Depth */}
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${idPrefix}_sheen)`} />
    <ellipse cx={540} cy={960} rx={520} ry={440} fill={`url(#${idPrefix}_centerGlow)`} />
  </g>
);

// ============================================================================
// AUTHENTIC BANGKOK STREET-FOOD PAD THAI PLATE
// Ceramic plate + fresh green banana leaf liner + 24 fine flat sen lek tamarind
// rice noodle ribbons + fluffy egg & seared tofu + 3 grilled tiger prawns +
// raw bean sprouts + long garlic chives + crushed peanuts + chili flakes + lime!
// ============================================================================

const AUTHENTIC_NOODLE_RIBBONS: { d: string; tone: number; w: number }[] = [
  { d: "M -182 32 C -145 -32, -88 -58, -18 -26 C 48 4, 118 -46, 178 16", tone: 0, w: 9 },
  { d: "M -172 56 C -112 2, -45 48, 32 8 C 98 -28, 152 12, 184 44", tone: 1, w: 8.5 },
  { d: "M -154 -8 C -98 -78, -22 -92, 56 -54 C 118 -24, 162 -18, 172 28", tone: 2, w: 9 },
  { d: "M -166 72 C -94 38, -28 84, 52 54 C 116 32, 156 52, 170 68", tone: 0, w: 8 },
  { d: "M -138 -36 C -76 -104, 18 -114, 92 -72 C 138 -46, 156 -12, 154 24", tone: 1, w: 8.5 },
  { d: "M -148 16 C -84 -42, -8 -24, 62 -64 C 114 -92, 148 -42, 160 8", tone: 2, w: 8 },
  { d: "M -132 84 C -58 58, 16 102, 102 74 C 136 62, 152 56, 158 46", tone: 1, w: 8 },
  { d: "M -112 -58 C -48 -116, 42 -118, 114 -68", tone: 0, w: 8.5 },
  { d: "M -160 40 C -92 -12, -16 34, 64 -16 C 122 -52, 162 -6, 176 32", tone: 2, w: 8 },
  { d: "M -124 2 C -58 -68, 22 -56, 98 -18 C 136 2, 158 26, 162 52", tone: 0, w: 8.5 },
  { d: "M -144 64 C -68 18, 8 68, 88 26 C 134 2, 162 28, 166 56", tone: 1, w: 8 },
  { d: "M -96 -74 C -24 -122, 54 -102, 124 -42", tone: 2, w: 7.5 },
  { d: "M -108 42 C -38 -14, 34 38, 114 -4", tone: 0, w: 8 },
  { d: "M -134 -18 C -62 -82, 14 -34, 86 -74", tone: 1, w: 8 },
  { d: "M -84 78 C -10 38, 62 84, 134 52", tone: 2, w: 7.5 },
  { d: "M -72 -42 C 2 -96, 74 -72, 138 -22", tone: 0, w: 8 },
  { d: "M -118 24 C -46 -32, 26 14, 104 -32", tone: 1, w: 7.5 },
  { d: "M -62 52 C 12 8, 82 54, 146 28", tone: 2, w: 7.5 },
  // Loose expressive stray sen lek noodle strands curling naturally onto the banana leaf!
  { d: "M -168 58 C -198 68, -206 94, -182 104", tone: 1, w: 7 },
  { d: "M 164 42 C 198 54, 204 78, 184 94", tone: 0, w: 7 },
  { d: "M -126 -46 C -162 -52, -176 -26, -158 -8", tone: 2, w: 7 },
];

export const PadThaiPlate: React.FC<{
  idPrefix: string;
  x?: number;
  y?: number;
  scale?: number;
  rot?: number;
}> = ({ idPrefix, x = 540, y = 960, scale = 1, rot = 0 }) => {
  const noodleTones = ["#D97706", "#EA580C", "#F59E0B"];

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${idPrefix}_plate`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </radialGradient>
        <linearGradient id={`${idPrefix}_leaf`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4D7C0F" />
          <stop offset="55%" stopColor="#65A30D" />
          <stop offset="100%" stopColor="#3F6212" />
        </linearGradient>
        <radialGradient id={`${idPrefix}_mound`} cx="50%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="68%" stopColor="#C2410C" />
          <stop offset="100%" stopColor="#7C2D12" />
        </radialGradient>
      </defs>

      {/* Deep Plate Drop Shadow */}
      <ellipse cx={8} cy={138} rx={296} ry={74} fill="#090D16" opacity={0.48} />

      {/* Classic Bangkok Oval White Ceramic Plate with Subtle Royal Navy Rim */}
      <ellipse cx={0} cy={38} rx={304} ry={146} fill={`url(#${idPrefix}_plate)`} stroke={OUTLINE} strokeWidth={9} />
      <ellipse cx={0} cy={34} rx={276} ry={124} fill="none" stroke={PADTHAI_PALETTE.royalNavy} strokeWidth={5} opacity={0.55} />

      {/* Authentic Fresh Green Banana Leaf Liner (Bai Tong) Under the Noodles! */}
      <g>
        <path
          d="M -258 26 C -244 -68, -124 -102, 6 -94 C 132 -88, 248 -58, 260 28 C 248 112, 138 142, 0 138 C -138 134, -248 106, -258 26 Z"
          fill={`url(#${idPrefix}_leaf)`}
          stroke={OUTLINE}
          strokeWidth={6}
        />
        {/* Crisp Banana Leaf Parallel Vein Lines */}
        {[-175, -125, -75, -25, 25, 75, 125, 175].map((vx, i) => (
          <path
            key={`lv_${i}`}
            d={`M ${vx} -82 Q ${vx + 12} 22, ${vx - 6} 126`}
            fill="none"
            stroke="#84CC16"
            strokeWidth={2.5}
            opacity={0.45}
          />
        ))}
      </g>

      {/* LONG VIBRANT CHINESE GARLIC CHIVES (KUI CHAI) STALK BUNDLE ON UPPER-LEFT */}
      <g transform="translate(-175, -56) rotate(-18)">
        {[-12, -4, 4, 12].map((dy, i) => (
          <path
            key={`kc_${i}`}
            d={`M -92 ${dy} Q -12 ${dy - 14}, 96 ${dy + 8}`}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={11}
            strokeLinecap="round"
          />
        ))}
        {[-12, -4, 4, 12].map((dy, i) => (
          <path
            key={`kcf_${i}`}
            d={`M -92 ${dy} Q -12 ${dy - 14}, 96 ${dy + 8}`}
            fill="none"
            stroke={i % 2 === 0 ? "#4D7C0F" : "#65A30D"}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
        ))}
      </g>

      {/* BASE MOUND SHADOW UNDER TAMARIND FLAT RICE NOODLES */}
      <path
        d="M -186 38 C -176 -62, -88 -116, 0 -118 C 88 -116, 178 -60, 188 38 C 172 102, 86 118, 0 118 C -86 118, -172 102, -186 38 Z"
        fill={`url(#${idPrefix}_mound)`}
        stroke={OUTLINE}
        strokeWidth={7}
      />

      {/* 21 FINE OVERLAPPING GLOSSY SEN LEK FLAT RICE NOODLE RIBBONS! */}
      <g>
        {AUTHENTIC_NOODLE_RIBBONS.map((r, idx) => (
          <React.Fragment key={idx}>
            <path d={r.d} fill="none" stroke={OUTLINE} strokeWidth={r.w + 6} strokeLinecap="round" strokeLinejoin="round" />
            <path d={r.d} fill="none" stroke={noodleTones[r.tone]} strokeWidth={r.w} strokeLinecap="round" strokeLinejoin="round" />
            {/* Glossy translucent tamarind sheen highlight */}
            <path d={r.d} fill="none" stroke="#FEF3C7" strokeWidth={2.4} strokeLinecap="round" opacity={0.52} />
          </React.Fragment>
        ))}
      </g>

      {/* FLUFFY SCRAMBLED EGG CURDS & GOLDEN PAN-SEARED TOFU CUBES WOVEN INTO NOODLES */}
      {[
        { x: -116, y: 10, rot: -16, w: 26, h: 20, egg: false },
        { x: -24, y: -62, rot: 22, w: 24, h: 18, egg: true },
        { x: 52, y: -34, rot: -14, w: 26, h: 20, egg: false },
        { x: 104, y: 36, rot: 20, w: 24, h: 18, egg: false },
        { x: -46, y: 54, rot: 12, w: 28, h: 16, egg: true },
        { x: 24, y: 66, rot: -20, w: 22, h: 16, egg: true },
        { x: -78, y: -38, rot: 30, w: 22, h: 16, egg: true },
      ].map((piece, i) => (
        <g key={`tp_${i}`} transform={`translate(${piece.x}, ${piece.y}) rotate(${piece.rot})`}>
          <rect
            x={-piece.w / 2}
            y={-piece.h / 2}
            width={piece.w}
            height={piece.h}
            rx={piece.egg ? 9 : 4}
            fill={piece.egg ? "#FEF08A" : "#FDE68A"}
            stroke={OUTLINE}
            strokeWidth={4}
          />
          {!piece.egg && (
            <rect
              x={-piece.w / 2 + 3}
              y={-piece.h / 2 + 2}
              width={piece.w - 6}
              height={5}
              rx={2}
              fill="#B45309"
              opacity={0.75}
            />
          )}
        </g>
      ))}

      {/* CHOPPED GREEN GARLIC CHIVE SEGMENTS SPRINKLED THROUGH NOODLES */}
      {[
        [-94, -18, -32],
        [-8, -28, 28],
        [82, -14, -22],
        [-64, 34, 18],
        [46, 38, -36],
        [124, 12, 16],
        [-14, 78, -14],
      ].map(([cx, cy, cr], i) => (
        <rect
          key={`cg_${i}`}
          x={-16}
          y={-3.5}
          width={32}
          height={7}
          rx={3.5}
          fill="#65A30D"
          stroke={OUTLINE}
          strokeWidth={2.8}
          transform={`translate(${cx}, ${cy}) rotate(${cr})`}
        />
      ))}

      {/* THREE LARGE, DETAILED GRILLED TIGER PRAWNS (GOONG) PERCHED ON TOP! */}
      {[
        { x: -72, y: -42, rot: -26, sc: 1.04 },
        { x: 68, y: -38, rot: 30, sc: 1.0 },
        { x: 6, y: 18, rot: 8, sc: 1.08 },
      ].map((sh, i) => (
        <g key={`pr_${i}`} transform={`translate(${sh.x}, ${sh.y}) rotate(${sh.rot}) scale(${sh.sc})`}>
          {/* Tail fan */}
          <path d="M -28 18 L -48 26 L -38 38 L -22 24 Z" fill="#DC2626" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
          {/* Plump curled prawn body */}
          <path
            d="M -28 18 C -42 -16, -8 -44, 24 -28 C 46 -16, 42 16, 18 20 C 2 22, -6 6, 4 -4 C 10 -10, 4 -18, -8 -12 C -20 -6, -14 14, -28 18 Z"
            fill="#FB7185"
            stroke={OUTLINE}
            strokeWidth={5.5}
            strokeLinejoin="round"
          />
          {/* Orange-coral sear gradient highlight & crisp white prawn bands */}
          <path d="M -20 -8 C -10 -28, 16 -28, 28 -12" fill="none" stroke="#F97316" strokeWidth={7} strokeLinecap="round" opacity={0.78} />
          <path d="M -12 -24 L -5 -10 M 8 -26 L 7 -11 M 26 -14 L 16 -5 M -22 2 L -12 4" stroke="#FFF1F2" strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}

      {/* FRESH CRISP RAW WHITE BEAN SPROUTS CLUSTER (THUA NGOK — LOWER LEFT RIM!) */}
      <g transform="translate(-194, 52)">
        {[
          { d: "M -28 18 Q -12 -12, 18 -18", hx: 20, hy: -18 },
          { d: "M -18 28 Q 2 -2, 32 -4", hx: 34, hy: -4 },
          { d: "M -34 4 Q -6 -22, 14 -28", hx: 16, hy: -28 },
          { d: "M -8 32 Q 16 10, 38 14", hx: 40, hy: 14 },
          { d: "M -26 24 Q 4 8, 28 24", hx: 30, hy: 24 },
          { d: "M -38 14 Q -14 4, 8 -8", hx: 10, hy: -8 },
        ].map((sp, i) => (
          <g key={`bs_${i}`}>
            <path d={sp.d} fill="none" stroke={OUTLINE} strokeWidth={9.5} strokeLinecap="round" />
            <path d={sp.d} fill="none" stroke="#FFFBEB" strokeWidth={5} strokeLinecap="round" />
            <circle cx={sp.hx} cy={sp.hy} r={5} fill="#FDE047" stroke={OUTLINE} strokeWidth={2.5} />
          </g>
        ))}
      </g>

      {/* AUTHENTIC SIDE CONDIMENT TRIO ON RIGHT RIM: PEANUTS + CHILI FLAKES + LIME WEDGE! */}
      {/* 1. Crushed Roasted Peanuts Mound (Lower-Right Rim) */}
      <g transform="translate(174, 78)">
        <ellipse cx={0} cy={8} rx={48} ry={24} fill="#B45309" stroke={OUTLINE} strokeWidth={5} />
        {[
          [-22, 4], [-8, -6], [8, -4], [24, 4], [-14, 12], [2, 12], [18, 12], [-2, 3], [12, 4], [-26, 10],
        ].map(([px, py], i) => (
          <ellipse
            key={i}
            cx={px}
            cy={py}
            rx={6.5}
            ry={4.5}
            fill={i % 2 === 0 ? "#FEF08A" : "#F59E0B"}
            stroke={OUTLINE}
            strokeWidth={2.2}
            transform={`rotate(${i * 35}, ${px}, ${py})`}
          />
        ))}
      </g>

      {/* 2. Coarse Red Chili Flakes Pile (Prik Pon — Mid-Right Rim) */}
      <g transform="translate(218, 26)">
        <ellipse cx={0} cy={4} rx={30} ry={16} fill="#991B1B" stroke={OUTLINE} strokeWidth={4.5} />
        {[
          [-12, 0], [0, -4], [10, 2], [-4, 6], [8, -2], [-14, 6], [14, 6],
        ].map(([rx, ry], i) => (
          <circle key={i} cx={rx} cy={ry} r={3.6} fill={i % 3 === 0 ? "#FDE047" : "#EF4444"} />
        ))}
      </g>

      {/* 3. Fresh Bright Green Lime Wedge (Manao — Upper-Right Rim) */}
      <g transform="translate(198, -28) rotate(-24)">
        <path
          d="M -42 -10 A 44 44 0 0 0 42 -10 Z"
          fill="#4D7C0F"
          stroke={OUTLINE}
          strokeWidth={5.5}
          strokeLinejoin="round"
        />
        <path
          d="M -32 -10 A 34 34 0 0 0 32 -10 Z"
          fill="#BEF264"
          stroke="#65A30D"
          strokeWidth={2.5}
        />
        <line x1={0} y1={-10} x2={-18} y2={15} stroke="#FFFFFF" strokeWidth={3} />
        <line x1={0} y1={-10} x2={0} y2={22} stroke="#FFFFFF" strokeWidth={3} />
        <line x1={0} y1={-10} x2={18} y2={15} stroke="#FFFFFF" strokeWidth={3} />
      </g>
    </g>
  );
};

// ============================================================================
// REALISTIC 2D SEASONED CARBON-STEEL WOK WITH FINE STIR-FRIED NOODLES & SPATULA
// Shared by Scene 04 (Chinese Kway Teow -> Thai Makeover) & Scene 05 (5 Ingredients)
// ============================================================================

// Multi-directional tangled curls, loops, diagonals & folds — NEVER horizontal ropes!
const WOK_NOODLE_BACK_LAYER = [
  // Deep background swirls & vertical/diagonal curves filling the whole wok bowl
  "M -215 -85 C -195 -190, -75 -235, 25 -195 C 125 -155, 210 -95, 220 15",
  "M -225 45 C -205 165, -85 225, 35 205 C 155 185, 225 105, 215 -25",
  "M -155 -175 C -45 -225, 95 -205, 175 -115 C 235 -45, 215 85, 135 165",
  "M -185 135 C -95 225, 45 235, 145 155 C 215 95, 230 -15, 165 -115",
  "M -120 -205 C -185 -115, -175 45, -105 165 C -55 225, 45 220, 105 175",
  "M 115 -195 C 195 -95, 185 55, 115 175 C 55 225, -45 215, -115 165",
  "M -235 -15 C -155 -125, -45 85, 55 -135 C 135 -215, 215 -115, 225 25",
  "M -205 95 C -115 -25, -15 175, 95 45 C 175 -45, 225 35, 185 135",
];

const WOK_NOODLE_TANGLE = [
  // Swirling organic multi-directional ribbons (vertical, diagonal, U-loops, S-curls!)
  { d: "M -175 -125 C -95 -175, -125 -45, -45 -15 C 35 15, -15 -135, 75 -155 C 155 -175, 195 -85, 155 -15", tone: 0, w: 12 },
  { d: "M -195 35 C -155 -55, -75 -15, -85 75 C -95 165, 15 195, 65 115 C 115 35, 185 75, 175 135", tone: 1, w: 11.5 },
  { d: "M -115 -185 C -35 -125, -155 -35, -125 65 C -95 155, 25 145, 55 55 C 85 -35, 165 -75, 195 15", tone: 2, w: 12 },
  { d: "M 95 -175 C 15 -135, 115 -35, 55 45 C -5 125, -115 115, -165 45 C -205 -15, -155 -95, -85 -115", tone: 0, w: 11.5 },
  { d: "M -145 145 C -65 185, -35 65, 35 75 C 105 85, 95 175, 165 115 C 215 65, 195 -45, 115 -85", tone: 1, w: 12 },
  { d: "M -45 -195 C -85 -105, 35 -95, 15 -15 C -5 65, -115 45, -145 115 C -165 165, -75 205, 5 175", tone: 2, w: 11 },
  { d: "M 155 -115 C 75 -155, 45 -55, -25 -65 C -95 -75, -155 -15, -115 55 C -75 125, 25 165, 105 135", tone: 0, w: 11.5 },
  { d: "M -205 -45 C -135 -115, -45 -95, -55 -15 C -65 65, 45 95, 115 35 C 175 -15, 205 -75, 145 -145", tone: 1, w: 11 },
  { d: "M -75 175 C -15 115, 75 165, 125 95 C 175 25, 95 -45, 135 -125", tone: 2, w: 11.5 },
  { d: "M -155 -75 C -195 15, -125 105, -45 85 C 35 65, 15 -35, 85 -55 C 145 -75, 195 5, 165 75", tone: 0, w: 11 },
  { d: "M -25 -155 C 55 -185, 125 -105, 75 -25 C 25 55, -75 15, -65 105 C -55 175, 45 195, 115 155", tone: 1, w: 11.5 },
  { d: "M 45 -145 C -35 -115, -95 -165, -155 -105 C -205 -55, -165 35, -105 25 C -45 15, -5 -65, 55 -45", tone: 2, w: 11 },
  { d: "M -115 -25 C -45 -85, 55 -65, 85 15 C 115 95, 25 145, -45 115 C -105 85, -115 25, -65 -15", tone: 0, w: 11.5 },
  { d: "M 25 -85 C 95 -115, 155 -35, 125 45 C 95 115, -5 105, -25 35 C -45 -25, 5 -75, 55 -45", tone: 1, w: 11 },
  { d: "M -85 -135 C -15 -155, 25 -75, -25 -25 C -75 25, -155 5, -175 -55", tone: 2, w: 10.5 },
  { d: "M 135 55 C 185 -15, 135 -105, 65 -95 C -5 -85, 5 15, -45 55 C -95 95, -35 165, 45 145", tone: 0, w: 11 },
  // Loose expressive stray folded noodle tips peeking over the mound edges
  { d: "M -225 -5 C -255 -35, -245 -85, -205 -95", tone: 1, w: 10 },
  { d: "M 215 -45 C 248 -15, 244 45, 204 65", tone: 2, w: 10 },
  { d: "M -65 195 C -25 235, 45 232, 78 192", tone: 0, w: 10 },
];

export const AuthenticWok: React.FC<{
  idPrefix: string;
  frame: number;
  x?: number;
  y?: number;
  scale?: number;
  /** 0 = pale Chinese kway teow noodles, 1 = glossy reddish-tamarind Pad Thai */
  sauceProgress?: number;
  /** Show top-down circular view (Scene 05) or angled 3/4 view (Scene 04) */
  topDown?: boolean;
  showSpatula?: boolean;
  showThaiGarnish?: boolean;
}> = ({
  idPrefix,
  frame,
  x = 540,
  y = 910,
  scale = 1,
  sauceProgress = 0,
  topDown = true,
  showSpatula = true,
  showThaiGarnish = false,
}) => {
  const moundBase = interpolateColors(
    sauceProgress,
    [0, 0.5, 1],
    ["#FDE68A", "#B45309", "#9A3412"]
  );
  const moundDeep = interpolateColors(
    sauceProgress,
    [0, 0.5, 1],
    ["#D97706", "#92400E", "#7C2D12"]
  );
  const noodleMain = interpolateColors(
    sauceProgress,
    [0, 0.5, 1],
    ["#FFFBEB", "#F59E0B", "#EA580C"]
  );
  const noodleAlt = interpolateColors(
    sauceProgress,
    [0, 0.5, 1],
    ["#FEF3C7", "#D97706", "#C2410C"]
  );
  const noodleWarm = interpolateColors(
    sauceProgress,
    [0, 0.5, 1],
    ["#FDE68A", "#FB923C", "#F59E0B"]
  );
  const tones = [noodleMain, noodleAlt, noodleWarm];
  const tossAngle = Math.sin(frame * 0.16) * 4.5;
  const spatShift = Math.sin(frame * 0.28) * 18;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}, ${topDown ? scale : scale * 0.64})`}>
      <defs>
        <radialGradient id={`${idPrefix}_metal`} cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="48%" stopColor="#1F2937" />
          <stop offset="86%" stopColor="#111827" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id={`${idPrefix}_hotCenter`} cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#EA580C" stopOpacity="0.34" />
          <stop offset="65%" stopColor="#9A3412" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#111827" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${idPrefix}_noodleBed`} cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor={moundBase} />
          <stop offset="72%" stopColor={moundDeep} />
          <stop offset="100%" stopColor="#451A03" />
        </radialGradient>
      </defs>

      {/* Wok Shadow */}
      <ellipse cx={12} cy={32} rx={382} ry={376} fill="#030712" opacity={0.5} />

      {/* Left Helper Ear Handle (Authentic Chinese Carbon-Steel Wok!) */}
      <path
        d="M -362 -56 C -428 -56, -428 56, -362 56"
        fill="none"
        stroke={OUTLINE}
        strokeWidth={28}
        strokeLinecap="round"
      />
      <path
        d="M -362 -56 C -428 -56, -428 56, -362 56"
        fill="none"
        stroke="#4B5563"
        strokeWidth={14}
        strokeLinecap="round"
      />

      {/* Right Long Riveted Wooden Wok Handle */}
      <g transform="translate(345, 0)">
        <rect x={-16} y={-24} width={68} height={48} rx={8} fill="#4B5563" stroke={OUTLINE} strokeWidth={7} />
        <circle cx={8} cy={-10} r={5} fill="#9CA3AF" />
        <circle cx={8} cy={10} r={5} fill="#9CA3AF" />
        <path d="M 44 -20 L 245 -30 C 268 -30, 274 30, 245 30 L 44 20 Z" fill="#78350F" stroke={OUTLINE} strokeWidth={8} />
        <line x1={62} y1={-8} x2={232} y2={-12} stroke="#B45309" strokeWidth={5} opacity={0.55} />
      </g>

      {/* Outer Seasoned Carbon-Steel Rim */}
      <circle cx={0} cy={0} r={374} fill="#374151" stroke={OUTLINE} strokeWidth={12} />
      {/* Inner Concave Wok Bowl with Specular Metallic Shading */}
      <circle cx={0} cy={0} r={342} fill={`url(#${idPrefix}_metal)`} stroke="#6B7280" strokeWidth={6} />
      <circle cx={0} cy={0} r={275} fill="none" stroke="#9CA3AF" strokeWidth={2.5} opacity={0.14} />
      <path d="M -292 -175 A 340 340 0 0 1 -132 -315" fill="none" stroke="#E5E7EB" strokeWidth={9} strokeLinecap="round" opacity={0.38} />
      <circle cx={0} cy={0} r={280} fill={`url(#${idPrefix}_hotCenter)`} />

      {/* FULL, HEAPING, MULTI-DIRECTIONAL TANGLED MOUND OF FLAT RICE NOODLES! */}
      <g transform={`rotate(${tossAngle})`}>
        {/* 1. Organic Scalloped Shaded Base Mound Filling the Wok Bowl (Zero Empty Gaps!) */}
        <path
          d="M -238 -25 C -242 -125, -162 -218, -58 -228 C 28 -236, 138 -216, 204 -138 C 254 -76, 256 36, 212 128 C 166 212, 62 238, -36 232 C -144 226, -234 152, -242 52 C -244 24, -236 4, -238 -25 Z"
          fill={`url(#${idPrefix}_noodleBed)`}
          stroke={OUTLINE}
          strokeWidth={8}
        />

        {/* 2. Deep Shadowed Under-Layer Noodle Folds for Lush 3D Volume */}
        {WOK_NOODLE_BACK_LAYER.map((d, i) => (
          <React.Fragment key={`bk_${i}`}>
            <path d={d} fill="none" stroke={OUTLINE} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
            <path d={d} fill="none" stroke={moundDeep} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
          </React.Fragment>
        ))}

        {/* 3. Generous Multi-Directional Tangled Flat Rice Noodle Ribbons! */}
        {WOK_NOODLE_TANGLE.map((strand, i) => (
          <React.Fragment key={`fg_${i}`}>
            <path d={strand.d} fill="none" stroke={OUTLINE} strokeWidth={strand.w + 6.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d={strand.d} fill="none" stroke={tones[strand.tone]} strokeWidth={strand.w} strokeLinecap="round" strokeLinejoin="round" />
            <path d={strand.d} fill="none" stroke="#FFFBEB" strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
          </React.Fragment>
        ))}

        {/* Crisp Bean Sprouts Woven Throughout the Tangled Noodle Mound */}
        {[
          [-152, -62, 24],
          [98, -112, -32],
          [-84, 128, 18],
          [134, 72, -20],
          [16, -24, 38],
          [-24, -135, -14],
          [158, -16, 48],
          [-146, 54, -42],
        ].map(([bx, by, br], i) => (
          <g key={`ws_${i}`} transform={`translate(${bx}, ${by}) rotate(${br})`}>
            <path d="M -24 4 Q 0 -10, 24 4" fill="none" stroke={OUTLINE} strokeWidth={10} strokeLinecap="round" />
            <path d="M -24 4 Q 0 -10, 24 4" fill="none" stroke="#FFFBEB" strokeWidth={5.5} strokeLinecap="round" />
            <circle cx={26} cy={4} r={4.5} fill="#FDE047" stroke={OUTLINE} strokeWidth={2.2} />
          </g>
        ))}

        {/* Fluffy Scrambled Egg Curds & Golden Pan-Seared Tofu Cubes */}
        {[
          [-112, 24, false],
          [56, -116, true],
          [136, -8, false],
          [-26, 134, true],
          [-78, -94, true],
          [64, 96, false],
          [4, 22, true],
        ].map(([ex, ey, isEgg], i) => (
          <rect
            key={`we_${i}`}
            x={(ex as number) - 14}
            y={(ey as number) - 11}
            width={28}
            height={22}
            rx={isEgg ? 10 : 5}
            fill={isEgg ? "#FEF08A" : "#FDE68A"}
            stroke={OUTLINE}
            strokeWidth={4}
            transform={`rotate(${i * 28}, ${ex}, ${ey})`}
          />
        ))}

        {/* Vibrant Thai Chives & Curled Prawns (Shown once Thai Makeover hits!) */}
        {(showThaiGarnish || sauceProgress > 0.55) && (
          <g>
            {[
              [-132, -96, -28],
              [112, -52, 24],
              [-62, 58, -16],
              [72, 118, 32],
              [-14, -64, 42],
              [142, 42, -36],
            ].map(([cx, cy, cr], i) => (
              <rect
                key={`wc_${i}`}
                x={-20}
                y={-4.5}
                width={40}
                height={9}
                rx={4.5}
                fill="#65A30D"
                stroke={OUTLINE}
                strokeWidth={3}
                transform={`translate(${cx}, ${cy}) rotate(${cr})`}
              />
            ))}
            {[
              [-96, -28, -22],
              [82, 34, 34],
              [14, -108, 12],
            ].map(([px, py, pr], i) => (
              <path
                key={`wp_${i}`}
                d="M -22 12 C -30 -14, -4 -30, 18 -18 C 32 -10, 28 12, 12 14 C 0 14, -4 2, 4 -4 C -10 -8, -10 10, -22 12 Z"
                fill="#FB7185"
                stroke={OUTLINE}
                strokeWidth={4.5}
                transform={`translate(${px}, ${py}) rotate(${pr})`}
              />
            ))}
          </g>
        )}
      </g>

      {/* GLEAMING CURVED METAL WOK SPATULA (CHUAN) ACTIVELY STIR-FRYING! */}
      {showSpatula && (
        <g transform={`translate(${145 + spatShift}, ${-155 - spatShift * 0.4}) rotate(${-36 + spatShift * 0.35})`}>
          {/* Curved steel shovel blade */}
          <path d="M -52 12 L 52 12 L 42 -68 C 18 -84, -18 -84, -42 -68 Z" fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" />
          <path d="M -32 -54 L 32 -54" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.75} />
          {/* Steel neck & wooden grip */}
          <rect x={-11} y={10} width={22} height={110} fill="#9CA3AF" stroke={OUTLINE} strokeWidth={5} />
          <rect x={-18} y={108} width={36} height={105} rx={12} fill="#78350F" stroke={OUTLINE} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// HISTORICAL KINGDOM OF SIAM SYMBOL (WHITE ELEPHANT) & MODERN THAILAND SYMBOL (GOLDEN TEMPLE SPIRE)
// ============================================================================

export const SiamWhiteElephantEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Historic Crimson Royal Siam Medallion */}
    <rect x={-194} y={-92} width={388} height={184} rx={24} fill="#991B1B" stroke={PADTHAI_PALETTE.gold} strokeWidth={7} />
    <rect x={-180} y={-78} width={360} height={156} rx={16} fill="none" stroke={PADTHAI_PALETTE.gold} strokeWidth={3} opacity={0.65} />

    {/* Iconic Historic White Elephant of Siam (Chang Phueak) in Crisp Silhouette Profile */}
    <g transform="translate(0, -14) scale(0.95)">
      {/* Ornate Golden Royal Pedestal */}
      <rect x={-76} y={42} width={152} height={16} rx={5} fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={4} />
      {/* White Elephant Body, Legs, Ear, Tusk & Raised Trunk */}
      <path
        d="M -66 42 L -66 -4 C -66 -38, -28 -56, 18 -54 C 46 -52, 68 -36, 76 -14 C 84 4, 98 2, 102 -12 C 110 -12, 112 10, 96 20 C 82 28, 66 20, 58 6 L 56 42 L 34 42 L 34 12 L 10 12 L 10 42 L -14 42 L -14 14 L -38 14 L -38 42 Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={5.5}
        strokeLinejoin="round"
      />
      {/* Royal Crimson & Gold Saddle Cloth */}
      <path d="M -28 -52 L 22 -52 L 26 -14 L -32 -14 Z" fill={PADTHAI_PALETTE.crimson} stroke={PADTHAI_PALETTE.gold} strokeWidth={4} />
      {/* Curved Ivory Tusk & Eye */}
      <path d="M 62 2 Q 86 8, 96 -6" fill="none" stroke="#FEF08A" strokeWidth={6} strokeLinecap="round" />
      <circle cx={56} cy={-24} r={4.5} fill={OUTLINE} />
      {/* Sweeping Ear */}
      <path d="M 28 -36 C 14 -34, 14 -6, 30 -6 C 42 -6, 42 -32, 28 -36 Z" fill="#F1F5F9" stroke={OUTLINE} strokeWidth={4} />
    </g>

    {/* Crisp Label */}
    <text x={0} y={76} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={22} letterSpacing="1.5">
      SIAM • WHITE ELEPHANT
    </text>
  </g>
);

export const ModernThailandTempleEmblem: React.FC<{
  x: number;
  y: number;
  scale?: number;
}> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Modern Royal Navy & Gold Thailand Emblem Medallion */}
    <rect x={-194} y={-92} width={388} height={184} rx={24} fill={PADTHAI_PALETTE.royalNavy} stroke={PADTHAI_PALETTE.gold} strokeWidth={7} />
    {/* Subtle Thai Flag Accent Bar */}
    <rect x={-182} y={-82} width={364} height={10} rx={4} fill={PADTHAI_PALETTE.crimson} />
    <rect x={-182} y={-72} width={364} height={6} fill="#FFFFFF" />

    {/* Iconic Golden Thai Grand Palace / Wat Arun Spire Silhouette */}
    <g transform="translate(0, -4)">
      {/* Side Pagoda Spires */}
      {[-74, 74].map((sx, i) => (
        <g key={i} transform={`translate(${sx}, 12)`}>
          <path d="M -22 36 L -14 -8 L 0 -42 L 14 -8 L 22 36 Z" fill="#F59E0B" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" />
          <line x1={0} y1={-42} x2={0} y2={-58} stroke={PADTHAI_PALETTE.gold} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* Grand Central Golden Chedi / Prang Tower */}
      <path d="M -52 48 L -42 12 L -28 -18 L -16 -46 L 0 -76 L 16 -46 L 28 -18 L 42 12 L 52 48 Z" fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round" />
      {/* Traditional Tiered Thai Roof Eaves (Chofa) */}
      <path d="M -58 24 L 0 4 L 58 24 M -44 -2 L 0 -18 L 44 -2 M -30 -26 L 0 -38 L 30 -26" fill="none" stroke={OUTLINE} strokeWidth={4.5} strokeLinecap="round" />
      <rect x={-14} y={24} width={28} height={24} rx={12} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={3.5} />
    </g>

    {/* Crisp Label */}
    <text x={0} y={76} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={22} letterSpacing="1.5">
      THAILAND • GOLDEN CHEDI
    </text>
  </g>
);

// ============================================================================
// ANIMATED DANCING WOK FLAMES
// ============================================================================

export const WokFlame: React.FC<{
  frame: number;
  cx?: number;
  baseY?: number;
  width?: number;
  scale?: number;
}> = ({ frame, cx = 540, baseY = 1230, width = 420, scale = 1 }) => {
  const tongues = [-0.42, -0.22, 0, 0.22, 0.42];
  return (
    <g transform={`translate(${cx}, ${baseY}) scale(${scale})`}>
      {tongues.map((ratio, idx) => {
        const tx = ratio * width;
        const sway = Math.sin(frame * 0.45 + idx * 1.7) * 18;
        const h = (115 + Math.cos(frame * 0.52 + idx * 2.1) * 28) * (1 - Math.abs(ratio) * 0.45);
        return (
          <g key={idx} transform={`translate(${tx}, 0)`}>
            <path
              d={`M -42 18 C -56 -28, ${sway - 22} ${-h * 0.65}, ${sway} ${-h} C ${sway + 24} ${-h * 0.62}, 56 -28, 42 18 Z`}
              fill="#EA580C"
              stroke={OUTLINE}
              strokeWidth={5}
            />
            <path
              d={`M -24 16 C -30 -18, ${sway * 0.65 - 12} ${-h * 0.48}, ${sway * 0.7} ${-h * 0.72} C ${sway * 0.65 + 12} ${-h * 0.48}, 30 -18, 24 16 Z`}
              fill="#FACC15"
            />
            <ellipse cx={0} cy={12} rx={22} ry={12} fill="#38BDF8" opacity={0.78} />
          </g>
        );
      })}
    </g>
  );
};

// ============================================================================
// ANIMATED WAVING THAI FLAG (THONG TRAIRONG: Red / White / Royal Navy / White / Red)
// ============================================================================

export const ThaiFlag: React.FC<{
  frame: number;
  idPrefix: string;
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
}> = ({ frame, idPrefix, x, y, scale = 1, opacity = 1 }) => {
  const w = 186;
  const h = 120;
  const hw = w / 2;
  const hh = h / 2;
  const w1 = Math.sin(frame * 0.22) * 7;
  const w2 = Math.cos(frame * 0.22) * 7;
  const clipId = `${idPrefix}_th_flag`;

  const clothPath = `M ${-hw} ${-hh} C ${-hw * 0.35} ${-hh + w1}, ${hw * 0.35} ${-hh - w2}, ${hw} ${-hh + w1 * 0.7} L ${hw} ${hh + w1 * 0.7} C ${hw * 0.35} ${hh - w2}, ${-hw * 0.35} ${hh + w1}, ${-hw} ${hh} Z`;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <clipPath id={clipId}>
          <path d={clothPath} />
        </clipPath>
        <linearGradient id={`${clipId}_sh`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.14" />
          <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="70%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <path d={clothPath} fill="#120804" opacity={0.35} transform="translate(6, 8)" />
      <g clipPath={`url(#${clipId})`}>
        <rect x={-hw - 10} y={-hh - 12} width={w + 20} height={h / 6 + 12} fill="#B91C1C" />
        <rect x={-hw - 10} y={-hh + h / 6} width={w + 20} height={h / 6} fill="#FFFFFF" />
        <rect x={-hw - 10} y={-hh + (h * 2) / 6} width={w + 20} height={(h * 2) / 6} fill="#1E3A8A" />
        <rect x={-hw - 10} y={-hh + (h * 4) / 6} width={w + 20} height={h / 6} fill="#FFFFFF" />
        <rect x={-hw - 10} y={-hh + (h * 5) / 6} width={w + 20} height={h / 6 + 14} fill="#B91C1C" />
        <rect x={-hw - 10} y={-hh - 16} width={w + 20} height={h + 32} fill={`url(#${clipId}_sh)`} />
      </g>
      <path d={clothPath} fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" />
    </g>
  );
};

// ============================================================================
// STYLIZED 1939 PRIME MINISTER PLAEK PHIBUNSONGKHRAM (Military Dress Cap & Uniform)
// ============================================================================

export const PrimeMinisterPhibun: React.FC<{
  x: number;
  y: number;
  scale?: number;
  silhouette?: boolean;
  holdingBowl?: boolean;
}> = ({ x, y, scale = 1, silhouette = false, holdingBowl = false }) => {
  const skin = silhouette ? "#EAB897" : "#EAB897";
  const uniform = silhouette ? "#F8FAFC" : "#F8FAFC";
  const trim = PADTHAI_PALETTE.royalNavy;
  const gold = PADTHAI_PALETTE.gold;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Tailored 1939 Field Marshal / Prime Minister Dress Tunic */}
      <path
        d="M -142 82 L 142 82 L 176 365 L -176 365 Z"
        fill={uniform}
        stroke={OUTLINE}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {/* Diagonal Crimson Sash & Gold Epaulets */}
      <path
        d="M -104 84 L 106 312 L 70 338 L -138 108 Z"
        fill={PADTHAI_PALETTE.crimson}
        stroke={OUTLINE}
        strokeWidth={5}
      />
      <rect x={-152} y={68} width={76} height={26} rx={8} fill={gold} stroke={OUTLINE} strokeWidth={5} />
      <rect x={76} y={68} width={76} height={26} rx={8} fill={gold} stroke={OUTLINE} strokeWidth={5} />
      {/* High Military Collar & Gold Buttons */}
      <rect x={-50} y={52} width={100} height={38} rx={10} fill={trim} stroke={OUTLINE} strokeWidth={5} />
      {[135, 185, 235, 285].map((by, i) => (
        <circle key={i} cx={0} cy={by} r={8.5} fill={gold} stroke={OUTLINE} strokeWidth={3.5} />
      ))}
      {/* Military Medal Ribbons & Gold Star Medal */}
      <rect x={36} y={132} width={66} height={20} rx={4} fill={PADTHAI_PALETTE.royalNavy} stroke={OUTLINE} strokeWidth={3.5} />
      <rect x={58} y={132} width={24} height={20} fill={PADTHAI_PALETTE.crimson} />
      <circle cx={68} cy={176} r={14} fill={gold} stroke={OUTLINE} strokeWidth={3.5} />

      {/* Neck & Strong Propaganda Portrait Head */}
      <rect x={-28} y={22} width={56} height={42} fill={skin} stroke={OUTLINE} strokeWidth={6} />
      <ellipse cx={0} cy={-26} rx={66} ry={72} fill={skin} stroke={OUTLINE} strokeWidth={7} />
      {/* Determined Propaganda Brow, Eyes & Stern Confident Expression */}
      <circle cx={-23} cy={-30} r={6.5} fill={OUTLINE} />
      <circle cx={23} cy={-30} r={6.5} fill={OUTLINE} />
      <path d="M -40 -48 L -10 -43 M 10 -43 L 40 -48" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
      <path d="M -20 6 Q 0 14, 20 6" fill="none" stroke={OUTLINE} strokeWidth={5.5} strokeLinecap="round" />

      {/* Iconic 1939 Thai Peaked Military Dress Cap */}
      <path
        d="M -82 -72 L -98 -136 C -52 -162, 52 -162, 98 -136 L 82 -72 Z"
        fill="#FFFFFF"
        stroke={OUTLINE}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <rect x={-80} y={-88} width={160} height={26} rx={5} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={5} />
      <path
        d="M -82 -66 Q 0 -44, 82 -66 L 72 -50 Q 0 -30, -72 -50 Z"
        fill="#111827"
        stroke={OUTLINE}
        strokeWidth={5}
      />
      <circle cx={0} cy={-116} r={19} fill={gold} stroke={OUTLINE} strokeWidth={4.5} />

      {/* Optional Raised Arms Presenting Dish Proudly */}
      {holdingBowl && (
        <g>
          <path d="M -142 135 Q -205 185, -135 225" fill="none" stroke={OUTLINE} strokeWidth={38} strokeLinecap="round" />
          <path d="M -142 135 Q -205 185, -135 225" fill="none" stroke={uniform} strokeWidth={25} strokeLinecap="round" />
          <path d="M 142 135 Q 205 185, 135 225" fill="none" stroke={OUTLINE} strokeWidth={38} strokeLinecap="round" />
          <path d="M 142 135 Q 205 185, 135 225" fill="none" stroke={uniform} strokeWidth={25} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// ============================================================================
// SHARED RETRO PROPAGANDA & STREET-FOOD HELPERS
// ============================================================================

export const RetroSunburst: React.FC<{
  frame: number;
  cx?: number;
  cy?: number;
  colorA?: string;
  colorB?: string;
  rays?: number;
  speed?: number;
}> = ({
  frame,
  cx = 540,
  cy = 880,
  colorA = PADTHAI_PALETTE.crimson,
  colorB = "#991B1B",
  rays = 16,
  speed = 0.55,
}) => (
  <g>
    <rect x={0} y={0} width={1080} height={1920} fill={colorA} />
    <g transform={`translate(${cx}, ${cy}) rotate(${frame * speed})`}>
      {Array.from({ length: rays }).map((_, i) => {
        const a0 = (i * 2 * Math.PI) / rays;
        const a1 = a0 + Math.PI / rays;
        const r = 1600;
        return (
          <polygon
            key={i}
            points={`0,0 ${Math.cos(a0) * r},${Math.sin(a0) * r} ${Math.cos(a1) * r},${Math.sin(a1) * r}`}
            fill={colorB}
          />
        );
      })}
    </g>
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
  baseY = 780,
  spread = 140,
  rise = 280,
  opacityMult = 0.88,
}) => {
  const curls = [
    { dx: -spread, dy: 12, start: 0, flip: 1, drift: 20 },
    { dx: 0, dy: -16, start: 22, flip: -1, drift: -24 },
    { dx: spread, dy: 14, start: 44, flip: 1, drift: 18 },
  ];

  return (
    <g>
      {curls.map((c, i) => {
        const raw = ((frame + c.start) % 66 + 66) % 66;
        const p = raw / 66;
        const y = baseY + c.dy - p * rise;
        const x = cx + c.dx + Math.sin(p * Math.PI * 2) * c.drift;
        const op = interpolate(p, [0, 0.2, 0.72, 1], [0, 0.85, 0.65, 0]) * opacityMult;
        const sc = interpolate(p, [0, 1], [0.55, 1.15]);
        return (
          <g key={i} transform={`translate(${x}, ${y}) scale(${sc * c.flip}, ${sc})`} opacity={op}>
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
  y = 350,
  scale = 1,
  bg = PADTHAI_PALETTE.royalNavy,
  border = PADTHAI_PALETTE.gold,
  textColor = PADTHAI_PALETTE.cream,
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

export const LowerSubtitleBand: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#0F172A" stopOpacity="0" />
        <stop offset="45%" stopColor="#0F172A" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#090D16" stopOpacity="0.92" />
      </linearGradient>
    </defs>
    <rect x={0} y={1360} width={1080} height={560} fill={`url(#${id})`} />
  </g>
);

// ============================================================================
// WORD-BY-WORD KINETIC CAPTIONS (Bottom Safe Zone, High-Contrast Gold Highlight)
// ============================================================================

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const activeSeg = PADTHAI_CAPTIONS.find(
    (seg) => sec >= seg.startSec && sec <= seg.endSec
  );
  if (!activeSeg) return null;

  const progress = Math.max(
    0,
    Math.min(0.999, (sec - activeSeg.startSec) / Math.max(0.1, activeSeg.endSec - activeSeg.startSec))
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
    config: { damping: 14, stiffness: 220, mass: 0.5 },
  });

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
          maxWidth: 920,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "10px 18px",
          transform: `scale(${interpolate(segPop, [0, 1], [0.92, 1])})`,
          padding: "0 32px",
        }}
      >
        {visibleWords.map((word, idx) => {
          const isCurrent = idx === localActive;
          return (
            <span
              key={`${chunkIndex}_${idx}`}
              style={{
                fontFamily: "'Montserrat', 'Arial Black', sans-serif",
                fontWeight: 900,
                fontSize: isCurrent ? 64 : 58,
                lineHeight: 1.12,
                letterSpacing: "1px",
                color: isCurrent ? PADTHAI_PALETTE.gold : "#FFFFFF",
                WebkitTextStroke: "4px #140905",
                paintOrder: "stroke fill",
                textShadow: "0 6px 14px rgba(0,0,0,0.85)",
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
