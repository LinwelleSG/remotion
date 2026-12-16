import React from "react";
import { AbsoluteFill } from "remotion";

const OUTLINE = "#23140c";

export interface ChannelBannerProps {
  channelName?: string;
  tagline?: string;
  showSafeZones?: boolean;
}

export interface ChannelIconProps {
  showCropGuide?: boolean;
}

// ============================================================================
// SHARED VECTOR MOTIFS (Cel-Shaded 2D Style)
// ============================================================================

const CompassRose: React.FC<{
  cx: number;
  cy: number;
  radius: number;
  opacity?: number;
}> = ({ cx, cy, radius, opacity = 1 }) => {
  const outer = radius;
  const inner = radius * 0.24;
  const diag = radius * 0.62;
  const diagInner = radius * 0.16;

  return (
    <g transform={`translate(${cx}, ${cy})`} opacity={opacity}>
      <circle
        cx={0}
        cy={0}
        r={outer * 0.78}
        fill="none"
        stroke="#d4a04a"
        strokeWidth={Math.max(3, radius * 0.015)}
        strokeDasharray="12 10"
      />
      <circle
        cx={0}
        cy={0}
        r={outer * 0.52}
        fill="none"
        stroke="#f2c96b"
        strokeWidth={Math.max(2, radius * 0.012)}
      />

      {/* Diagonal 4-point star */}
      {[45, 135, 225, 315].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <polygon
            points={`0,${-diag} ${diagInner},0 0,0`}
            fill="#e3ab44"
            stroke={OUTLINE}
            strokeWidth={3}
            strokeLinejoin="round"
          />
          <polygon
            points={`0,${-diag} ${-diagInner},0 0,0`}
            fill="#9e641d"
            stroke={OUTLINE}
            strokeWidth={3}
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* Cardinal 4-point star */}
      {[0, 90, 180, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <polygon
            points={`0,${-outer} ${inner},0 0,0`}
            fill="#ffe17d"
            stroke={OUTLINE}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <polygon
            points={`0,${-outer} ${-inner},0 0,0`}
            fill="#b87324"
            stroke={OUTLINE}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </g>
      ))}

      <circle
        cx={0}
        cy={0}
        r={radius * 0.12}
        fill="#fff3bd"
        stroke={OUTLINE}
        strokeWidth={4}
      />
    </g>
  );
};

