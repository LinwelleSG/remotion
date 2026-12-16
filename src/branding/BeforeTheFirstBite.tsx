import React from "react";
import { AbsoluteFill } from "remotion";

export interface BrandingProps {
  showGuides?: boolean;
}

const SafeZoneGuides: React.FC = () => (
  <g pointerEvents="none">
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
);

const IconCropGuide: React.FC = () => (
  <circle
    cx={400}
    cy={400}
    r={396}
    fill="none"
    stroke="#22c55e"
    strokeWidth={6}
    strokeDasharray="16 12"
    pointerEvents="none"
  />
);

// ============================================================================
// SET 1: HORIZON BOWL
// Vessel silhouette holding global terrain + minimal rising steam
// ============================================================================

export const BannerSet1: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#151210" }}>
      <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
        <defs>
          <radialGradient id="s1b_glow" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#d6502c" stopOpacity="0.22" />
            <stop offset="60%" stopColor="#8c3318" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#151210" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={2560} height={1440} fill="#151210" />
        <rect x={0} y={0} width={2560} height={1440} fill="url(#s1b_glow)" />

        {/* Subtle Topographic Elevation Lines (TV & Desktop Bleed) */}
        <g fill="none" stroke="#f4ece0" strokeWidth={2} opacity={0.07}>
          <path d="M -100 320 Q 520 180 1280 310 T 2660 240" />
          <path d="M -100 410 Q 580 280 1280 400 T 2660 350" />
          <path d="M -100 1090 Q 640 1220 1280 1070 T 2660 1160" />
          <path d="M -100 1210 Q 640 1320 1280 1180 T 2660 1280" />
        </g>

        {/* Continuous Global Horizon Silhouette along bottom of Desktop Band */}
        {/* Back Terrain Layer: Volcanoes, Desert Mesas, Domes, Mountain Ridges */}
        <path
          d="M 0 932
             L 0 835
             C 95 820, 170 720, 235 640
             L 265 640
             C 325 725, 395 805, 480 828
             L 560 828 L 590 775 L 705 775 L 735 832
             C 840 835, 920 800, 1020 818
             C 1130 838, 1390 838, 1520 818
             C 1610 804, 1690 832, 1775 828
             L 1805 780 Q 1865 735 1925 780 L 1950 828
             C 2050 825, 2145 735, 2245 655
             L 2345 760 L 2430 705 L 2560 820
             L 2560 932 Z"
          fill="#261e19"
        />

        {/* Mid Terraced Contour Band */}
        <path
          d="M 0 932
             L 0 878
             Q 320 820 640 872
             T 1280 882
             T 1920 868
             T 2560 880
             L 2560 932 Z"
          fill="#36261d"
        />

        {/* Crisp Horizon Rule at Base of Safe Zone */}
        <line x1={0} y1={931} x2={2560} y2={931} stroke="#d6502c" strokeWidth={4} opacity={0.85} />

        {/* Subtle Rising Sun Disc Behind Center Mark */}
        <circle cx={1280} cy={618} r={78} fill="#d6502c" opacity={0.18} />

        {/* Minimalist Horizon-Bowl Emblem centered above Title */}
        <g transform="translate(1280, 610)">
          {/* Rising steam curve */}
          <path
            d="M 0 -20 C -14 -40, 14 -58, 0 -80"
            fill="none"
            stroke="#e6a756"
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Minimal mountain peaks sitting on rim */}
          <path
            d="M -54 0 L -20 -36 L 6 -6 L 26 -24 L 54 0 Z"
            fill="#f4ece0"
          />
          {/* Bowl silhouette below horizon rim */}
          <path
            d="M -72 6 C -70 52, -36 74, 0 74 C 36 74, 70 52, 72 6 Z"
            fill="#d6502c"
          />
          <rect x={-26} y={76} width={52} height={8} rx={4} fill="#d6502c" />
        </g>

        {/* Primary Typography inside Safe Zone */}
        <text
          x={1280}
          y={778}
          textAnchor="middle"
          fontFamily="'Montserrat', 'Helvetica Neue', 'Arial Black', sans-serif"
          fontWeight={900}
          fontSize={92}
          letterSpacing="0.09em"
          fill="#f4ece0"
        >
          BEFORE THE FIRST BITE
        </text>

        {/* Minimal Sub-Rule */}
        <line x1={1040} y1={816} x2={1520} y2={816} stroke="#e6a756" strokeWidth={3} opacity={0.75} />

        {showGuides && <SafeZoneGuides />}
      </svg>
    </AbsoluteFill>
  );
};

export const IconSet1: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#151210" }}>
      <svg viewBox="0 0 800 800" width={800} height={800}>
        <defs>
          <radialGradient id="s1i_sun" cx="50%" cy="40%" r="48%">
            <stop offset="0%" stopColor="#e6a756" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#151210" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={800} height={800} fill="#151210" />
        <circle cx={400} cy={360} r={340} fill="url(#s1i_sun)" />

        {/* Warm Sun Disc */}
        <circle cx={455} cy={275} r={82} fill="#e6a756" />

        {/* Single Minimal Rising Steam Line */}
        <path
          d="M 400 265 C 366 218, 434 172, 398 122"
          fill="none"
          stroke="#f4ece0"
          strokeWidth={18}
          strokeLinecap="round"
        />

        {/* Stylized Geographic Silhouette Resting Directly on the Bowl Rim */}
        <path
          d="M 192 436
             L 295 292
             L 334 292
             L 414 398
             L 488 326
             L 562 396
             L 608 436 Z"
          fill="#f4ece0"
        />
        {/* Secondary Contour Terrace Cut */}
        <path
          d="M 218 436 Q 360 368 584 436 Z"
          fill="#d9c9b2"
        />

        {/* Clean Vessel / Bowl Silhouette Forming the Lower Hemisphere */}
        <path
          d="M 164 456 C 172 608, 276 664, 400 664 C 524 664, 628 608, 636 456 Z"
          fill="#d6502c"
        />
        {/* Minimal Foot Ring */}
        <rect x={312} y={672} width={176} height={24} rx={12} fill="#d6502c" />

        {showGuides && <IconCropGuide />}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SET 2: BITTEN ATLAS
// Minimalist plate with a crisp "first bite" cutout revealing a world landscape
// ============================================================================

const BittenPlateMark: React.FC<{
  cx: number;
  cy: number;
  r: number;
  idPrefix: string;
}> = ({ cx, cy, r, idPrefix }) => {
  const s = r / 260;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
      <defs>
        <mask id={`${idPrefix}_biteMask`}>
          <rect x={-320} y={-320} width={640} height={640} fill="#ffffff" />
          {/* Crisp First-Bite Scalloped Cutout (Upper-Right Rim) */}
          <circle cx={195} cy={-165} r={88} fill="#000000" />
          <circle cx={238} cy={-105} r={54} fill="#000000" />
          <circle cx={136} cy={-216} r={50} fill="#000000" />
        </mask>
        <clipPath id={`${idPrefix}_innerClip`}>
          <circle cx={0} cy={0} r={212} />
        </clipPath>
      </defs>

      <g mask={`url(#${idPrefix}_biteMask)`}>
        {/* Outer Plate Rim */}
        <circle cx={0} cy={0} r={260} fill="#f5f2eb" />

        {/* Inner Plate Well Holding the World Landscape */}
        <g clipPath={`url(#${idPrefix}_innerClip)`}>
          {/* Sky */}
          <rect x={-220} y={-220} width={440} height={440} fill="#e8dfd1" />

          {/* Warm Setting Sun */}
          <circle cx={-65} cy={-55} r={58} fill="#e5a94c" />

          {/* Calm Sea Strip */}
          <rect x={-220} y={24} width={440} height={74} fill="#2c4957" />
          <line x1={-120} y1={52} x2={40} y2={52} stroke="#f5f2eb" strokeWidth={5} opacity={0.45} />
          <line x1={-40} y1={74} x2={95} y2={74} stroke="#f5f2eb" strokeWidth={4} opacity={0.35} />

          {/* Distant Mountain Ridge */}
          <path
            d="M -230 34 L -135 -48 L -55 18 L 35 -68 L 135 16 L 230 -24 L 230 42 L -230 42 Z"
            fill="#566e63"
          />

          {/* Foreground Terracotta Terraces / Dunes */}
          <path
            d="M -230 92 Q -85 45 40 96 T 230 84 L 230 230 L -230 230 Z"
            fill="#c9422b"
          />
          <path
            d="M -230 144 Q -20 105 230 156 L 230 230 L -230 230 Z"
            fill="#9e2f1d"
          />
        </g>

        {/* Crisp Inner Rim Ring */}
        <circle cx={0} cy={0} r={212} fill="none" stroke="#111317" strokeWidth={8} />
      </g>
    </g>
  );
};