const WorldPalayokEmblem: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  idPrefix: string;
}> = ({ cx, cy, scale = 1, idPrefix }) => (
  <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
    <defs>
      <linearGradient id={`${idPrefix}_pot`} x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#d46635" />
        <stop offset="55%" stopColor="#a6431d" />
        <stop offset="100%" stopColor="#69260d" />
      </linearGradient>
      <radialGradient id={`${idPrefix}_broth`} cx="50%" cy="48%" r="60%">
        <stop offset="0%" stopColor="#ffec99" />
        <stop offset="65%" stopColor="#f5b83d" />
        <stop offset="100%" stopColor="#c46b16" />
      </radialGradient>
      <clipPath id={`${idPrefix}_potClip`}>
        <path d="M -148 -30 C -175 72, -130 165, 0 176 C 130 165, 175 72, 148 -30 Z" />
      </clipPath>
    </defs>

    {/* Crossed Wood Logs */}
    <g transform="translate(0, 176) rotate(-13)">
      <rect
        x={-148}
        y={-18}
        width={296}
        height={36}
        rx={16}
        fill="#5e3319"
        stroke={OUTLINE}
        strokeWidth={7}
      />
      <rect x={-132} y={-11} width={255} height={9} rx={4} fill="#804927" />
    </g>
    <g transform="translate(0, 180) rotate(13)">
      <rect
        x={-142}
        y={-18}
        width={284}
        height={36}
        rx={16}
        fill="#4d2812"
        stroke={OUTLINE}
        strokeWidth={7}
      />
    </g>

    {/* Cel-Shaded Flames */}
    {[
      { x: -95, y: 158, s: 0.72 },
      { x: -45, y: 165, s: 0.92 },
      { x: 0, y: 154, s: 1.04 },
      { x: 48, y: 165, s: 0.9 },
      { x: 96, y: 158, s: 0.7 },
    ].map((f, i) => (
      <g key={i} transform={`translate(${f.x}, ${f.y}) scale(${f.s})`}>
        <path
          d="M 0 -76 C 24 -45, 38 -15, 29 14 C 22 34, -22 34, -29 14 C -38 -15, -24 -45, 0 -76 Z"
          fill="#ff7b1c"
          stroke={OUTLINE}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <path
          d="M 0 -46 C 13 -26, 20 -8, 14 12 C 10 24, -10 24, -14 12 C -20 -8, -13 -26, 0 -46 Z"
          fill="#ffe46b"
        />
      </g>
    ))}

    {/* Pot Ear Handles */}
    <path
      d="M -146 -12 C -204 -18, -206 46, -150 48"
      fill="none"
      stroke="#9c401c"
      strokeWidth={24}
      strokeLinecap="round"
    />
    <path
      d="M -146 -12 C -204 -18, -206 46, -150 48"
      fill="none"
      stroke={OUTLINE}
      strokeWidth={7}
      strokeLinecap="round"
    />
    <path
      d="M 146 -12 C 204 -18, 206 46, 150 48"
      fill="none"
      stroke="#9c401c"
      strokeWidth={24}
      strokeLinecap="round"
    />
    <path
      d="M 146 -12 C 204 -18, 206 46, 150 48"
      fill="none"
      stroke={OUTLINE}
      strokeWidth={7}
      strokeLinecap="round"
    />

    {/* Clay Pot Body */}
    <path
      d="M -148 -30 C -175 72, -130 165, 0 176 C 130 165, 175 72, 148 -30 Z"
      fill={`url(#${idPrefix}_pot)`}
      stroke={OUTLINE}
      strokeWidth={9}
      strokeLinejoin="round"
    />

    {/* Stylized Globe Meridians & Continents engraved on the Clay Pot */}
    <g clipPath={`url(#${idPrefix}_potClip)`}>
      {/* Latitude & Longitude Grid */}
      <g fill="none" stroke="#ffd885" strokeWidth={3} opacity={0.32}>
        <ellipse cx={0} cy={70} rx={58} ry={120} />
        <ellipse cx={0} cy={70} rx={116} ry={120} />
        <line x1={0} y1={-40} x2={0} y2={185} />
        <path d="M -170 42 Q 0 70 170 42" />
        <path d="M -170 96 Q 0 124 170 96" />
      </g>

      {/* Stylized Gold-Leaf Continents */}
      <g fill="#f5cc70" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round">
        {/* Americas */}
        <path d="M -112 22 C -86 14, -64 34, -74 56 C -84 74, -68 92, -52 108 C -44 126, -64 156, -78 150 C -92 132, -96 102, -108 82 C -122 64, -128 38, -112 22 Z" />
        {/* Europe & Africa */}
        <path d="M -22 18 C 8 10, 32 22, 26 42 C 12 52, 28 66, 36 88 C 42 112, 22 148, 2 146 C -14 142, -16 106, -24 88 C -36 70, -34 32, -22 18 Z" />
        {/* Asia & Archipelagos */}
        <path d="M 42 16 C 84 12, 128 24, 134 54 C 124 78, 96 86, 78 76 C 64 68, 48 56, 42 16 Z" />
        {/* Southeast Asian Archipelago / Philippines Accent */}
        <circle cx={102} cy={98} r={9} />
        <circle cx={120} cy={112} r={7} />
        <path d="M 86 124 C 102 118, 122 126, 118 142 C 102 148, 84 138, 86 124 Z" />
      </g>

      {/* Trade Route Dotted Arcs */}
      <path
        d="M -78 65 Q 0 28 96 88"
        fill="none"
        stroke="#fff7d6"
        strokeWidth={4}
        strokeDasharray="8 8"
      />
      <path
        d="M 102 98 Q 14 132 -66 108"
        fill="none"
        stroke="#fff7d6"
        strokeWidth={4}
        strokeDasharray="8 8"
      />

      {/* Lower Cel Shadow */}
      <path
        d="M -165 82 C -125 148, -62 172, 0 176 C 62 172, 125 148, 165 82 L 170 190 L -170 190 Z"
        fill="#3b1204"
        opacity={0.42}
      />
    </g>

    {/* Pot Rim & Simmering Golden Broth */}
    <ellipse
      cx={0}
      cy={-30}
      rx={162}
      ry={46}
      fill="#c45c31"
      stroke={OUTLINE}
      strokeWidth={9}
    />
    <ellipse
      cx={0}
      cy={-28}
      rx={134}
      ry={32}
      fill={`url(#${idPrefix}_broth)`}
      stroke={OUTLINE}
      strokeWidth={6}
    />
    {/* Rim Highlight */}
    <path
      d="M -132 -48 A 145 38 0 0 1 132 -48"
      fill="none"
      stroke="#eb8854"
      strokeWidth={7}
      strokeLinecap="round"
    />

    {/* Stylized 2D Steam Curls */}
    <g stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" fill="#fffdf5">
      <path d="M -52 -42 C -76 -70, -72 -106, -42 -124 C -24 -136, -28 -166, -54 -176 C -20 -184, 0 -144, -26 -116 C -48 -94, -46 -64, -30 -44 Z" />
      <path d="M 4 -48 C -26 -84, -22 -130, 14 -154 C 38 -170, 32 -210, -4 -224 C 42 -232, 66 -178, 30 -142 C 2 -114, 4 -78, 28 -48 Z" />
      <path d="M 56 -42 C 34 -68, 38 -102, 66 -120 C 84 -132, 80 -160, 56 -170 C 88 -176, 106 -138, 82 -112 C 62 -90, 64 -62, 78 -44 Z" />
    </g>
  </g>
);