export const BannerSet2: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#111317" }}>
      <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
        <rect x={0} y={0} width={2560} height={1440} fill="#111317" />

        {/* Minimal Meridian Grid Lines Across TV Canvas */}
        <g stroke="#f5f2eb" strokeWidth={1.5} opacity={0.07}>
          <line x1={0} y1={508} x2={2560} y2={508} />
          <line x1={0} y1={932} x2={2560} y2={932} />
          <line x1={507} y1={0} x2={507} y2={1440} />
          <line x1={2053} y1={0} x2={2053} y2={1440} />
          <circle cx={725} cy={720} r={420} fill="none" />
          <circle cx={725} cy={720} r={680} fill="none" />
        </g>

        {/* Minimalist Abstract Ridge Lines on Outer Desktop Wings */}
        <path
          d="M 0 820 L 140 735 L 270 790 L 390 705 L 480 820"
          fill="none"
          stroke="#f5f2eb"
          strokeWidth={3}
          opacity={0.14}
        />
        <path
          d="M 2080 820 L 2200 725 L 2310 780 L 2440 695 L 2560 800"
          fill="none"
          stroke="#f5f2eb"
          strokeWidth={3}
          opacity={0.14}
        />

        {/* Safe Zone Left: Bitten Atlas Plate Emblem */}
        <BittenPlateMark cx={725} cy={720} r={154} idPrefix="s2b" />

        {/* Safe Zone Right: Editorial Typographic Lockup */}
        <g transform="translate(955, 720)">
          <text
            x={4}
            y={-52}
            fontFamily="'Montserrat', 'Helvetica Neue', Arial, sans-serif"
            fontWeight={600}
            fontSize={48}
            letterSpacing="0.34em"
            fill="#e5a94c"
          >
            BEFORE THE
          </text>
          <text
            x={0}
            y={74}
            fontFamily="'Montserrat', 'Helvetica Neue', 'Arial Black', sans-serif"
            fontWeight={900}
            fontSize={134}
            letterSpacing="0.04em"
            fill="#f5f2eb"
          >
            FIRST BITE
          </text>
          {/* Minimal Accent Bar */}
          <rect x={4} y={108} width={140} height={10} rx={5} fill="#c9422b" />
          <circle cx={170} cy={113} r={5} fill="#e5a94c" />
        </g>

        {showGuides && <SafeZoneGuides />}
      </svg>
    </AbsoluteFill>
  );
};

export const IconSet2: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#111317" }}>
      <svg viewBox="0 0 800 800" width={800} height={800}>
        <rect x={0} y={0} width={800} height={800} fill="#111317" />
        {/* Subtle outer meridian hair-ring */}
        <circle
          cx={400}
          cy={400}
          r={350}
          fill="none"
          stroke="#f5f2eb"
          strokeWidth={3}
          opacity={0.12}
        />
        <BittenPlateMark cx={400} cy={400} r={282} idPrefix="s2i" />
        {showGuides && <IconCropGuide />}
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SET 3: TERROIR PORTALS
// Clean architectural arches pairing minimalist landscapes + origin motifs
// ============================================================================

const ArchPortal: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  variant: "tropics" | "desert" | "terraces" | "coast";
  idPrefix: string;
}> = ({ x, y, w, h, variant, idPrefix }) => {
  const r = w / 2;
  const archPath = `M 0 ${r} A ${r} ${r} 0 0 1 ${w} ${r} L ${w} ${h} L 0 ${h} Z`;
  const clipId = `${idPrefix}_${variant}`;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <clipPath id={clipId}>
          <path d={archPath} />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        {/* Warm Editorial Backdrop */}
        <rect x={0} y={0} width={w} height={h} fill="#f4ece0" />

        {variant === "tropics" && (
          <>
            <circle cx={w * 0.65} cy={h * 0.28} r={w * 0.19} fill="#e8a33d" />
            <path
              d={`M -10 ${h * 0.72} L ${w * 0.36} ${h * 0.36} L ${w * 0.44} ${h * 0.36} L ${w * 0.82} ${h * 0.72} Z`}
              fill="#2e5c57"
            />
            <rect x={0} y={h * 0.72} width={w} height={h * 0.3} fill="#1d424a" />
            {/* Minimal Steam / Vapor Arc */}
            <path
              d={`M ${w * 0.4} ${h * 0.3} C ${w * 0.33} ${h * 0.22}, ${w * 0.48} ${h * 0.16}, ${w * 0.41} ${h * 0.08}`}
              fill="none"
              stroke="#c64a2b"
              strokeWidth={w * 0.032}
              strokeLinecap="round"
            />
          </>
        )}

        {variant === "desert" && (
          <>
            <circle cx={w * 0.5} cy={h * 0.32} r={w * 0.24} fill="#e8a33d" />
            {/* Flat-Topped Mesa */}
            <path
              d={`M -10 ${h * 0.74} L ${w * 0.2} ${h * 0.52} L ${w * 0.78} ${h * 0.52} L ${w + 10} ${h * 0.74} Z`}
              fill="#c64a2b"
            />
            <rect x={0} y={h * 0.72} width={w} height={h * 0.3} fill="#7d2c19" />
            {/* Minimal Agave / Chili Silhouette */}
            <path
              d={`M ${w * 0.5} ${h * 0.88} Q ${w * 0.38} ${h * 0.72} ${w * 0.34} ${h * 0.62} M ${w * 0.5} ${h * 0.88} L ${w * 0.5} ${h * 0.58} M ${w * 0.5} ${h * 0.88} Q ${w * 0.62} ${h * 0.72} ${w * 0.66} ${h * 0.62}`}
              fill="none"
              stroke="#f4ece0"
              strokeWidth={w * 0.038}
              strokeLinecap="round"
            />
          </>
        )}

        {variant === "terraces" && (
          <>
            <circle cx={w * 0.34} cy={h * 0.28} r={w * 0.18} fill="#c64a2b" />
            {/* Stepped Agricultural Terraces */}
            <path
              d={`M 0 ${h * 0.52} Q ${w * 0.5} ${h * 0.44} ${w} ${h * 0.55} L ${w} ${h} L 0 ${h} Z`}
              fill="#557d63"
            />
            <path
              d={`M 0 ${h * 0.65} Q ${w * 0.45} ${h * 0.58} ${w} ${h * 0.68} L ${w} ${h} L 0 ${h} Z`}
              fill="#375c4b"
            />
            <path
              d={`M 0 ${h * 0.78} Q ${w * 0.55} ${h * 0.72} ${w} ${h * 0.82} L ${w} ${h} L 0 ${h} Z`}
              fill="#1e3d36"
            />
            {/* Minimal Grain Stalk */}
            <path
              d={`M ${w * 0.58} ${h * 0.92} Q ${w * 0.56} ${h * 0.66} ${w * 0.68} ${h * 0.44}`}
              fill="none"
              stroke="#e8a33d"
              strokeWidth={w * 0.032}
              strokeLinecap="round"
            />
          </>
        )}

        {variant === "coast" && (
          <>
            <circle cx={w * 0.5} cy={h * 0.34} r={w * 0.2} fill="#e8a33d" />
            {/* Coastal Cliffs & Sea */}
            <path
              d={`M 0 ${h * 0.58} L ${w * 0.38} ${h * 0.58} L ${w * 0.48} ${h * 0.74} L 0 ${h * 0.74} Z`}
              fill="#c64a2b"
            />
            <rect x={0} y={h * 0.72} width={w} height={h * 0.3} fill="#255466" />
            {/* Minimal Botanical Sprig / Olive Leaf */}
            <ellipse
              cx={w * 0.66}
              cy={h * 0.58}
              rx={w * 0.14}
              ry={w * 0.06}
              fill="#4d7857"
              transform={`rotate(-35, ${w * 0.66}, ${h * 0.58})`}
            />
          </>
        )}
      </g>

      {/* Crisp Arch Border */}
      <path d={archPath} fill="none" stroke="#e8a33d" strokeWidth={5} />
    </g>
  );
};