// ============================================================================
// 1. YOUTUBE CHANNEL BANNER (2560 x 1440)
// Safe Zone (All Devices): 1546 x 423 centered at x: 507..2053, y: 508.5..931.5
// ============================================================================

export const ChannelBanner: React.FC<ChannelBannerProps> = ({
  channelName = "ORIGIN OF DISHES",
  tagline = "SURVIVAL  •  TRADE  •  EMPIRE  •  FOOD HISTORY",
  showSafeZones = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#24130a" }}>
      <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
        <defs>
          <linearGradient id="bn_bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3d2111" />
            <stop offset="50%" stopColor="#2b160b" />
            <stop offset="100%" stopColor="#1b0d06" />
          </linearGradient>

          <radialGradient id="bn_glow" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#ffcb66" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#cf6625" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1b0d06" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="bn_titleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fff8d6" />
            <stop offset="52%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <linearGradient id="bn_ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8f1e18" />
            <stop offset="50%" stopColor="#b82921" />
            <stop offset="100%" stopColor="#8f1e18" />
          </linearGradient>
        </defs>

        {/* Full TV Canvas Background */}
        <rect x={0} y={0} width={2560} height={1440} fill="url(#bn_bg)" />

        {/* Subtle Vintage Nautical Map Grid across entire TV canvas */}
        <g stroke="#d49b4b" strokeWidth={2} opacity={0.14}>
          {Array.from({ length: 17 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 160} y1={0} x2={i * 160} y2={1440} />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h-${i}`} x1={0} y1={i * 160} x2={2560} y2={i * 160} />
          ))}
        </g>

        {/* Large Decorative Trade-Route Arcs (Full TV & Desktop Bleed) */}
        <g fill="none" stroke="#f5c45e" opacity={0.28}>
          <path
            d="M -60 980 Q 620 260 1280 720 T 2620 460"
            strokeWidth={6}
            strokeDasharray="18 16"
          />
          <path
            d="M -60 440 Q 640 1160 1320 710 T 2620 990"
            strokeWidth={5}
            strokeDasharray="14 14"
          />
          <circle cx={420} cy={685} r={14} fill="#FBBF24" stroke={OUTLINE} strokeWidth={4} />
          <circle cx={2140} cy={740} r={14} fill="#FBBF24" stroke={OUTLINE} strokeWidth={4} />
        </g>

        {/* Ambient Warm Center Glow */}
        <ellipse cx={1280} cy={720} rx={1050} ry={460} fill="url(#bn_glow)" />

        {/* Background Compass Rose behind Safe Zone */}
        <CompassRose cx={1280} cy={720} radius={540} opacity={0.18} />

        {/* Left & Right Desktop-Band Architectural Accents (x: 0..500 & 2060..2560) */}
        <g opacity={0.85}>
          {/* Left Stylized Galleon Sail Silhouette */}
          <g transform="translate(265, 720)">
            <circle cx={0} cy={0} r={168} fill="#3d2010" stroke="#c48b3b" strokeWidth={5} />
            <path
              d="M -68 52 L 72 52 L 52 92 C 18 106, -18 106, -52 92 Z"
              fill="#8f4a22"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <line x1={0} y1={52} x2={0} y2={-95} stroke={OUTLINE} strokeWidth={8} />
            <path
              d="M -6 -88 C 52 -66, 74 -20, 62 34 L -6 36 Z"
              fill="#f7e4b6"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path
              d="M -14 -72 C -54 -48, -68 -10, -58 34 L -14 36 Z"
              fill="#e3c78d"
              stroke={OUTLINE}
              strokeWidth={6}
            />
          </g>

          {/* Right Stylized Spice & Mortar Crest */}
          <g transform="translate(2295, 720)">
            <circle cx={0} cy={0} r={168} fill="#3d2010" stroke="#c48b3b" strokeWidth={5} />
            {/* Bay Leaves */}
            <path
              d="M -78 -35 C -38 -75, 22 -75, 58 -35 C 22 5, -38 5, -78 -35 Z"
              fill="#6e7a36"
              stroke={OUTLINE}
              strokeWidth={6}
              transform="rotate(-24, -10, -35)"
            />
            {/* Chili & Garlic */}
            <path
              d="M 10 38 C 48 20, 88 -12, 92 -52 C 62 -32, 34 -4, 4 20 Z"
              fill="#c92a22"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <ellipse
              cx={-36}
              cy={42}
              rx={46}
              ry={38}
              fill="#fff5db"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path d="M -36 4 L -36 80 M -54 12 Q -60 44 -50 76 M -18 12 Q -12 44 -22 76" fill="none" stroke={OUTLINE} strokeWidth={4} />
            {/* Peppercorns */}
            <circle cx={42} cy={62} r={12} fill="#1f1512" stroke={OUTLINE} strokeWidth={4} />
            <circle cx={72} cy={46} r={11} fill="#1f1512" stroke={OUTLINE} strokeWidth={4} />
          </g>
        </g>

        {/* Horizontal Gold Frame Rules defining Desktop Band (y: 508.5..931.5) */}
        <line x1={0} y1={522} x2={2560} y2={522} stroke="#d49b4b" strokeWidth={4} opacity={0.55} />
        <line x1={0} y1={918} x2={2560} y2={918} stroke="#d49b4b" strokeWidth={4} opacity={0.55} />

        {/* ====================================================================
            UNIVERSAL SAFE ZONE CONTENT (1546 x 423 -> x: 507..2053, y: 508..931)
           ==================================================================== */}

        {/* Left Focal Emblem inside Safe Zone */}
        <g transform="translate(725, 725)">
          <circle
            cx={0}
            cy={0}
            r={164}
            fill="#472210"
            stroke="#f2c45a"
            strokeWidth={8}
          />
          <circle
            cx={0}
            cy={0}
            r={148}
            fill="none"
            stroke={OUTLINE}
            strokeWidth={5}
          />
          <WorldPalayokEmblem cx={0} cy={14} scale={0.56} idPrefix="bn" />
        </g>

        {/* Right Primary Title Lockup inside Safe Zone */}
        <g transform="translate(945, 718)">
          {/* Top Eyebrow Label */}
          <text
            x={4}
            y={-88}
            fontFamily="'Montserrat', 'Poppins', 'Arial Black', sans-serif"
            fontWeight={800}
            fontSize={34}
            letterSpacing="0.28em"
            fill="#ffe194"
          >
            ANIMATED WORLD FOOD HISTORY
          </text>

          {/* Main Channel Title */}
          <text
            x={0}
            y={18}
            fontFamily="'Montserrat', 'Poppins', 'Arial Black', sans-serif"
            fontWeight={900}
            fontSize={106}
            letterSpacing="0.02em"
            fill="url(#bn_titleGrad)"
            stroke={OUTLINE}
            strokeWidth={16}
            paintOrder="stroke fill"
          >
            {channelName}
          </text>

          {/* Crimson Tagline Ribbon */}
          <g transform="translate(0, 52)">
            <rect
              x={0}
              y={0}
              width={990}
              height={62}
              rx={10}
              fill="url(#bn_ribbon)"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <rect
              x={8}
              y={8}
              width={974}
              height={46}
              rx={6}
              fill="none"
              stroke="#f5c96b"
              strokeWidth={2.5}
              opacity={0.75}
            />
            <text
              x={495}
              y={42}
              textAnchor="middle"
              fontFamily="'Montserrat', 'Poppins', 'Arial Black', sans-serif"
              fontWeight={800}
              fontSize={30}
              letterSpacing="0.14em"
              fill="#fff7e0"
            >
              {tagline}
            </text>
          </g>
        </g>

        {/* Optional YouTube Safe Zone Diagnostic Guides */}
        {showSafeZones && (
          <g pointerEvents="none">
            {/* Desktop Max Area: 2560 x 423 */}
            <rect
              x={0}
              y={508.5}
              width={2560}
              height={423}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={4}
              strokeDasharray="16 12"
            />
            {/* All-Device Text & Logo Safe Area: 1546 x 423 */}
            <rect
              x={507}
              y={508.5}
              width={1546}
              height={423}
              fill="none"
              stroke="#22c55e"
              strokeWidth={6}
              strokeDasharray="14 10"
            />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// 2. YOUTUBE CHANNEL ICON (800 x 800, optimized for circular avatar crop)
// ============================================================================

export const ChannelIcon: React.FC<ChannelIconProps> = ({
  showCropGuide = false,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1f1008" }}>
      <svg viewBox="0 0 800 800" width={800} height={800}>
        <defs>
          <radialGradient id="ic_bg" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#6b3416" />
            <stop offset="60%" stopColor="#3b1b0c" />
            <stop offset="100%" stopColor="#1c0c05" />
          </radialGradient>

          <linearGradient id="ic_goldRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff0a6" />
            <stop offset="45%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#9c5a11" />
          </linearGradient>

          <radialGradient id="ic_hearth" cx="50%" cy="54%" r="44%">
            <stop offset="0%" stopColor="#ffdb78" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#e87a24" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#1c0c05" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Base Fill */}
        <rect x={0} y={0} width={800} height={800} fill="url(#ic_bg)" />

        {/* Outer Concentric Seal Rings (sized to sit inside circular crop) */}
        <circle
          cx={400}
          cy={400}
          r={366}
          fill="#7a1b16"
          stroke="url(#ic_goldRing)"
          strokeWidth={22}
        />
        <circle
          cx={400}
          cy={400}
          r={354}
          fill="none"
          stroke={OUTLINE}
          strokeWidth={7}
        />
        <circle
          cx={400}
          cy={400}
          r={316}
          fill="url(#ic_bg)"
          stroke="url(#ic_goldRing)"
          strokeWidth={10}
        />
        <circle
          cx={400}
          cy={400}
          r={308}
          fill="none"
          stroke={OUTLINE}
          strokeWidth={6}
        />

        {/* Cardinal Gold Studs on Crimson Outer Ring */}
        {[0, 90, 180, 270].map((deg) => (
          <g key={deg} transform={`translate(400, 400) rotate(${deg})`}>
            <polygon
              points="0,-352 13,-335 0,-318 -13,-335"
              fill="#ffe478"
              stroke={OUTLINE}
              strokeWidth={4}
            />
          </g>
        ))}

        {/* Diagonal Accent Dots */}
        {[45, 135, 225, 315].map((deg) => (
          <g key={deg} transform={`translate(400, 400) rotate(${deg})`}>
            <circle
              cx={0}
              cy={-335}
              r={8}
              fill="#FBBF24"
              stroke={OUTLINE}
              strokeWidth={3.5}
            />
          </g>
        ))}

        {/* Hearth Glow & Background Compass Rose */}
        <circle cx={400} cy={400} r={304} fill="url(#ic_hearth)" />
        <CompassRose cx={400} cy={400} radius={286} opacity={0.45} />

        {/* Centerpiece World-Palayok Emblem (High Legibility at 36px Avatar Size) */}
        <WorldPalayokEmblem cx={400} cy={436} scale={1.18} idPrefix="ic" />

        {/* Optional Circular Avatar Crop Guide */}
        {showCropGuide && (
          <circle
            cx={400}
            cy={400}
            r={398}
            fill="none"
            stroke="#22c55e"
            strokeWidth={6}
            strokeDasharray="16 12"
          />
        )}
      </svg>
    </AbsoluteFill>
  );
};