export const BannerSet3: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1d23" }}>
      <svg viewBox="0 0 2560 1440" width={2560} height={1440}>
        <rect x={0} y={0} width={2560} height={1440} fill="#0e1d23" />

        {/* Subtle Horizontal Framing Rules */}
        <line x1={0} y1={528} x2={2560} y2={528} stroke="#e8a33d" strokeWidth={2} opacity={0.28} />
        <line x1={0} y1={912} x2={2560} y2={912} stroke="#e8a33d" strokeWidth={2} opacity={0.28} />

        {/* Outer Desktop-Wing Portals */}
        <g opacity={0.62}>
          <ArchPortal x={170} y={565} w={210} h={310} variant="tropics" idPrefix="s3b" />
          <ArchPortal x={2180} y={565} w={210} h={310} variant="coast" idPrefix="s3b" />
        </g>

        {/* Safe Zone Flanking Portals */}
        <ArchPortal x={555} y={565} w={210} h={310} variant="desert" idPrefix="s3b" />
        <ArchPortal x={1795} y={565} w={210} h={310} variant="terraces" idPrefix="s3b" />

        {/* Safe Zone Center Editorial Lockup */}
        <g transform="translate(1280, 720)">
          <text
            x={0}
            y={-42}
            textAnchor="middle"
            fontFamily="'Georgia', 'Times New Roman', serif"
            fontWeight={700}
            fontSize={44}
            letterSpacing="0.32em"
            fill="#e8a33d"
          >
            BEFORE THE
          </text>
          <text
            x={0}
            y={64}
            textAnchor="middle"
            fontFamily="'Georgia', 'Times New Roman', serif"
            fontWeight={700}
            fontSize={106}
            letterSpacing="0.08em"
            fill="#f4ece0"
          >
            FIRST BITE
          </text>
          <line x1={-160} y1={108} x2={160} y2={108} stroke="#c64a2b" strokeWidth={5} />
        </g>

        {showGuides && <SafeZoneGuides />}
      </svg>
    </AbsoluteFill>
  );
};

export const IconSet3: React.FC<BrandingProps> = ({ showGuides = false }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1d23" }}>
      <svg viewBox="0 0 800 800" width={800} height={800}>
        <defs>
          <clipPath id="s3i_archClip">
            <path d="M 190 320 A 210 210 0 0 1 610 320 L 610 660 L 190 660 Z" />
          </clipPath>
        </defs>

        <rect x={0} y={0} width={800} height={800} fill="#0e1d23" />

        {/* Single Centered Arch Portal */}
        <g clipPath="url(#s3i_archClip)">
          <rect x={180} y={100} width={440} height={570} fill="#f4ece0" />

          {/* Sun */}
          <circle cx={400} cy={275} r={88} fill="#e8a33d" />

          {/* Layered Hills & Terraces */}
          <path d="M 170 460 Q 320 350 470 440 T 630 430 L 630 670 L 170 670 Z" fill="#3a6659" />
          <path d="M 170 520 Q 400 450 630 535 L 630 670 L 170 670 Z" fill="#1e424a" />

          {/* Minimal Centerpiece Grain / Steam Origin Glyph */}
          <g fill="#c64a2b">
            <rect x={392} y={325} width={16} height={295} rx={8} />
            <ellipse cx={364} cy={410} rx={26} ry={13} transform="rotate(-35, 364, 410)" />
            <ellipse cx={436} cy={410} rx={26} ry={13} transform="rotate(35, 436, 410)" />
            <ellipse cx={360} cy={475} rx={30} ry={14} transform="rotate(-35, 360, 475)" />
            <ellipse cx={440} cy={475} rx={30} ry={14} transform="rotate(35, 440, 475)" />
            <ellipse cx={400} cy={340} rx={14} ry={28} />
          </g>
        </g>

        {/* Crisp Gold Arch Outline */}
        <path
          d="M 190 320 A 210 210 0 0 1 610 320 L 610 660 L 190 660 Z"
          fill="none"
          stroke="#e8a33d"
          strokeWidth={14}
        />

        {showGuides && <IconCropGuide />}
      </svg>
    </AbsoluteFill>
  );
};
