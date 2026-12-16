import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  interpolateColors,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const ADOBO_VIDEO_CONFIG = {
  id: "TrueOriginOfAdobo",
  fps: 30,
  width: 1080,
  height: 1920,
  durationInFrames: 1500,
} as const;

const OUTLINE = "#23140c";

export interface TrueOriginOfAdoboProps {
  /** Set true once /public/audio/vo.mp3 and /public/audio/sfx/*.mp3 are placed. */
  enableAudio?: boolean;
  /** Toggle kinetic word-by-word captions. */
  showCaptions?: boolean;
}

interface CaptionWord {
  text: string;
  start: number;
  end: number;
}

interface CaptionPhrase {
  start: number;
  end: number;
  words: CaptionWord[];
}

const CAPTION_PHRASES: CaptionPhrase[] = [
  // Word cues aligned locally to the voiceover and rounded to 30 fps.
  {
    start: 0,
    end: 52,
    words: [
      { text: "ADOBO", start: 0, end: 15 },
      { text: "IS", start: 15, end: 25 },
      { text: "A", start: 25, end: 31 },
      { text: "SPANISH", start: 31, end: 40 },
      { text: "WORD.", start: 40, end: 52 },
    ],
  },
  {
    start: 68,
    end: 98,
    words: [
      { text: "THE", start: 68, end: 69 },
      { text: "DISH", start: 69, end: 78 },
      { text: "ISN'T.", start: 78, end: 98 },
    ],
  },
  {
    start: 115,
    end: 158,
    words: [
      { text: "LONG", start: 115, end: 119 },
      { text: "BEFORE", start: 119, end: 131 },
      { text: "SPAIN", start: 131, end: 141 },
      { text: "ARRIVED,", start: 141, end: 158 },
    ],
  },
  {
    start: 168,
    end: 234,
    words: [
      { text: "FILIPINOS", start: 168, end: 183 },
      { text: "FACED", start: 183, end: 192 },
      { text: "A", start: 192, end: 201 },
      { text: "MASSIVE", start: 201, end: 214 },
      { text: "PROBLEM.", start: 214, end: 234 },
    ],
  },
  {
    start: 253,
    end: 287,
    words: [
      { text: "NO", start: 253, end: 259 },
      { text: "REFRIGERATORS,", start: 259, end: 287 },
    ],
  },
  {
    start: 301,
    end: 343,
    words: [
      { text: "SCORCHING", start: 301, end: 317 },
      { text: "TROPICAL", start: 317, end: 329 },
      { text: "HEAT,", start: 329, end: 343 },
    ],
  },
  {
    start: 359,
    end: 407,
    words: [
      { text: "MEAT", start: 359, end: 364 },
      { text: "SPOILED", start: 364, end: 380 },
      { text: "IN", start: 380, end: 392 },
      { text: "HOURS.", start: 392, end: 407 },
    ],
  },
  {
    start: 431,
    end: 437,
    words: [{ text: "SO,", start: 431, end: 437 }],
  },
  {
    start: 459,
    end: 485,
    words: [
      { text: "INDIGENOUS", start: 459, end: 469 },
      { text: "COOKS", start: 469, end: 473 },
      { text: "INVENTED", start: 473, end: 485 },
    ],
  },
  {
    start: 485,
    end: 541,
    words: [
      { text: "A", start: 485, end: 493 },
      { text: "GENIUS", start: 493, end: 507 },
      { text: "PRESERVATION", start: 507, end: 522 },
      { text: "METHOD.", start: 522, end: 541 },
    ],
  },
  {
    start: 556,
    end: 593,
    words: [
      { text: "THEY", start: 556, end: 558 },
      { text: "STEWED", start: 558, end: 572 },
      { text: "MEAT", start: 572, end: 577 },
      { text: "IN", start: 577, end: 584 },
      { text: "LOCAL", start: 584, end: 593 },
    ],
  },
  {
    start: 593,
    end: 623,
    words: [
      { text: "VINEGAR", start: 593, end: 604 },
      { text: "AND", start: 604, end: 613 },
      { text: "SALT.", start: 613, end: 623 },
    ],
  },
  {
    start: 638,
    end: 677,
    words: [
      { text: "THE", start: 638, end: 641 },
      { text: "ACID", start: 641, end: 653 },
      { text: "KILLED", start: 653, end: 662 },
      { text: "BACTERIA", start: 662, end: 677 },
    ],
  },
  {
    start: 677,
    end: 736,
    words: [
      { text: "AND", start: 677, end: 690 },
      { text: "KEPT", start: 690, end: 696 },
      { text: "FOOD", start: 696, end: 705 },
      { text: "FRESH", start: 705, end: 716 },
      { text: "FOR", start: 716, end: 724 },
      { text: "DAYS.", start: 724, end: 736 },
    ],
  },
  {
    start: 757,
    end: 811,
    words: [
      { text: "THEN,", start: 757, end: 767 },
      { text: "IN", start: 772, end: 778 },
      { text: "THE", start: 778, end: 781 },
      { text: "1500S,", start: 781, end: 811 },
    ],
  },
  {
    start: 817,
    end: 854,
    words: [
      { text: "SPANISH", start: 817, end: 824 },
      { text: "COLONIZERS", start: 824, end: 842 },
      { text: "LANDED.", start: 842, end: 854 },
    ],
  },
  {
    start: 854,
    end: 916,
    words: [
      { text: "THEY", start: 854, end: 874 },
      { text: "SAW", start: 874, end: 882 },
      { text: "LOCALS", start: 882, end: 893 },
      { text: "BRAISING", start: 893, end: 909 },
      { text: "MEAT", start: 909, end: 916 },
    ],
  },
  {
    start: 916,
    end: 950,
    words: [
      { text: "IN", start: 916, end: 923 },
      { text: "VINEGAR", start: 923, end: 932 },
      { text: "AND", start: 932, end: 939 },
      { text: "GARLIC.", start: 939, end: 950 },
    ],
  },
  {
    start: 967,
    end: 1020,
    words: [
      { text: "IT", start: 967, end: 970 },
      { text: "REMINDED", start: 970, end: 978 },
      { text: "THEM", start: 978, end: 987 },
      { text: "OF", start: 987, end: 992 },
      { text: "THEIR", start: 992, end: 995 },
      { text: "OWN", start: 995, end: 1002 },
      { text: "MARINADE,", start: 1002, end: 1020 },
    ],
  },
  {
    start: 1033,
    end: 1046,
    words: [{ text: "ADOBAR.", start: 1033, end: 1046 }],
  },
  {
    start: 1059,
    end: 1103,
    words: [
      { text: "SO,", start: 1059, end: 1068 },
      { text: "THE", start: 1075, end: 1079 },
      { text: "SPANIARDS", start: 1079, end: 1094 },
      { text: "SLAPPED", start: 1094, end: 1103 },
    ],
  },
  {
    start: 1103,
    end: 1133,
    words: [
      { text: "THEIR", start: 1103, end: 1109 },
      { text: "OWN", start: 1109, end: 1114 },
      { text: "NAME", start: 1114, end: 1120 },
      { text: "ON", start: 1120, end: 1126 },
      { text: "IT.", start: 1126, end: 1133 },
    ],
  },
  {
    start: 1145,
    end: 1200,
    words: [
      { text: "LATER,", start: 1145, end: 1154 },
      { text: "CHINESE", start: 1164, end: 1172 },
      { text: "TRADERS", start: 1172, end: 1183 },
      { text: "INTRODUCED", start: 1183, end: 1200 },
    ],
  },
  {
    start: 1200,
    end: 1255,
    words: [
      { text: "SOY", start: 1200, end: 1211 },
      { text: "SAUCE,", start: 1211, end: 1221 },
      { text: "REPLACING", start: 1230, end: 1237 },
      { text: "THE", start: 1237, end: 1246 },
      { text: "SALT.", start: 1246, end: 1255 },
    ],
  },
  {
    start: 1282,
    end: 1295,
    words: [
      { text: "SPANISH", start: 1282, end: 1287 },
      { text: "NAME,", start: 1287, end: 1295 },
    ],
  },
  {
    start: 1310,
    end: 1342,
    words: [
      { text: "CHINESE", start: 1310, end: 1319 },
      { text: "SOY", start: 1319, end: 1328 },
      { text: "SAUCE.", start: 1328, end: 1342 },
    ],
  },
  {
    start: 1355,
    end: 1420,
    words: [
      { text: "100%", start: 1355, end: 1388 },
      { text: "FILIPINO", start: 1388, end: 1406 },
      { text: "SOUL.", start: 1406, end: 1420 },
    ],
  },
  {
    start: 1439,
    end: 1493,
    words: [
      { text: "THAT'S", start: 1439, end: 1448 },
      { text: "THE", start: 1448, end: 1453 },
      { text: "TRUE", start: 1453, end: 1462 },
      { text: "STORY", start: 1462, end: 1472 },
      { text: "OF", start: 1472, end: 1483 },
      { text: "ADOBO.", start: 1483, end: 1493 },
    ],
  },
];

// ============================================================================
// SHARED VISUAL PRIMITIVES
// ============================================================================

const LowerSubtitleBand: React.FC<{ id: string; color?: string }> = ({
  id,
  color = "#1f1108",
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity={0} />
        <stop offset="32%" stopColor={color} stopOpacity={0.76} />
        <stop offset="100%" stopColor={color} stopOpacity={0.95} />
      </linearGradient>
    </defs>
    <rect x={0} y={1380} width={1080} height={540} fill={`url(#${id})`} />
  </>
);

const WoodFire: React.FC<{
  frame: number;
  cx?: number;
  cy?: number;
  scale?: number;
}> = ({ frame, cx = 540, cy = 1255, scale = 1 }) => {
  const flames = [
    { x: -190, y: -20, s: 0.9, speed: 0.42, phase: 0.2 },
    { x: -85, y: -10, s: 1.15, speed: 0.37, phase: 1.4 },
    { x: 0, y: -25, s: 1.25, speed: 0.45, phase: 2.6 },
    { x: 95, y: -10, s: 1.1, speed: 0.39, phase: 3.8 },
    { x: 190, y: -20, s: 0.88, speed: 0.44, phase: 5.0 },
  ];

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <g transform="translate(0, 10) rotate(-14)">
        <rect
          x={-250}
          y={-28}
          width={500}
          height={56}
          rx={26}
          fill="#5e3319"
          stroke={OUTLINE}
          strokeWidth={6}
        />
        <rect x={-230} y={-20} width={450} height={14} rx={7} fill="#7d4726" />
      </g>
      <g transform="translate(0, 17) rotate(13)">
        <rect
          x={-240}
          y={-26}
          width={480}
          height={52}
          rx={24}
          fill="#4d2812"
          stroke={OUTLINE}
          strokeWidth={6}
        />
        <rect x={-215} y={-18} width={420} height={12} rx={6} fill="#6e3d20" />
      </g>
      {flames.map((fl, i) => {
        const flicker = 1 + Math.sin(frame * fl.speed + fl.phase) * 0.14;
        const sway = Math.cos(frame * fl.speed * 0.8 + fl.phase) * 8;
        return (
          <g
            key={i}
            transform={`translate(${fl.x + sway}, ${fl.y}) scale(${fl.s * flicker})`}
          >
            <path
              d="M 0 -105 C 34 -62, 54 -22, 42 18 C 32 46, -32 46, -42 18 C -54 -22, -34 -62, 0 -105 Z"
              fill="#ff7b1c"
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <path
              d="M 0 -64 C 18 -36, 28 -10, 20 16 C 14 32, -14 32, -20 16 C -28 -10, -18 -36, 0 -64 Z"
              fill="#ffe05d"
            />
          </g>
        );
      })}
    </g>
  );
};

const SteamCurls: React.FC<{
  frame: number;
  cx?: number;
  baseY?: number;
  spread?: number;
  rise?: number;
  opacityMult?: number;
}> = ({
  frame,
  cx = 540,
  baseY = 800,
  spread = 160,
  rise = 400,
  opacityMult = 1,
}) => {
  const curls = [
    { dx: -spread, dy: 10, start: 0, flip: 1, drift: 26 },
    { dx: 0, dy: -20, start: 26, flip: -1, drift: -30 },
    { dx: spread, dy: 15, start: 54, flip: 1, drift: 24 },
  ];
  return (
    <g>
      {curls.map((c, i) => {
        const progress = ((frame + c.start) % 90) / 90;
        const y = baseY + c.dy - progress * rise;
        const x = cx + c.dx + Math.sin(progress * Math.PI * 2 + i) * c.drift;
        const opacity =
          interpolate(progress, [0, 0.16, 0.82, 1], [0, 0.9, 0.82, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }) * opacityMult;
        const s = 0.72 + progress * 0.36;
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

const BambooHutBackground: React.FC<{ idPrefix: string }> = ({ idPrefix }) => (
  <g>
    <defs>
      <linearGradient id={`${idPrefix}_hutWall`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#694224" />
        <stop offset="55%" stopColor="#4c2e17" />
        <stop offset="100%" stopColor="#2c190c" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1080} height={1920} fill={`url(#${idPrefix}_hutWall)`} />
    {Array.from({ length: 14 }).map((_, idx) => {
      const y = 70 + idx * 78;
      return (
        <g key={idx}>
          <rect
            x={0}
            y={y}
            width={1080}
            height={44}
            fill={idx % 2 === 0 ? "#5a381d" : "#4f3018"}
            stroke={OUTLINE}
            strokeWidth={3}
          />
          <line
            x1={0}
            y1={y + 14}
            x2={1080}
            y2={y + 14}
            stroke="#7b502c"
            strokeWidth={2}
            opacity={0.45}
          />
        </g>
      );
    })}
    {[80, 235, 845, 1000].map((px, i) => (
      <g key={i}>
        <rect
          x={px - 28}
          y={0}
          width={56}
          height={1450}
          fill="#8c6239"
          stroke={OUTLINE}
          strokeWidth={5}
        />
        <rect x={px - 18} y={0} width={12} height={1450} fill="#ab7b4b" opacity={0.65} />
        <rect
          x={px - 32}
          y={480 + i * 70}
          width={64}
          height={16}
          rx={5}
          fill="#694625"
          stroke={OUTLINE}
          strokeWidth={4}
        />
      </g>
    ))}
  </g>
);

// ============================================================================
// SCENE 01 (0 - 90): "Adobo is a Spanish word. The dish isn't."
// Spring Punch-Out: scale 1.15 -> 1.0 (damping: 12), micro-shake on "isn't"
// ============================================================================

const S1_PORK = [
  { x: -138, y: -22, w: 132, h: 72, rot: -16, phase: 0.3 },
  { x: 18, y: -52, w: 148, h: 78, rot: 12, phase: 1.5 },
  { x: 145, y: -12, w: 124, h: 68, rot: 22, phase: 2.7 },
  { x: -48, y: 34, w: 136, h: 70, rot: -8, phase: 3.9 },
];

const S1_GARLIC = [
  { cx: -195, cy: 26, rx: 28, ry: 20, rot: -24, phase: 0.7 },
  { cx: 68, cy: 48, rx: 26, ry: 19, rot: 18, phase: 1.9 },
  { cx: -12, cy: -96, rx: 25, ry: 18, rot: -10, phase: 3.1 },
  { cx: 185, cy: -68, rx: 24, ry: 17, rot: 28, phase: 4.3 },
];

const Scene01Palayok: React.FC<{ overrideFrame?: number }> = ({ overrideFrame }) => {
  const currentFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const frame = overrideFrame !== undefined ? overrideFrame : currentFrame;

  const punchSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 120, mass: 0.8 },
  });
  const scale = interpolate(punchSpring, [0, 1], [1.15, 1.0]);

  // Micro-shake on "isn't" (frames 64 - 80)
  const shakeEnv =
    frame >= 64 && frame <= 80
      ? interpolate(frame, [64, 68, 80], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const shakeX = Math.sin(frame * 2.8) * 14 * shakeEnv;
  const shakeY = Math.cos(frame * 3.4) * 10 * shakeEnv;

  const xSlam = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.6 },
  });
  const xScale = frame < 64 ? 0 : interpolate(xSlam, [0, 1], [2.4, 1]);
  const xOpacity = frame < 64 ? 0 : interpolate(xSlam, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

  const brothRipple = Math.sin(frame * 0.32);

  return (
    <AbsoluteFill style={{ backgroundColor: "#382112", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${scale})`,
          transformOrigin: "50% 48%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <radialGradient id="s1_hearthGlow" cx="50%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#ffd269" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#e87a24" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#2c190c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s1_clayPot" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#c45c31" />
              <stop offset="55%" stopColor="#9c421e" />
              <stop offset="100%" stopColor="#6b2910" />
            </linearGradient>
            <radialGradient id="s1_broth" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#fff6b8" stopOpacity="0.68" />
              <stop offset="70%" stopColor="#f3df76" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#cbb246" stopOpacity="0.62" />
            </radialGradient>
            <linearGradient id="s1_pork" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7e6d2" />
              <stop offset="58%" stopColor="#e6cbb0" />
              <stop offset="100%" stopColor="#c9a889" />
            </linearGradient>
          </defs>

          <BambooHutBackground idPrefix="s1" />
          <ellipse cx={540} cy={1030} rx={520} ry={440} fill="url(#s1_hearthGlow)" />
          <WoodFire frame={frame} cx={540} cy={1255} />

          {/* Traditional Earthen Clay Pot (Palayok) */}
          <g>
            <path
              d="M 215 865 C 165 1045, 235 1235, 540 1255 C 845 1235, 915 1045, 865 865 Z"
              fill="url(#s1_clayPot)"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path
              d="M 212 1035 C 245 1175, 365 1244, 540 1255 C 715 1244, 835 1175, 868 1035 C 795 1145, 680 1195, 540 1195 C 400 1195, 285 1145, 212 1035 Z"
              fill="#5c210b"
              opacity={0.55}
            />
            <ellipse
              cx={540}
              cy={865}
              rx={345}
              ry={128}
              fill="#b55229"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <path
              d="M 225 835 A 330 115 0 0 1 855 835"
              fill="none"
              stroke="#df7848"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <ellipse
              cx={540}
              cy={872}
              rx={302}
              ry={104}
              fill="#6e3819"
              stroke={OUTLINE}
              strokeWidth={5}
            />

            {/* Pale boiled pork belly & whole peeled garlic cloves (NO soy sauce/bay leaves) */}
            <g transform="translate(540, 876)">
              {S1_PORK.map((chunk, i) => {
                const bob = Math.sin(frame * 0.24 + chunk.phase) * 3.5;
                const tilt = chunk.rot + Math.cos(frame * 0.18 + chunk.phase) * 2;
                return (
                  <g
                    key={i}
                    transform={`translate(${chunk.x}, ${chunk.y + bob}) rotate(${tilt})`}
                  >
                    <rect
                      x={-chunk.w / 2}
                      y={-chunk.h / 2}
                      width={chunk.w}
                      height={chunk.h}
                      rx={20}
                      fill="url(#s1_pork)"
                      stroke={OUTLINE}
                      strokeWidth={5}
                    />
                    <rect
                      x={-chunk.w / 2 + 8}
                      y={-chunk.h / 2 + 7}
                      width={chunk.w - 16}
                      height={15}
                      rx={7}
                      fill="#fffaf2"
                    />
                  </g>
                );
              })}
              {S1_GARLIC.map((g, i) => {
                const bob = Math.cos(frame * 0.26 + g.phase) * 3;
                return (
                  <g
                    key={i}
                    transform={`translate(${g.cx}, ${g.cy + bob}) rotate(${g.rot})`}
                  >
                    <ellipse
                      cx={0}
                      cy={0}
                      rx={g.rx}
                      ry={g.ry}
                      fill="#fff6df"
                      stroke={OUTLINE}
                      strokeWidth={4.5}
                    />
                    <ellipse
                      cx={-5}
                      cy={-4}
                      rx={g.rx * 0.42}
                      ry={g.ry * 0.32}
                      fill="#ffffff"
                    />
                  </g>
                );
              })}
            </g>

            {/* Clear yellowish vinegar broth */}
            <ellipse
              cx={540}
              cy={878}
              rx={296 + brothRipple * 2}
              ry={100 + brothRipple * 1.2}
              fill="url(#s1_broth)"
              stroke="#fff4a3"
              strokeOpacity={0.45}
              strokeWidth={3}
            />
          </g>

          <SteamCurls frame={frame} cx={540} baseY={795} spread={155} rise={420} />

          {/* Spanish Flag badge inside Safe Zone (y: 280) with animated X slam on "isn't" */}
          <g transform="translate(720, 285)">
            <g transform="rotate(4)">
              <rect
                x={0}
                y={0}
                width={260}
                height={172}
                rx={12}
                fill="#AA151B"
                stroke={OUTLINE}
                strokeWidth={7}
              />
              <rect x={4} y={44} width={252} height={84} fill="#F1BF00" />
              <g transform="translate(62, 60)">
                <rect
                  x={0}
                  y={10}
                  width={34}
                  height={38}
                  rx={4}
                  fill="#AA151B"
                  stroke={OUTLINE}
                  strokeWidth={3}
                />
                <path
                  d="M -3 10 L 17 -6 L 37 10 Z"
                  fill="#F1BF00"
                  stroke={OUTLINE}
                  strokeWidth={3}
                />
                <rect x={8} y={20} width={7} height={14} fill="#F1BF00" />
                <rect x={19} y={20} width={7} height={14} fill="#F1BF00" />
              </g>
            </g>

            {/* Slamming X across flag on "isn't" */}
            <g
              transform={`translate(130, 86) scale(${xScale}) rotate(-6)`}
              opacity={xOpacity}
            >
              <path
                d="M -115 -78 L 115 78 M 115 -78 L -115 78"
                fill="none"
                stroke="#fff6df"
                strokeWidth={34}
                strokeLinecap="round"
              />
              <path
                d="M -115 -78 L 115 78 M 115 -78 L -115 78"
                fill="none"
                stroke="#c9181e"
                strokeWidth={20}
                strokeLinecap="round"
              />
            </g>
          </g>

          <LowerSubtitleBand id="s1_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 02 (90 - 180): Pre-Colonial Archipelago
// Vertical Pan Up: scale 1.08, translateY +40px -> -40px (linear)
// ============================================================================

const Scene02Archipelago: React.FC = () => {
  const frame = useCurrentFrame();
  const translateY = interpolate(frame, [0, 90], [40, -40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boat1X = interpolate(frame, [0, 90], [-45, 55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const boat2X = interpolate(frame, [0, 90], [35, -35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cloudDrift = frame * 0.65;
  const bob1 = Math.sin(frame * 0.18) * 6;
  const bob2 = Math.cos(frame * 0.16) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: "#156d7a", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(1.08) translateY(${translateY}px)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s2_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#62c4e8" />
              <stop offset="52%" stopColor="#b5e7e0" />
              <stop offset="100%" stopColor="#ffdc8c" />
            </linearGradient>
            <linearGradient id="s2_sea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#28b8c5" />
              <stop offset="55%" stopColor="#12889b" />
              <stop offset="100%" stopColor="#0a4f61" />
            </linearGradient>
            <linearGradient id="s2_isle" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4db85c" />
              <stop offset="60%" stopColor="#267a44" />
              <stop offset="100%" stopColor="#165232" />
            </linearGradient>
          </defs>

          {/* Golden Tropical Sky */}
          <rect x={0} y={0} width={1080} height={880} fill="url(#s2_sky)" />

          {/* Glowing Sun */}
          <circle cx={540} cy={430} r={145} fill="#fff3b0" opacity={0.35} />
          <circle cx={540} cy={430} r={88} fill="#ffe478" stroke={OUTLINE} strokeWidth={5} />

          {/* Stylized Puffy Clouds */}
          <g transform={`translate(${cloudDrift}, 0)`}>
            <path
              d="M 80 350 C 70 300, 145 275, 185 305 C 215 265, 305 275, 320 325 C 365 320, 395 360, 370 390 L 95 390 C 60 390, 55 360, 80 350 Z"
              fill="#fff7e2"
              stroke={OUTLINE}
              strokeWidth={5}
            />
            <path
              d="M 670 315 C 660 270, 730 245, 775 275 C 815 235, 910 245, 925 295 C 970 295, 995 335, 965 365 L 685 365 C 645 365, 645 325, 670 315 Z"
              fill="#fff7e2"
              stroke={OUTLINE}
              strokeWidth={5}
            />
          </g>

          {/* Turquoise Sea */}
          <rect x={0} y={840} width={1080} height={1080} fill="url(#s2_sea)" />
          <line x1={0} y1={840} x2={1080} y2={840} stroke={OUTLINE} strokeWidth={5} />

          {/* Distant Lush Emerald Islands */}
          <path
            d="M -20 845 C 80 650, 220 560, 360 660 C 440 715, 520 790, 620 845 Z"
            fill="url(#s2_isle)"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          <path
            d="M 520 845 C 640 710, 790 610, 940 690 C 1010 730, 1060 790, 1110 845 Z"
            fill="#2d8c4e"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          {/* Cel highlight ridges on mountains */}
          <path
            d="M 220 622 C 265 655, 320 730, 390 838 L 285 838 C 245 755, 225 695, 220 622 Z"
            fill="#66cf6f"
            opacity={0.45}
          />

          {/* Shimmering sea ripples */}
          {[910, 975, 1060, 1155, 1270].map((y, idx) => (
            <g key={idx} opacity={0.55}>
              <line
                x1={140 + ((idx * 170 + frame * 1.4) % 520)}
                y1={y}
                x2={290 + ((idx * 170 + frame * 1.4) % 520)}
                y2={y}
                stroke="#bdf5f0"
                strokeWidth={6}
                strokeLinecap="round"
              />
              <line
                x1={560 + ((idx * 90 - frame * 1.1 + 400) % 340)}
                y1={y + 24}
                x2={650 + ((idx * 90 - frame * 1.1 + 400) % 340)}
                y2={y + 24}
                stroke="#fff2b5"
                strokeWidth={5}
                strokeLinecap="round"
              />
            </g>
          ))}

          {/* Distant Balangay Boat (Right) */}
          <g transform={`translate(${730 + boat2X}, ${945 + bob2}) scale(0.72)`}>
            <path
              d="M -110 15 Q 0 65 125 10 L 95 48 Q 0 80 -95 48 Z"
              fill="#7c4724"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <line x1={0} y1={25} x2={0} y2={-145} stroke={OUTLINE} strokeWidth={7} />
            <path
              d="M -4 -138 Q 75 -75 88 2 L -4 8 Z"
              fill="#f3dfb0"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path
              d="M -10 -120 Q -62 -65 -72 5 L -10 8 Z"
              fill="#e4c88c"
              stroke={OUTLINE}
              strokeWidth={5}
            />
          </g>

          {/* Hero Balangay Boat (Center-Left) */}
          <g transform={`translate(${370 + boat1X}, ${1080 + bob1})`}>
            {/* Outrigger shadow on sea */}
            <ellipse cx={10} cy={72} rx={195} ry={22} fill="#0a4a59" opacity={0.45} />
            {/* Outrigger bamboo float */}
            <path
              d="M -205 68 L 215 68"
              stroke="#c99a54"
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M -205 68 L 215 68"
              stroke={OUTLINE}
              strokeWidth={4}
              fill="none"
            />
            {/* Plank Hull */}
            <path
              d="M -170 0 C -195 -36, -180 -48, -155 -28 L -120 12 L 130 12 L 168 -32 C 190 -46, 200 -24, 175 8 L 132 58 C 40 78, -50 78, -138 58 Z"
              fill="#8f5127"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <path d="M -125 32 Q 0 48 128 32" fill="none" stroke="#b9723c" strokeWidth={6} />
            {/* Mast & Woven Abaca Sail */}
            <line x1={-10} y1={18} x2={-10} y2={-235} stroke="#593014" strokeWidth={11} />
            <line x1={-10} y1={18} x2={-10} y2={-235} stroke={OUTLINE} strokeWidth={4} />
            <path
              d="M -12 -220 C 95 -190, 145 -105, 130 -18 C 60 -28, 12 -26, -12 -15 Z"
              fill="#f7e4b6"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            {/* Woven sail stripes */}
            <path
              d="M -8 -165 Q 65 -140 112 -118 M -8 -110 Q 65 -90 125 -70 M -8 -58 Q 62 -46 124 -36"
              fill="none"
              stroke="#cfa968"
              strokeWidth={4}
            />
            {/* Two tiny paddling figures */}
            <circle cx={-75} cy={-16} r={14} fill="#c48252" stroke={OUTLINE} strokeWidth={4} />
            <path d="M -92 14 Q -75 -2 -58 14 Z" fill="#e6cfa3" stroke={OUTLINE} strokeWidth={4} />
            <circle cx={58} cy={-14} r={14} fill="#c48252" stroke={OUTLINE} strokeWidth={4} />
            <path d="M 40 14 Q 58 -2 76 14 Z" fill="#b8462c" stroke={OUTLINE} strokeWidth={4} />
          </g>

          {/* Sandy Foreground Shore & Framing Palm Fronds */}
          <path
            d="M 520 1470 C 680 1320, 880 1230, 1120 1220 L 1120 1560 L 420 1560 Z"
            fill="#f4d692"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          <path
            d="M 560 1465 C 710 1345, 890 1265, 1110 1258"
            fill="none"
            stroke="#fff7d6"
            strokeWidth={12}
            strokeLinecap="round"
          />

          {/* Right Framing Palm Tree */}
          <g transform="translate(990, 1280)">
            <path
              d="M 20 80 C -25 -120, -40 -360, -105 -560"
              fill="none"
              stroke="#784a27"
              strokeWidth={36}
              strokeLinecap="round"
            />
            <path
              d="M 20 80 C -25 -120, -40 -360, -105 -560"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinecap="round"
            />
            <g transform={`translate(-105, -560) rotate(${Math.sin(frame * 0.09) * 3})`}>
              {[
                "M 0 0 C -95 -65, -210 -40, -275 40 C -185 10, -90 5, 0 0 Z",
                "M 0 0 C -120 10, -215 80, -255 165 C -165 110, -85 65, 0 0 Z",
                "M 0 0 C -35 -120, 55 -195, 165 -190 C 90 -130, 35 -70, 0 0 Z",
                "M 0 0 C 85 -75, 195 -45, 250 35 C 165 5, 80 0, 0 0 Z",
              ].map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill={i % 2 === 0 ? "#2e8f48" : "#42a856"}
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
              ))}
            </g>
          </g>

          <LowerSubtitleBand id="s2_sub" color="#0d3540" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (180 - 270): Scorching Tropical Heat
// Slow Zoom-In: scale 1.0 -> 1.10 + warm radial sun-flare overlay opacity 0.25
// ============================================================================

const Scene03Heat: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 90], [1.0, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweatY = interpolate(frame % 45, [0, 45], [0, 75]);
  const sweatOpacity = interpolate(frame % 45, [0, 10, 38, 45], [0, 1, 1, 0]);
  const rayPulse = 0.88 + Math.sin(frame * 0.2) * 0.12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e68524", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "50% 45%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s3_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffae2b" />
              <stop offset="50%" stopColor="#ffd763" />
              <stop offset="100%" stopColor="#f29735" />
            </linearGradient>
            <radialGradient id="s3_sunGlow" cx="76%" cy="22%" r="55%">
              <stop offset="0%" stopColor="#fffce0" stopOpacity="1" />
              <stop offset="32%" stopColor="#ffdb57" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#ff8811" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s3_ground" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d99a4e" />
              <stop offset="100%" stopColor="#8c5420" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#s3_sky)" />
          <rect x={0} y={0} width={1080} height={1400} fill="url(#s3_sunGlow)" />

          {/* Diagonal Dramatic Sunbeams */}
          <g opacity={0.32 * rayPulse}>
            <polygon points="840,360 150,1500 320,1500" fill="#fff8c9" />
            <polygon points="840,360 440,1500 610,1500" fill="#fff8c9" />
            <polygon points="840,360 760,1500 940,1500" fill="#fff8c9" />
          </g>

          {/* Blazing Golden Sun */}
          <g transform={`translate(825, 400) scale(${rayPulse})`}>
            <circle cx={0} cy={0} r={138} fill="#fff3b0" opacity={0.45} />
            <circle cx={0} cy={0} r={96} fill="#fff7c2" stroke="#f09c1f" strokeWidth={8} />
          </g>

          {/* Sun-baked Ground */}
          <path
            d="M 0 1160 Q 540 1110 1080 1170 L 1080 1920 L 0 1920 Z"
            fill="url(#s3_ground)"
            stroke={OUTLINE}
            strokeWidth={6}
          />

          {/* Bamboo Nipa Hut (Bahay Kubo) on right */}
          <g transform="translate(650, 795)">
            {/* Stilts */}
            <rect x={45} y={240} width={24} height={175} fill="#6e4320" stroke={OUTLINE} strokeWidth={5} />
            <rect x={285} y={240} width={24} height={175} fill="#6e4320" stroke={OUTLINE} strokeWidth={5} />
            {/* Woven bamboo body */}
            <rect x={35} y={95} width={285} height={165} fill="#ba864b" stroke={OUTLINE} strokeWidth={6} />
            <rect x={145} y={135} width={86} height={82} fill="#4d2c15" stroke={OUTLINE} strokeWidth={5} />
            {/* Ladder */}
            <line x1={75} y1={260} x2={45} y2={420} stroke={OUTLINE} strokeWidth={7} />
            <line x1={120} y1={260} x2={90} y2={420} stroke={OUTLINE} strokeWidth={7} />
            {[295, 335, 375].map((ly, i) => (
              <line key={i} x1={68 - i * 8} y1={ly} x2={112 - i * 8} y2={ly} stroke={OUTLINE} strokeWidth={6} />
            ))}
            {/* Thatched Nipa Roof */}
            <path
              d="M -35 120 L 178 -60 L 395 120 Q 178 145 -35 120 Z"
              fill="#a86d28"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path
              d="M 10 95 L 178 -42 L 348 95"
              fill="none"
              stroke="#d99a44"
              strokeWidth={8}
            />
          </g>

          {/* Pre-Colonial Filipino Villager shielding eyes */}
          <g transform="translate(360, 770)">
            {/* Torso wearing woven abaca tunic */}
            <path
              d="M -135 235 C -145 145, -95 95, 0 95 C 95 95, 145 145, 138 235 L 160 660 L -155 660 Z"
              fill="#e4c895"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Woven geometric trim */}
            <path
              d="M -110 215 L 112 215 M -125 320 L 125 320"
              stroke="#9e4324"
              strokeWidth={10}
              strokeDasharray="18 14"
            />
            {/* Neck */}
            <rect x={-38} y={35} width={76} height={80} rx={24} fill="#c47e4e" stroke={OUTLINE} strokeWidth={6} />
            {/* Head */}
            <ellipse cx={0} cy={-35} rx={104} ry={116} fill="#cf8a58" stroke={OUTLINE} strokeWidth={7} />
            {/* Traditional Putong Headscarf */}
            <path
              d="M -112 -52 C -115 -145, 115 -145, 112 -52 C 55 -76, -55 -76, -112 -52 Z"
              fill="#b83b24"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <path
              d="M -98 -75 Q 0 -105 98 -75"
              fill="none"
              stroke="#f2c464"
              strokeWidth={9}
              strokeDasharray="16 12"
            />
            {/* Knot tail of putong */}
            <path
              d="M -108 -62 C -155 -48, -172 15, -142 52 C -118 28, -110 -15, -100 -45 Z"
              fill="#9e2f1b"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Squinting eyes under blazing sun */}
            <path d="M -52 -32 L -16 -24 L -50 -16" fill="none" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <path d="M 52 -32 L 16 -24 L 50 -16" fill="none" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            {/* Nose & Exhausted Mouth */}
            <path d="M 0 -16 L -8 10 L 8 12" fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
            <path d="M -32 42 Q 0 26 32 42" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />

            {/* Animated Sweat Drop */}
            <g transform={`translate(-66, ${-2 + sweatY})`} opacity={sweatOpacity}>
              <path
                d="M 0 -18 C 12 0, 14 14, 0 20 C -14 14, -12 0, 0 -18 Z"
                fill="#c2f4ff"
                stroke={OUTLINE}
                strokeWidth={4}
              />
            </g>

            {/* Raised Right Arm shielding forehead */}
            <path
              d="M 105 160 C 175 110, 215 10, 155 -62 C 118 -105, 42 -98, -28 -82 C -52 -75, -52 -42, -16 -44 C 32 -48, 86 -52, 108 -34 C 130 -12, 104 65, 68 125"
              fill="#cf8a58"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
          </g>

          {/* Shimmering Wavy Heat Lines */}
          {[145, 315, 580, 740, 930].map((hx, i) => {
            const phase = frame * 0.22 + i * 1.3;
            const yShift = (frame * 3 + i * 90) % 240;
            const d = `M ${hx} ${960 - yShift} Q ${hx + Math.sin(phase) * 18} ${890 - yShift} ${hx} ${820 - yShift} T ${hx} ${680 - yShift}`;
            return (
              <path
                key={i}
                d={d}
                fill="none"
                stroke="#fff6cc"
                strokeWidth={7}
                strokeLinecap="round"
                opacity={0.62}
              />
            );
          })}

          <LowerSubtitleBand id="s3_sub" color="#3b1d07" />
        </svg>
      </div>

      {/* Warm radial sun-flare overlay at opacity 0.25 */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 76% 22%, rgba(255, 240, 160, 1) 0%, rgba(255, 166, 38, 0.55) 42%, rgba(255, 110, 0, 0) 75%)",
          opacity: 0.25,
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (270 - 360): Spoiling Meat
// Whip-Pan Left: scale 1.08, translateX +60px -> 0px (Easing.out(Easing.cubic))
// ============================================================================

const Scene04SpoilingMeat: React.FC = () => {
  const frame = useCurrentFrame();
  const translateX = interpolate(frame, [0, 32], [60, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Meat progressively turns greenish-gray over scene
  const spoilProgress = interpolate(frame, [0, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const meatColor = interpolateColors(spoilProgress, [0, 1], ["#e8a598", "#9eb084"]);
  const fatColor = interpolateColors(spoilProgress, [0, 1], ["#f7e8dc", "#cbd1b0"]);

  const fly1X = 365 + Math.cos(frame * 0.22) * 110;
  const fly1Y = 740 + Math.sin(frame * 0.44) * 52;
  const fly2X = 710 + Math.sin(frame * 0.19) * 125;
  const fly2Y = 670 + Math.cos(frame * 0.38) * 58;
  const wingFlap = Math.sin(frame * 2.2) * 24;

  return (
    <AbsoluteFill style={{ backgroundColor: "#2e1c0f", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(1.08) translateX(${translateX}px)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s4_table" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#945b2f" />
              <stop offset="50%" stopColor="#704220" />
              <stop offset="100%" stopColor="#422410" />
            </linearGradient>
            <linearGradient id="s4_sunbeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe58f" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#ffe58f" stopOpacity="0" />
            </linearGradient>
          </defs>

          <BambooHutBackground idPrefix="s4" />

          {/* Sunlit window frame in upper-left background */}
          <rect
            x={110}
            y={280}
            width={280}
            height={250}
            fill="#ffe394"
            stroke={OUTLINE}
            strokeWidth={7}
          />
          <line x1={250} y1={280} x2={250} y2={530} stroke={OUTLINE} strokeWidth={7} />
          <line x1={110} y1={405} x2={390} y2={405} stroke={OUTLINE} strokeWidth={7} />
          <polygon points="110,530 390,280 960,1220 260,1360" fill="url(#s4_sunbeam)" />

          {/* Rustic Wooden Table */}
          <path
            d="M -40 945 L 1120 945 L 1120 1480 L -40 1480 Z"
            fill="url(#s4_table)"
            stroke={OUTLINE}
            strokeWidth={7}
          />
          {/* Wood plank lines */}
          <line x1={0} y1={1080} x2={1080} y2={1080} stroke={OUTLINE} strokeWidth={4} opacity={0.6} />
          <line x1={0} y1={1245} x2={1080} y2={1245} stroke={OUTLINE} strokeWidth={4} opacity={0.6} />

          {/* Dark puddle shadow under meat */}
          <ellipse cx={540} cy={1135} rx={370} ry={105} fill="#361c0b" opacity={0.55} />

          {/* Spoiling Raw Pork Cuts */}
          <g transform="translate(540, 1085)">
            {/* Cut 1 (Left) */}
            <g transform="translate(-190, 20) rotate(-10)">
              <path
                d="M -115 -35 C -125 -85, 95 -92, 125 -32 C 138 15, 95 62, -15 62 C -98 62, -125 22, -115 -35 Z"
                fill={meatColor}
                stroke={OUTLINE}
                strokeWidth={7}
              />
              <path
                d="M -98 -44 C -40 -72, 65 -72, 104 -35 C 65 -26, -35 -26, -98 -44 Z"
                fill={fatColor}
                stroke={OUTLINE}
                strokeWidth={4}
              />
              <circle cx={-28} cy={12} r={22} fill="#7e9460" opacity={0.65 * spoilProgress} />
              <circle cx={42} cy={4} r={16} fill="#718556" opacity={0.7 * spoilProgress} />
            </g>

            {/* Cut 2 (Center Hero Slab) */}
            <g transform="translate(20, -25) rotate(5)">
              <path
                d="M -165 -45 C -175 -115, 130 -122, 172 -42 C 190 25, 130 82, -25 82 C -138 82, -175 28, -165 -45 Z"
                fill={meatColor}
                stroke={OUTLINE}
                strokeWidth={7}
              />
              <path
                d="M -145 -58 C -60 -98, 90 -98, 148 -46 C 95 -32, -45 -30, -145 -58 Z"
                fill={fatColor}
                stroke={OUTLINE}
                strokeWidth={5}
              />
              {/* Marbling & Greenish Spoil Spots */}
              <ellipse cx={-35} cy={18} rx={36} ry={22} fill="#768c58" opacity={0.72 * spoilProgress} />
              <ellipse cx={68} cy={12} rx={28} ry={18} fill="#6c804e" opacity={0.78 * spoilProgress} />
              <circle cx={15} cy={-8} r={14} fill="#89a168" opacity={0.65 * spoilProgress} />
            </g>

            {/* Cut 3 (Right) */}
            <g transform="translate(230, 35) rotate(14)">
              <path
                d="M -95 -30 C -105 -75, 85 -80, 105 -25 C 115 20, 75 55, -15 55 C -82 55, -105 18, -95 -30 Z"
                fill={meatColor}
                stroke={OUTLINE}
                strokeWidth={7}
              />
              <circle cx={12} cy={6} r={20} fill="#738a55" opacity={0.7 * spoilProgress} />
            </g>
          </g>

          {/* Cartoonish Wavy Green Stink Lines */}
          {[310, 455, 595, 735].map((sx, i) => {
            const p = ((frame + i * 22) % 75) / 75;
            const yBase = 950 - p * 340;
            const wave = Math.sin(frame * 0.25 + i) * 20;
            const opacity = interpolate(p, [0, 0.2, 0.8, 1], [0, 0.85, 0.8, 0]);
            return (
              <path
                key={i}
                d={`M ${sx} ${yBase + 130} C ${sx - 35 + wave} ${yBase + 75}, ${sx + 35 - wave} ${yBase + 35}, ${sx} ${yBase - 25}`}
                fill="none"
                stroke="#9bc259"
                strokeWidth={11}
                strokeLinecap="round"
                opacity={opacity}
              />
            );
          })}

          {/* Two Stylized Hovering Flies */}
          {[
            { x: fly1X, y: fly1Y, flip: 1 },
            { x: fly2X, y: fly2Y, flip: -1 },
          ].map((f, i) => (
            <g key={i} transform={`translate(${f.x}, ${f.y}) scale(${f.flip}, 1)`}>
              {/* Dashed buzz trail */}
              <path
                d="M -68 18 Q -42 -12 -22 6"
                fill="none"
                stroke="#23140c"
                strokeWidth={4}
                strokeDasharray="7 8"
                opacity={0.55}
              />
              <ellipse
                cx={-6}
                cy={-14}
                rx={16}
                ry={9}
                fill="#dff4ff"
                stroke={OUTLINE}
                strokeWidth={3.5}
                transform={`rotate(${-35 + wingFlap}, -6, -14)`}
              />
              <ellipse
                cx={8}
                cy={-14}
                rx={16}
                ry={9}
                fill="#dff4ff"
                stroke={OUTLINE}
                strokeWidth={3.5}
                transform={`rotate(${35 - wingFlap}, 8, -14)`}
              />
              <ellipse cx={0} cy={0} rx={18} ry={13} fill="#2e2d33" stroke={OUTLINE} strokeWidth={4} />
              <circle cx={12} cy={-3} r={5} fill="#d93b3b" />
            </g>
          ))}

          <LowerSubtitleBand id="s4_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 05 (360 - 480): Vinegar & Salt Splash
// Impact Zoom-Out: scale 1.15 -> 1.0 synced to vinegar splash SFX
// ============================================================================

const Scene05VinegarSplash: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splashImpact = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 130, mass: 0.9 },
  });
  const scale = interpolate(splashImpact, [0, 1], [1.15, 1.0]);

  const saltOffset = (frame * 9) % 210;
  const garlicDrop = (frame * 7) % 190;
  const splashPulse = 1 + Math.sin(frame * 0.45) * 0.1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#361e0f", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "52% 58%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s5_bambooTube" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d1a858" />
              <stop offset="60%" stopColor="#a67a34" />
              <stop offset="100%" stopColor="#75501b" />
            </linearGradient>
            <linearGradient id="s5_vinegarStream" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fffde6" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#f5e798" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="s5_pot" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#c45c31" />
              <stop offset="55%" stopColor="#9c421e" />
              <stop offset="100%" stopColor="#6b2910" />
            </linearGradient>
          </defs>

          <BambooHutBackground idPrefix="s5" />

          {/* Dynamic radial anime action burst */}
          <g transform="translate(540, 960)" opacity={0.22}>
            {Array.from({ length: 16 }).map((_, i) => (
              <polygon
                key={i}
                points="0,0 -22,-680 22,-680"
                fill="#ffe999"
                transform={`rotate(${i * 22.5 + frame * 0.25})`}
              />
            ))}
          </g>

          {/* Indigenous Filipino Cook (Left-Rear) */}
          <g transform="translate(275, 555)">
            <path
              d="M -110 185 C -115 110, -70 72, 0 72 C 75 72, 120 115, 120 190 L 130 430 L -120 430 Z"
              fill="#e3c794"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-25} rx={86} ry={96} fill="#cc8654" stroke={OUTLINE} strokeWidth={7} />
            {/* Putong headband */}
            <path
              d="M -92 -42 C -90 -118, 92 -118, 92 -42 C 42 -62, -42 -62, -92 -42 Z"
              fill="#b83b24"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Confident joyful eyes & smile */}
            <circle cx={-26} cy={-24} r={9} fill={OUTLINE} />
            <circle cx={34} cy={-24} r={9} fill={OUTLINE} />
            <path d="M -22 20 Q 10 46 42 18" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Tilted Bamboo Tube pouring Clear Coconut Sap Vinegar */}
          <g transform={`translate(285, 650) rotate(${24 + Math.sin(frame * 0.2) * 2})`}>
            <rect
              x={-165}
              y={-48}
              width={330}
              height={96}
              rx={20}
              fill="url(#s5_bambooTube)"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <line x1={-40} y1={-48} x2={-40} y2={48} stroke={OUTLINE} strokeWidth={6} />
            <line x1={70} y1={-48} x2={70} y2={48} stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={165} cy={0} rx={16} ry={46} fill="#5e3e14" stroke={OUTLINE} strokeWidth={6} />
          </g>

          {/* Coconut Shell Bowl tipping Coarse White Sea Salt (Upper Right) */}
          <g transform={`translate(835, 560) rotate(${-38 + Math.cos(frame * 0.22) * 3})`}>
            <path
              d="M -110 0 A 110 95 0 0 0 110 0 Z"
              fill="#693b1a"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={0} rx={110} ry={28} fill="#d9c6a3" stroke={OUTLINE} strokeWidth={6} />
            {/* Pile of coarse sea salt */}
            <path d="M -88 -2 Q -20 -42 65 -4 Z" fill="#ffffff" stroke={OUTLINE} strokeWidth={4} />
          </g>

          {/* Wood Fire under Palayok */}
          <WoodFire frame={frame} cx={540} cy={1275} scale={0.96} />

          {/* Clay Pot (Palayok) receiving splash */}
          <g transform="translate(0, 75)">
            <path
              d="M 245 925 C 205 1085, 270 1230, 540 1245 C 810 1230, 875 1085, 835 925 Z"
              fill="url(#s5_pot)"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={540} cy={925} rx={305} ry={96} fill="#b55229" stroke={OUTLINE} strokeWidth={7} />
            <ellipse cx={540} cy={930} rx={268} ry={78} fill="#f3df76" stroke={OUTLINE} strokeWidth={5} />
          </g>

          {/* Dynamic Clear Vinegar Pour Stream */}
          <path
            d="M 432 715 C 485 755, 515 865, 518 995 L 556 995 C 555 855, 518 730, 444 686 Z"
            fill="url(#s5_vinegarStream)"
            stroke={OUTLINE}
            strokeWidth={5}
            strokeLinejoin="round"
          />

          {/* Dramatic Mid-Air Clear Vinegar Splash Crown */}
          <g transform={`translate(540, 995) scale(${splashPulse})`}>
            <path
              d="M -165 8 C -195 -62, -130 -115, -95 -42 C -70 -128, -5 -135, 12 -45 C 48 -135, 122 -118, 108 -38 C 155 -95, 205 -48, 165 8 C 80 28, -80 28, -165 8 Z"
              fill="#fffbe0"
              fillOpacity={0.9}
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            {/* Flying clear droplets */}
            {[
              { x: -195, y: -110, r: 13 },
              { x: -105, y: -165, r: 11 },
              { x: 45, y: -175, r: 14 },
              { x: 185, y: -120, r: 12 },
            ].map((d, i) => (
              <circle
                key={i}
                cx={d.x}
                cy={d.y + Math.sin(frame * 0.4 + i) * 14}
                r={d.r}
                fill="#fffee6"
                stroke={OUTLINE}
                strokeWidth={4}
              />
            ))}
          </g>

          {/* Falling Coarse White Sea Salt Crystals */}
          {Array.from({ length: 14 }).map((_, i) => {
            const prog = ((saltOffset + i * 19) % 240) / 240;
            const sx = 755 - prog * 175 + Math.sin(i * 3.1) * 28;
            const sy = 640 + prog * 340;
            return (
              <rect
                key={i}
                x={sx}
                y={sy}
                width={14}
                height={14}
                rx={3}
                fill="#ffffff"
                stroke={OUTLINE}
                strokeWidth={3}
                transform={`rotate(${i * 35 + frame * 3}, ${sx}, ${sy})`}
              />
            );
          })}

          {/* Whole Peeled Garlic Cloves plunging into pot */}
          {[
            { bx: 610, by: 735, rot: -25 },
            { bx: 450, by: 795, rot: 20 },
            { bx: 670, by: 830, rot: 45 },
          ].map((g, i) => {
            const p = ((garlicDrop + i * 65) % 210) / 210;
            const gy = g.by + p * 175;
            return (
              <g key={i} transform={`translate(${g.bx}, ${gy}) rotate(${g.rot + frame * 2})`}>
                <ellipse cx={0} cy={0} rx={26} ry={19} fill="#fff6df" stroke={OUTLINE} strokeWidth={4.5} />
                <ellipse cx={-6} cy={-4} rx={10} ry={6} fill="#ffffff" />
              </g>
            );
          })}

          <LowerSubtitleBand id="s5_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 06 (480 - 660): Acid Preservation Cutaway
// Macro Drift: scale 1.0 -> 1.12, translateY +15px -> -15px
// ============================================================================

const Scene06AcidCutaway: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 180], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [0, 180], [15, -15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bacteria shrink & vanish as acid kills them (frames 65 - 125)
  const bacteriaScale = interpolate(frame, [65, 115], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sparkleBoost = interpolate(frame, [60, 110], [0.55, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#2c170b", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale}) translateY(${translateY}px)`,
          transformOrigin: "50% 52%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <radialGradient id="s6_glow" cx="50%" cy="52%" r="52%">
              <stop offset="0%" stopColor="#fff4a8" stopOpacity="0.6" />
              <stop offset="65%" stopColor="#e88725" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#2c170b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s6_broth" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fff9cc" stopOpacity="0.88" />
              <stop offset="55%" stopColor="#f2de79" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#d4b94c" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="s6_pork" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fae9d7" />
              <stop offset="60%" stopColor="#e8ceb4" />
              <stop offset="100%" stopColor="#ccab8d" />
            </linearGradient>
          </defs>

          <BambooHutBackground idPrefix="s6" />
          <ellipse cx={540} cy={950} rx={520} ry={480} fill="url(#s6_glow)" />
          <WoodFire frame={frame} cx={540} cy={1300} scale={1.08} />

          {/* Stylized Cutaway Cross-Section Clay Pot */}
          <g>
            {/* Outer terracotta shell */}
            <path
              d="M 165 650 C 105 940, 190 1245, 540 1270 C 890 1245, 975 940, 915 650 Z"
              fill="#a84822"
              stroke={OUTLINE}
              strokeWidth={8}
            />
            {/* Thick cutaway terracotta wall cross-section */}
            <path
              d="M 215 685 C 165 935, 240 1190, 540 1212 C 840 1190, 915 935, 865 685 Z"
              fill="#5c2812"
              stroke={OUTLINE}
              strokeWidth={6}
            />

            {/* Simmering Clear Yellowish Vinegar Broth Cross-Section */}
            <path
              d={`M 218 760 Q 380 ${740 + Math.sin(frame * 0.25) * 12} 540 760 T 862 760 C 905 975, 830 1185, 540 1208 C 250 1185, 175 975, 218 760 Z`}
              fill="url(#s6_broth)"
              stroke="#fff8c4"
              strokeWidth={5}
            />

            {/* Pale Boiled Pork Belly Chunks submerged in broth */}
            {[
              { x: 375, y: 925, w: 170, h: 102, rot: -12, p: 0.4 },
              { x: 650, y: 895, w: 185, h: 108, rot: 11, p: 1.8 },
              { x: 525, y: 1080, w: 190, h: 105, rot: -4, p: 3.1 },
            ].map((c, i) => (
              <g
                key={i}
                transform={`translate(${c.x}, ${c.y + Math.sin(frame * 0.18 + c.p) * 9}) rotate(${c.rot})`}
              >
                <rect
                  x={-c.w / 2}
                  y={-c.h / 2}
                  width={c.w}
                  height={c.h}
                  rx={26}
                  fill="url(#s6_pork)"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                <rect
                  x={-c.w / 2 + 12}
                  y={-c.h / 2 + 10}
                  width={c.w - 24}
                  height={22}
                  rx={10}
                  fill="#fffaf2"
                />
              </g>
            ))}

            {/* Whole Peeled Garlic Cloves */}
            {[
              { x: 295, y: 1055, r: -18 },
              { x: 755, y: 1045, r: 22 },
              { x: 515, y: 865, r: 8 },
            ].map((g, i) => (
              <g
                key={i}
                transform={`translate(${g.x}, ${g.y + Math.cos(frame * 0.2 + i) * 7}) rotate(${g.r})`}
              >
                <ellipse cx={0} cy={0} rx={34} ry={24} fill="#fff6df" stroke={OUTLINE} strokeWidth={5} />
                <ellipse cx={-7} cy={-5} rx={12} ry={8} fill="#ffffff" />
              </g>
            ))}

            {/* Glowing Sparkling Acid Bubbles */}
            {Array.from({ length: 16 }).map((_, i) => {
              const progress = ((frame * 2.2 + i * 27) % 360) / 360;
              const bx = 275 + ((i * 97) % 530) + Math.sin(frame * 0.16 + i) * 14;
              const by = 1170 - progress * 410;
              const br = 8 + (i % 4) * 5;
              return (
                <g key={i} opacity={0.85}>
                  <circle
                    cx={bx}
                    cy={by}
                    r={br}
                    fill="#ffffff"
                    fillOpacity={0.65}
                    stroke="#fff7a8"
                    strokeWidth={3}
                  />
                  <circle cx={bx - br * 0.3} cy={by - br * 0.3} r={br * 0.3} fill="#ffffff" />
                </g>
              );
            })}

            {/* Cartoon Green Bacteria Blobs being neutralized by Vinegar Acid */}
            {bacteriaScale > 0.02 &&
              [
                { x: 350, y: 820 },
                { x: 645, y: 1015 },
                { x: 465, y: 970 },
                { x: 730, y: 840 },
              ].map((b, i) => (
                <g
                  key={i}
                  transform={`translate(${b.x}, ${b.y + Math.sin(frame * 0.3 + i) * 6}) scale(${bacteriaScale})`}
                >
                  <circle cx={0} cy={0} r={24} fill="#76bd38" stroke={OUTLINE} strokeWidth={4} />
                  <circle cx={-16} cy={-14} r={8} fill="#76bd38" stroke={OUTLINE} strokeWidth={3} />
                  <circle cx={18} cy={12} r={9} fill="#76bd38" stroke={OUTLINE} strokeWidth={3} />
                  <path d="M -9 -5 L -2 2 M -2 -5 L -9 2" stroke={OUTLINE} strokeWidth={3} />
                  <path d="M 3 -5 L 10 2 M 10 -5 L 3 2" stroke={OUTLINE} strokeWidth={3} />
                </g>
              ))}

            {/* 4-Point Sparkle Preservation Glints */}
            {[
              { x: 350, y: 815 },
              { x: 650, y: 845 },
              { x: 525, y: 960 },
              { x: 430, y: 1110 },
              { x: 690, y: 1075 },
            ].map((sp, i) => {
              const pulse = (0.7 + Math.sin(frame * 0.28 + i * 1.4) * 0.3) * sparkleBoost;
              return (
                <path
                  key={i}
                  d="M 0 -24 L 6 -6 L 24 0 L 6 6 L 0 24 L -6 6 L -24 0 L -6 -6 Z"
                  fill="#ffffff"
                  stroke="#ffe46b"
                  strokeWidth={2}
                  transform={`translate(${sp.x}, ${sp.y}) scale(${pulse})`}
                />
              );
            })}

            {/* Clay Pot Rim Top */}
            <ellipse cx={540} cy={650} rx={385} ry={58} fill="#c45c31" stroke={OUTLINE} strokeWidth={7} />
            <ellipse cx={540} cy={650} rx={325} ry={34} fill="#6b2e13" stroke={OUTLINE} strokeWidth={5} />
          </g>

          <SteamCurls frame={frame} cx={540} baseY={610} spread={175} rise={310} />
          <LowerSubtitleBand id="s6_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (660 - 780): 1500s Spanish Landing
// Horizontal Ship Pan: scale 1.08, translateX -50px -> +50px (linear)
// ============================================================================

const Scene07SpanishLanding: React.FC = () => {
  const frame = useCurrentFrame();
  const translateX = interpolate(frame, [0, 120], [-50, 50], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shipRock = Math.sin(frame * 0.12) * 2.2;
  const rowProgress = interpolate(frame, [0, 120], [-30, 55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oarAngle = Math.sin(frame * 0.32) * 20;

  return (
    <AbsoluteFill style={{ backgroundColor: "#205a73", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(1.08) translateX(${translateX}px)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s7_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d97236" />
              <stop offset="48%" stopColor="#f5b862" />
              <stop offset="100%" stopColor="#ffe599" />
            </linearGradient>
            <linearGradient id="s7_sea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#267a94" />
              <stop offset="60%" stopColor="#16576e" />
              <stop offset="100%" stopColor="#0d3545" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={920} fill="url(#s7_sky)" />

          {/* Late-Afternoon Dramatic Clouds */}
          <path
            d="M 40 420 C 30 355, 130 325, 185 365 C 240 315, 365 330, 385 395 C 445 395, 470 450, 420 475 L 55 475 Z"
            fill="#ffe2a3"
            stroke={OUTLINE}
            strokeWidth={5}
          />
          <path
            d="M 650 365 C 645 310, 740 285, 795 320 C 845 280, 965 295, 985 355 C 1035 355, 1055 405, 1015 430 L 665 430 Z"
            fill="#ffd385"
            stroke={OUTLINE}
            strokeWidth={5}
          />

          {/* Sea */}
          <rect x={0} y={880} width={1080} height={1040} fill="url(#s7_sea)" />
          <line x1={0} y1={880} x2={1080} y2={880} stroke={OUTLINE} strokeWidth={5} />

          {/* 16th-Century Spanish Wooden Galleon */}
          <g transform={`translate(350, 865) rotate(${shipRock})`}>
            {/* Main & Fore Masts */}
            <line x1={-75} y1={-30} x2={-75} y2={-385} stroke="#4d2812" strokeWidth={13} />
            <line x1={65} y1={-30} x2={65} y2={-440} stroke="#4d2812" strokeWidth={15} />
            <line x1={185} y1={-40} x2={185} y2={-320} stroke="#4d2812" strokeWidth={11} />

            {/* Billowing White Sails with Crimson Cross */}
            {[
              { x: -75, y: -275, w: 125, h: 155, cross: false },
              { x: 65, y: -310, w: 165, h: 195, cross: true },
              { x: 185, y: -225, w: 110, h: 130, cross: false },
            ].map((s, i) => (
              <g key={i} transform={`translate(${s.x}, ${s.y})`}>
                <path
                  d={`M ${-s.w / 2} ${-s.h / 2} Q ${s.w * 0.25} 0 ${-s.w / 2} ${s.h / 2} L ${s.w / 2} ${s.h / 2 - 12} Q ${s.w * 0.78} 0 ${s.w / 2} ${-s.h / 2 + 10} Z`}
                  fill="#fff6e0"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                {s.cross && (
                  <g>
                    <rect x={-10} y={-44} width={20} height={88} fill="#b51f24" />
                    <rect x={-44} y={-10} width={88} height={20} fill="#b51f24" />
                  </g>
                )}
              </g>
            ))}

            {/* Spanish Red Pennant */}
            <path d="M 65 -440 L 145 -424 L 65 -408 Z" fill="#b51f24" stroke={OUTLINE} strokeWidth={4} />

            {/* High-Stern Galleon Hull */}
            <path
              d="M -230 -40 L 165 -40 L 235 -115 L 255 30 C 175 75, -135 75, -210 35 Z"
              fill="#7a4320"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path d="M -205 5 L 238 -25" stroke="#d4a04a" strokeWidth={8} />
            {[-120, -45, 30, 105].map((px, i) => (
              <rect
                key={i}
                x={px}
                y={-18}
                width={22}
                height={18}
                fill="#2b170b"
                stroke={OUTLINE}
                strokeWidth={3}
              />
            ))}
          </g>

          {/* Tropical Philippine Beach (Right) */}
          <path
            d="M 695 1440 C 785 1235, 910 1110, 1120 1090 L 1120 1520 L 630 1520 Z"
            fill="#f2d28b"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          {/* Beach Palms */}
          <g transform="translate(990, 1140)">
            <path d="M 0 30 Q -35 -130 -60 -280" fill="none" stroke="#6e4120" strokeWidth={24} />
            <g transform="translate(-60, -280)">
              <path d="M 0 0 Q -85 -45 -155 15 Q -75 0 0 0 Z" fill="#2e8c47" stroke={OUTLINE} strokeWidth={5} />
              <path d="M 0 0 Q -25 -95 95 -115 Q 35 -50 0 0 Z" fill="#3da355" stroke={OUTLINE} strokeWidth={5} />
              <path d="M 0 0 Q 75 -35 140 28 Q 65 2 0 0 Z" fill="#2e8c47" stroke={OUTLINE} strokeWidth={5} />
            </g>
          </g>

          {/* Foreground Wooden Longboat with 3 Spanish Conquistadors Rowing Ashore */}
          <g transform={`translate(${455 + rowProgress}, ${1235 + Math.sin(frame * 0.25) * 6})`}>
            {/* 3 Conquistadors in Steel Morion Helmets & Breastplates */}
            {[-95, -5, 88].map((cx, i) => (
              <g key={i} transform={`translate(${cx}, -42)`}>
                {/* Steel breastplate */}
                <path
                  d="M -32 45 L -26 -4 Q 0 -18 26 -4 L 32 45 Z"
                  fill="#9ea8b3"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
                <path d="M -16 4 L -12 38" stroke="#dce3eb" strokeWidth={5} />
                {/* Face */}
                <circle cx={0} cy={-26} r={22} fill="#f0c4a0" stroke={OUTLINE} strokeWidth={5} />
                {/* Steel Morion Helmet (iconic curved brim & crest) */}
                <path
                  d="M -32 -32 C -26 -72, 26 -72, 32 -32 C 42 -28, 38 -20, 26 -24 C 10 -30, -10 -30, -26 -24 C -38 -20, -42 -28, -32 -32 Z"
                  fill="#8c96a1"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
                <path d="M 0 -64 L 0 -34" stroke="#dce3eb" strokeWidth={4} />
              </g>
            ))}

            {/* Wooden Longboat Hull */}
            <path
              d="M -185 -6 L 195 -6 L 155 55 C 65 78, -65 78, -155 55 Z"
              fill="#78421e"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path d="M -160 22 Q 0 38 160 22" fill="none" stroke="#9e5d30" strokeWidth={6} />

            {/* Animated Rowing Oars */}
            {[-75, 18].map((ox, i) => (
              <g key={i} transform={`translate(${ox}, 15) rotate(${oarAngle + i * 8})`}>
                <line x1={0} y1={-32} x2={-48} y2={88} stroke="#b87e42" strokeWidth={10} strokeLinecap="round" />
                <line x1={0} y1={-32} x2={-48} y2={88} stroke={OUTLINE} strokeWidth={3} />
              </g>
            ))}

            {/* Foam Wake */}
            <path
              d="M -215 58 Q -95 85 15 72 T 215 62"
              fill="none"
              stroke="#d6f5ff"
              strokeWidth={9}
              strokeLinecap="round"
              opacity={0.78}
            />
          </g>

          <LowerSubtitleBand id="s7_sub" color="#0b2430" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (780 - 930): First Taste & "Adobar"
// Reaction Punch-In: scale 1.0 -> 1.08 (hold steady on expression at frame 870 = local 90)
// ============================================================================

const Scene08FirstTaste: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hold steady on expression at local frame 90 (global frame 870)
  const scale = interpolate(frame, [0, 90], [1.0, 1.08], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Reaction delight pop around local frame 55 -> 90
  const delight = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 11, stiffness: 140 },
  });
  const browLift = interpolate(delight, [0, 1], [0, -18]);
  const eyeScale = interpolate(delight, [0, 1], [1, 1.32]);
  const sparkleOpacity = interpolate(delight, [0.2, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#402614", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "36% 42%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s8_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#80cde6" />
              <stop offset="100%" stopColor="#ffe5a3" />
            </linearGradient>
            <linearGradient id="s8_pot" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c45c31" />
              <stop offset="100%" stopColor="#7a2f12" />
            </linearGradient>
          </defs>

          {/* Coastal Village Background */}
          <rect x={0} y={0} width={1080} height={950} fill="url(#s8_sky)" />
          <rect x={0} y={760} width={1080} height={160} fill="#2593a6" />
          <path d="M 0 880 L 1080 880 L 1080 1920 L 0 1920 Z" fill="#c79558" stroke={OUTLINE} strokeWidth={6} />

          {/* Wooden village shelter beams */}
          <rect x={0} y={240} width={1080} height={42} fill="#6e4120" stroke={OUTLINE} strokeWidth={6} />
          <rect x={40} y={280} width={48} height={1150} fill="#7d4c27" stroke={OUTLINE} strokeWidth={6} />
          <rect x={990} y={280} width={48} height={1150} fill="#7d4c27" stroke={OUTLINE} strokeWidth={6} />

          {/* Welcoming Indigenous Filipino Cook (Right) */}
          <g transform="translate(775, 760)">
            <path
              d="M -110 210 C -115 125, -75 85, 0 85 C 75 85, 115 125, 118 210 L 135 560 L -130 560 Z"
              fill="#e4c895"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-25} rx={88} ry={98} fill="#cc8654" stroke={OUTLINE} strokeWidth={7} />
            <path
              d="M -94 -44 C -92 -122, 94 -122, 94 -44 C 42 -66, -42 -66, -94 -44 Z"
              fill="#b83b24"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Warm welcoming smile */}
            <path d="M -42 -26 Q -28 -38 -14 -26" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M 14 -26 Q 28 -38 42 -26" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M -28 20 Q 0 48 28 20" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Bearded 16th-Century Spanish Explorer (Left Hero) */}
          <g transform="translate(355, 745)">
            {/* Steel Breastplate & Striped Doublet Sleeves */}
            <path
              d="M -145 235 C -155 130, -95 95, 0 95 C 95 95, 155 130, 150 235 L 175 585 L -165 585 Z"
              fill="#9aa4b0"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <path d="M -55 125 L -45 480 M 55 125 L 45 480" stroke="#dce3eb" strokeWidth={10} opacity={0.75} />
            {/* White Neck Ruff */}
            <ellipse cx={0} cy={100} rx={98} ry={28} fill="#fffaf0" stroke={OUTLINE} strokeWidth={6} />

            {/* Face */}
            <ellipse cx={0} cy={-25} rx={104} ry={115} fill="#f0c4a0" stroke={OUTLINE} strokeWidth={7} />

            {/* Full Beard & Mustache */}
            <path
              d="M -98 -8 C -106 88, -50 132, 0 132 C 50 132, 106 88, 98 -8 C 72 28, 45 48, 0 48 C -45 48, -72 28, -98 -8 Z"
              fill="#4d2c19"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path
              d="M -68 28 Q 0 0 68 28 Q 38 46 0 34 Q -38 46 -68 28 Z"
              fill="#3d2112"
              stroke={OUTLINE}
              strokeWidth={4}
            />
            {/* Amazed Open Smile */}
            <path d="M -32 45 Q 0 82 32 45 Z" fill="#992a2a" stroke={OUTLINE} strokeWidth={5} />

            {/* Wide Amazed Eyes */}
            <g transform={`translate(-40, -32) scale(${eyeScale})`}>
              <ellipse cx={0} cy={0} rx={20} ry={22} fill="#ffffff" stroke={OUTLINE} strokeWidth={5} />
              <circle cx={4} cy={0} r={10} fill={OUTLINE} />
              <circle cx={8} cy={-5} r={4} fill="#ffffff" />
            </g>
            <g transform={`translate(40, -32) scale(${eyeScale})`}>
              <ellipse cx={0} cy={0} rx={20} ry={22} fill="#ffffff" stroke={OUTLINE} strokeWidth={5} />
              <circle cx={4} cy={0} r={10} fill={OUTLINE} />
              <circle cx={8} cy={-5} r={4} fill="#ffffff" />
            </g>

            {/* Raised Eyebrows */}
            <path
              d={`M -66 ${-68 + browLift} Q -40 ${-86 + browLift} -14 ${-68 + browLift}`}
              fill="none"
              stroke="#3d2112"
              strokeWidth={9}
              strokeLinecap="round"
            />
            <path
              d={`M 14 ${-68 + browLift} Q 40 ${-86 + browLift} 66 ${-68 + browLift}`}
              fill="none"
              stroke="#3d2112"
              strokeWidth={9}
              strokeLinecap="round"
            />

            {/* Steel Morion Helmet */}
            <path
              d="M -125 -85 C -115 -225, 115 -225, 125 -85 C 165 -68, 152 -42, 108 -56 C 45 -78, -45 -78, -108 -56 C -152 -42, -165 -68, -125 -85 Z"
              fill="#8d97a3"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path d="M 0 -195 L 0 -80" stroke="#e1e8f0" strokeWidth={12} strokeLinecap="round" />

            {/* Wooden Spoon lifted toward mouth with pale vinegar-garlic pork */}
            <g transform={`translate(115, 65) rotate(${-18 - delight * 8})`}>
              <rect x={-10} y={-10} width={170} height={20} rx={10} fill="#9c612e" stroke={OUTLINE} strokeWidth={5} />
              <ellipse cx={-28} cy={0} rx={42} ry={24} fill="#b5753d" stroke={OUTLINE} strokeWidth={5} />
              {/* Pale pork chunk on spoon (NO soy sauce) */}
              <rect x={-48} y={-20} width={44} height={24} rx={8} fill="#f2dec8" stroke={OUTLINE} strokeWidth={4} />
            </g>

            {/* Anime Delight Sparkles */}
            <g opacity={sparkleOpacity}>
              {[
                { x: -165, y: -110, s: 1.1 },
                { x: 155, y: -120, s: 1.3 },
                { x: 180, y: -25, s: 0.9 },
              ].map((sp, i) => (
                <path
                  key={i}
                  d="M 0 -28 L 7 -7 L 28 0 L 7 7 L 0 28 L -7 7 L -28 0 L -7 -7 Z"
                  fill="#fff7a8"
                  stroke={OUTLINE}
                  strokeWidth={3}
                  transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s * (0.9 + Math.sin(frame * 0.35 + i) * 0.15)})`}
                />
              ))}
            </g>
          </g>

          {/* Foreground Steaming Clay Pot of Pale Pork over Wood Fire */}
          <WoodFire frame={frame} cx={600} cy={1355} scale={0.78} />
          <g transform="translate(600, 1215)">
            <path
              d="M -185 -45 C -205 65, -155 155, 0 165 C 155 155, 205 65, 185 -45 Z"
              fill="url(#s8_pot)"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-45} rx={198} ry={54} fill="#b55229" stroke={OUTLINE} strokeWidth={7} />
            {/* Pale pork & clear yellowish broth */}
            <ellipse cx={0} cy={-42} rx={170} ry={40} fill="#f3df76" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-85} y={-58} width={72} height={34} rx={12} fill="#f5e3cf" stroke={OUTLINE} strokeWidth={4} />
            <rect x={15} y={-52} width={76} height={36} rx={12} fill="#ebd3ba" stroke={OUTLINE} strokeWidth={4} />
            <ellipse cx={-12} cy={-36} rx={18} ry={12} fill="#fff6df" stroke={OUTLINE} strokeWidth={3.5} />
          </g>
          <SteamCurls frame={frame} cx={600} baseY={1130} spread={85} rise={260} opacityMult={0.85} />

          <LowerSubtitleBand id="s8_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 09 (930 - 1080): Claiming the Name
// Snap Zoom: scale 1.0 -> 1.12 over first 20 frames, then slow drift to 1.15
// ============================================================================

const Scene09ClaimingName: React.FC = () => {
  const frame = useCurrentFrame();

  const scale =
    frame <= 20
      ? interpolate(frame, [0, 20], [1.0, 1.12], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : interpolate(frame, [20, 150], [1.12, 1.15], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

  const quillX = Math.sin(frame * 0.45) * 32;
  const quillY = Math.cos(frame * 0.9) * 8;
  const candleFlicker = 1 + Math.sin(frame * 0.55) * 0.12;
  const inkDashOffset = interpolate(frame, [10, 130], [420, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#24150c", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "50% 56%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s9_wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#3d2415" />
              <stop offset="100%" stopColor="#1e1008" />
            </linearGradient>
            <radialGradient id="s9_candleHalo" cx="80%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#ffdb78" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#e87a1e" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1e1008" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s9_desk" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7a4822" />
              <stop offset="100%" stopColor="#42240f" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#s9_wall)" />

          {/* Night Arched Window (Upper Left) */}
          <path
            d="M 90 360 A 95 95 0 0 1 280 360 L 280 650 L 90 650 Z"
            fill="#1b2d47"
            stroke={OUTLINE}
            strokeWidth={7}
          />
          <line x1={185} y1={265} x2={185} y2={650} stroke={OUTLINE} strokeWidth={6} />
          <line x1={90} y1={450} x2={280} y2={450} stroke={OUTLINE} strokeWidth={6} />
          <circle cx={230} cy={340} r={22} fill="#fff4bd" opacity={0.85} />

          {/* Warm Candlelight Glow */}
          <rect x={0} y={0} width={1080} height={1600} fill="url(#s9_candleHalo)" />

          {/* 16th-Century Spanish Colonial Chronicler */}
          <g transform="translate(465, 675)">
            {/* Dark Doublet */}
            <path
              d="M -170 250 C -175 135, -105 90, 0 90 C 105 90, 175 135, 175 250 L 200 480 L -190 480 Z"
              fill="#33221a"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {/* Gold Doublet Buttons */}
            {[155, 205, 255].map((by, i) => (
              <circle key={i} cx={0} cy={by} r={9} fill="#e6b84c" stroke={OUTLINE} strokeWidth={3} />
            ))}
            {/* Pleated White Ruff Collar */}
            <path
              d="M -108 98 Q -55 72 0 92 Q 55 72 108 98 Q 55 132 0 120 Q -55 132 -108 98 Z"
              fill="#fffaf0"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Head */}
            <ellipse cx={0} cy={-25} rx={102} ry={116} fill="#ecc09c" stroke={OUTLINE} strokeWidth={7} />
            {/* Dark Wavy Hair & Goatee */}
            <path
              d="M -106 -38 C -115 -148, 115 -148, 106 -38 C 70 -85, -70 -85, -106 -38 Z"
              fill="#3b2316"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path
              d="M -38 56 Q 0 112 38 56 Q 0 74 -38 56 Z"
              fill="#3b2316"
              stroke={OUTLINE}
              strokeWidth={5}
            />
            {/* Focused Enthusiastic Eyes & Smirk */}
            <circle cx={-34} cy={-16} r={10} fill={OUTLINE} />
            <circle cx={34} cy={-16} r={10} fill={OUTLINE} />
            <path d="M -56 -42 Q -34 -56 -14 -40" fill="none" stroke="#3b2316" strokeWidth={7} strokeLinecap="round" />
            <path d="M 14 -40 Q 34 -56 56 -42" fill="none" stroke="#3b2316" strokeWidth={7} strokeLinecap="round" />
            <path d="M -26 32 Q 6 52 32 28" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Rustic Wooden Desk */}
          <rect x={-20} y={1035} width={1120} height={460} fill="url(#s9_desk)" stroke={OUTLINE} strokeWidth={7} />

          {/* Flickering Beeswax Candle (Right) */}
          <g transform="translate(885, 920)">
            <ellipse cx={0} cy={135} rx={52} ry={16} fill="#c49539" stroke={OUTLINE} strokeWidth={5} />
            <rect x={-26} y={-20} width={52} height={155} rx={10} fill="#fff3d1" stroke={OUTLINE} strokeWidth={5} />
            <g transform={`translate(0, -32) scale(${candleFlicker})`}>
              <path
                d="M 0 -55 C 22 -24, 24 4, 0 16 C -24 4, -22 -24, 0 -55 Z"
                fill="#ff9b21"
                stroke={OUTLINE}
                strokeWidth={4}
              />
              <path d="M 0 -32 C 11 -14, 11 2, 0 8 C -11 2, -11 -14, 0 -32 Z" fill="#fff394" />
            </g>
          </g>

          {/* Rolled Parchment Scroll (Center-Left) */}
          <g transform="translate(360, 1215) rotate(-5)">
            <path
              d="M -235 -100 L 210 -100 C 235 -100, 235 95, 210 95 L -235 95 C -260 95, -260 -100, -235 -100 Z"
              fill="#f5e2b5"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {/* Rolled edges */}
            <ellipse cx={-235} cy={-2} rx={24} ry={98} fill="#e3c88d" stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={210} cy={-2} rx={22} ry={98} fill="#e3c88d" stroke={OUTLINE} strokeWidth={6} />
            {/* Animated ink flourishes (stylized calligraphy lines, no text) */}
            <path
              d="M -175 -42 C -130 -64, -90 -24, -45 -44 C 0 -64, 45 -22, 105 -42 M -165 8 C -115 -14, -60 24, -10 4 C 40 -14, 85 20, 145 4 M -155 52 C -95 36, -35 66, 35 48"
              fill="none"
              stroke="#381d0e"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="420"
              strokeDashoffset={inkDashOffset}
            />
            {/* Red Wax Seal */}
            <circle cx={145} cy={52} r={24} fill="#b51f24" stroke={OUTLINE} strokeWidth={4} />
          </g>

          {/* Animated White Feather Quill & Writing Hand */}
          <g transform={`translate(${455 + quillX}, ${1150 + quillY})`}>
            {/* Feather Plume */}
            <path
              d="M 0 0 C 35 -95, 115 -185, 185 -220 C 175 -135, 115 -55, 25 -10 Z"
              fill="#fffdf5"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <path d="M 0 0 Q 85 -105 178 -212" fill="none" stroke="#d4c6a8" strokeWidth={5} />
            {/* Writing Hand */}
            <ellipse cx={16} cy={12} rx={42} ry={28} fill="#ecc09c" stroke={OUTLINE} strokeWidth={6} />
          </g>

          {/* Steaming Clay Bowl of Pale Garlic-Vinegar Pork (Right Desk, NO soy sauce) */}
          <g transform="translate(825, 1225)">
            <path
              d="M -135 -18 C -135 65, -75 102, 0 102 C 75 102, 135 65, 135 -18 Z"
              fill="#a84923"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-18} rx={138} ry={38} fill="#c45c31" stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={0} cy={-16} rx={118} ry={28} fill="#f3df76" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-62} y={-28} width={54} height={24} rx={9} fill="#f5e3cf" stroke={OUTLINE} strokeWidth={4} />
            <rect x={8} y={-24} width={58} height={26} rx={9} fill="#ebd3ba" stroke={OUTLINE} strokeWidth={4} />
            <ellipse cx={-8} cy={-10} rx={14} ry={9} fill="#fff6df" stroke={OUTLINE} strokeWidth={3} />
          </g>
          <SteamCurls frame={frame} cx={825} baseY={1160} spread={55} rise={200} opacityMult={0.75} />

          <LowerSubtitleBand id="s9_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (1080 - 1230): Chinese Soy Sauce Transformation
// Slow Zoom-In: scale 1.0 -> 1.12 focused on the soy sauce pour
// ============================================================================

const Scene10SoySauce: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 150], [1.0, 1.12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Dramatic broth transition: clear yellowish vinegar -> deep glossy mahogany brown
  const soyMix = interpolate(frame, [12, 125], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const brothColor = interpolateColors(soyMix, [0, 0.45, 1], ["#f3df76", "#8c4218", "#3d1607"]);
  const porkTint = interpolateColors(soyMix, [0, 1], ["#f0d8be", "#7a3514"]);
  const swirlRot = frame * 3.8;

  return (
    <AbsoluteFill style={{ backgroundColor: "#3d2211", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "50% 60%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s10_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e89a48" />
              <stop offset="65%" stopColor="#ffd885" />
              <stop offset="100%" stopColor="#d9873d" />
            </linearGradient>
            <linearGradient id="s10_soyJar" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7a4021" />
              <stop offset="55%" stopColor="#4a220e" />
              <stop offset="100%" stopColor="#260f05" />
            </linearGradient>
          </defs>

          {/* Vibrant Golden Harbor Market Background */}
          <rect x={0} y={0} width={1080} height={920} fill="url(#s10_sky)" />
          <rect x={0} y={760} width={1080} height={180} fill="#2a7b8c" />
          {/* Distant Chinese Junk Sail Silhouette */}
          <path d="M 110 770 L 155 560 L 260 610 L 245 770 Z" fill="#c77538" stroke={OUTLINE} strokeWidth={4} opacity={0.75} />
          <rect x={0} y={900} width={1080} height={1020} fill="#7d4a26" stroke={OUTLINE} strokeWidth={6} />

          {/* Wooden Harbor Market Canopy Posts */}
          <rect x={55} y={240} width={45} height={1200} fill="#5e3318" stroke={OUTLINE} strokeWidth={6} />
          <rect x={980} y={240} width={45} height={1200} fill="#5e3318" stroke={OUTLINE} strokeWidth={6} />
          <path d="M 35 280 L 1045 280 L 1010 365 L 70 365 Z" fill="#a83324" stroke={OUTLINE} strokeWidth={6} />

          {/* Friendly Chinese Merchant in Traditional Silk Robes (Left) */}
          <g transform="translate(310, 745)">
            <path
              d="M -135 220 C -140 125, -80 88, 0 88 C 80 88, 140 125, 145 220 L 160 540 L -150 540 Z"
              fill="#d99a26"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {/* Red silk trim collar */}
            <path d="M -55 92 L 32 230 L 62 215 L -22 88 Z" fill="#a6241d" stroke={OUTLINE} strokeWidth={5} />
            <ellipse cx={0} cy={-25} rx={92} ry={102} fill="#f2c9a0" stroke={OUTLINE} strokeWidth={7} />
            {/* Traditional Cap */}
            <path d="M -94 -58 C -85 -132, 85 -132, 94 -58 Z" fill="#2d2630" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={-124} r={14} fill="#c92a22" stroke={OUTLINE} strokeWidth={4} />
            {/* Friendly Smiling Eyes & Mustache */}
            <path d="M -48 -24 Q -32 -38 -16 -24" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M 16 -24 Q 32 -38 48 -24" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M -38 22 Q 0 5 38 22" fill="none" stroke="#2d2630" strokeWidth={6} strokeLinecap="round" />
            <path d="M -24 38 Q 0 58 24 38" fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
          </g>

          {/* Welcoming Filipino Cook stirring pot (Right) */}
          <g transform="translate(790, 760)">
            <path
              d="M -115 210 C -120 125, -75 88, 0 88 C 75 88, 120 125, 125 210 L 135 530 L -130 530 Z"
              fill="#e4c895"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-25} rx={86} ry={96} fill="#cc8654" stroke={OUTLINE} strokeWidth={7} />
            <path d="M -90 -42 C -88 -118, 90 -118, 90 -42 C 40 -62, -40 -62, -90 -42 Z" fill="#b83b24" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={-26} cy={-24} r={9} fill={OUTLINE} />
            <circle cx={30} cy={-24} r={9} fill={OUTLINE} />
            <path d="M -22 22 Q 4 46 30 22" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Glazed Brown Ceramic Soy Sauce Jar tilting over pot */}
          <g transform={`translate(455, 865) rotate(${46 + Math.sin(frame * 0.14) * 3})`}>
            <path
              d="M -78 -52 C -108 15, -92 95, -52 115 L 52 115 C 92 95, 108 15, 78 -52 L 42 -96 L -42 -96 Z"
              fill="url(#s10_soyJar)"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-96} rx={44} ry={16} fill="#1f0a03" stroke={OUTLINE} strokeWidth={6} />
            {/* Glossy ceramic highlight */}
            <path d="M -52 -32 C -65 18, -58 62, -32 82" fill="none" stroke="#b8764c" strokeWidth={9} strokeLinecap="round" opacity={0.65} />
          </g>

          {/* Wood Fire & Simmering Clay Pot */}
          <WoodFire frame={frame} cx={555} cy={1355} scale={0.85} />
          <g transform="translate(555, 1185)">
            <path
              d="M -245 -38 C -270 95, -195 198, 0 212 C 195 198, 270 95, 245 -38 Z"
              fill="#a84822"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-38} rx={262} ry={78} fill="#c45c31" stroke={OUTLINE} strokeWidth={7} />
            {/* Transforming Broth (Clear Vinegar -> Glossy Mahogany Soy Sauce) */}
            <ellipse cx={0} cy={-34} rx={228} ry={62} fill={brothColor} stroke={OUTLINE} strokeWidth={5} />

            {/* Pork chunks absorbing mahogany glaze */}
            <rect x={-125} y={-55} width={96} height={44} rx={16} fill={porkTint} stroke={OUTLINE} strokeWidth={5} />
            <rect x={35} y={-48} width={102} height={46} rx={16} fill={porkTint} stroke={OUTLINE} strokeWidth={5} />

            {/* Dramatic Swirling Mahogany Ribbons */}
            <g transform={`translate(0, -34) scale(1, 0.28) rotate(${swirlRot})`}>
              <path
                d="M 0 0 C 65 -45, 135 20, 110 85 C 75 155, -85 155, -135 75 C -175 0, -110 -125, 15 -135"
                fill="none"
                stroke="#290b02"
                strokeWidth={24}
                strokeLinecap="round"
                opacity={0.78}
              />
              <path
                d="M 0 0 C -55 40, -110 -15, -90 -70 C -60 -130, 70 -125, 115 -55"
                fill="none"
                stroke="#d98c3f"
                strokeWidth={12}
                strokeLinecap="round"
                opacity={0.45}
              />
            </g>
          </g>

          {/* Glossy Dark Soy Sauce Pour Stream */}
          <path
            d="M 520 808 C 542 865, 548 1010, 546 1155 L 574 1155 C 578 1005, 570 855, 534 795 Z"
            fill="#2b0d03"
            stroke={OUTLINE}
            strokeWidth={5}
          />
          {/* Specular liquid highlight streak */}
          <path
            d="M 538 835 Q 558 980 556 1135"
            fill="none"
            stroke="#944b24"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.8}
          />

          <SteamCurls frame={frame} cx={555} baseY={1080} spread={115} rise={260} opacityMult={0.78} />
          <LowerSubtitleBand id="s10_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 11 (1230 - 1350): Iconic Modern Adobo Close-Up
// Stepped Beat Zooms: Hard cut scales at phrase beats: 1.0 (0) -> 1.06 (45) -> 1.12 (80)
// ============================================================================

const Scene11ModernAdobo: React.FC = () => {
  const frame = useCurrentFrame();

  // Hard stepped beat zooms matching global frames 1230 -> 1275 -> 1310
  const scale = frame < 45 ? 1.0 : frame < 80 ? 1.06 : 1.12;

  // Brief bright sheen pulse on each beat hit
  const beatFlash =
    frame === 45 || frame === 46 || frame === 80 || frame === 81 ? 0.18 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#2e180c", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "50% 52%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s11_wood" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6e3e1c" />
              <stop offset="55%" stopColor="#4f2a11" />
              <stop offset="100%" stopColor="#261206" />
            </linearGradient>
            <radialGradient id="s11_glaze" cx="45%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#a84919" />
              <stop offset="55%" stopColor="#632209" />
              <stop offset="100%" stopColor="#330e03" />
            </radialGradient>
            <radialGradient id="s11_sauce" cx="50%" cy="48%" r="58%">
              <stop offset="0%" stopColor="#591e08" />
              <stop offset="100%" stopColor="#240902" />
            </radialGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#s11_wood)" />
          {[320, 560, 820, 1080, 1320].map((y, i) => (
            <line key={i} x1={0} y1={y} x2={1080} y2={y} stroke={OUTLINE} strokeWidth={4} opacity={0.45} />
          ))}

          {/* Lush Green Banana Leaf Mat */}
          <g transform="translate(540, 960) rotate(-10)">
            <path
              d="M -470 -195 C -320 -365, 310 -375, 480 -185 C 510 15, 485 245, 365 320 C 125 385, -245 380, -455 260 C -505 110, -495 -65, -470 -195 Z"
              fill="#3e8c35"
              stroke={OUTLINE}
              strokeWidth={8}
            />
            {/* Banana leaf midrib & veins */}
            <path d="M -460 15 Q 0 -15 470 5" fill="none" stroke="#62b54f" strokeWidth={12} />
            {[-320, -190, -60, 70, 200, 330].map((vx, i) => (
              <g key={i} stroke="#2a6924" strokeWidth={5} opacity={0.6}>
                <line x1={vx} y1={0} x2={vx + 45} y2={-285} />
                <line x1={vx} y1={0} x2={vx + 35} y2={285} />
              </g>
            ))}
          </g>

          {/* Fluffy Steaming White Rice Mound (Upper Right) */}
          <g transform="translate(815, 650)">
            <ellipse cx={0} cy={45} rx={195} ry={130} fill="#e8e2d3" stroke={OUTLINE} strokeWidth={7} />
            <path
              d="M -180 32 C -175 -105, 175 -105, 180 32 C 115 95, -115 95, -180 32 Z"
              fill="#fffdf7"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Individual rice grain texture */}
            {[
              [-90, -25], [-40, -50], [20, -45], [85, -18], [-55, 10], [5, -10], [65, 18], [-15, 35],
            ].map(([rx, ry], i) => (
              <ellipse
                key={i}
                cx={rx}
                cy={ry}
                rx={12}
                ry={6}
                fill="#ede7d8"
                transform={`rotate(${i * 28}, ${rx}, ${ry})`}
              />
            ))}
          </g>

          {/* Hero Glazed Ceramic Bowl of Iconic Modern Adobo */}
          <g transform="translate(495, 1015)">
            {/* Bowl shadow */}
            <ellipse cx={12} cy={145} rx={385} ry={170} fill="#170a04" opacity={0.55} />
            {/* Bowl exterior */}
            <path
              d="M -385 -35 C -375 185, -215 280, 0 285 C 215 280, 375 185, 385 -35 Z"
              fill="#8f4522"
              stroke={OUTLINE}
              strokeWidth={8}
            />
            {/* Bowl rim */}
            <ellipse cx={0} cy={-35} rx={390} ry={215} fill="#b55d31" stroke={OUTLINE} strokeWidth={8} />
            {/* Rich Dark Mahogany Soy-Vinegar Sauce */}
            <ellipse cx={0} cy={-30} rx={348} ry={182} fill="url(#s11_sauce)" stroke={OUTLINE} strokeWidth={6} />

            {/* Glossy Caramelized Pork Belly Cubes */}
            {[
              { x: -165, y: 15, w: 145, h: 98, rot: -14 },
              { x: 145, y: 35, w: 152, h: 102, rot: 16 },
              { x: -30, y: 78, w: 148, h: 92, rot: -6 },
              { x: -135, y: -95, w: 138, h: 86, rot: 10 },
            ].map((p, i) => (
              <g key={i} transform={`translate(${p.x}, ${p.y}) rotate(${p.rot})`}>
                <rect
                  x={-p.w / 2}
                  y={-p.h / 2}
                  width={p.w}
                  height={p.h}
                  rx={24}
                  fill="url(#s11_glaze)"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                {/* Caramelized glossy fat layer & anime specular sheen */}
                <path
                  d={`M ${-p.w / 2 + 12} ${-p.h / 2 + 18} Q 0 ${-p.h / 2 + 4} ${p.w / 2 - 12} ${-p.h / 2 + 18}`}
                  fill="none"
                  stroke="#d98743"
                  strokeWidth={14}
                  strokeLinecap="round"
                />
                <ellipse cx={-25} cy={-16} rx={26} ry={9} fill="#fff3d1" opacity={0.72} />
              </g>
            ))}

            {/* Hero Glossy Caramelized Chicken Drumstick */}
            <g transform="translate(55, -55) rotate(-24)">
              {/* Bone end */}
              <path
                d="M 105 -12 L 165 -14 C 180 -28, 195 -10, 182 2 C 194 14, 178 30, 162 14 L 105 12 Z"
                fill="#f5e6cc"
                stroke={OUTLINE}
                strokeWidth={5}
              />
              {/* Drumstick meat */}
              <path
                d="M -135 0 C -135 -68, -25 -72, 112 -20 L 112 20 C -25 72, -135 68, -135 0 Z"
                fill="url(#s11_glaze)"
                stroke={OUTLINE}
                strokeWidth={7}
              />
              {/* Mouthwatering anime specular glints */}
              <path
                d="M -92 -28 C -45 -44, 18 -38, 62 -16"
                fill="none"
                stroke="#ffe9ba"
                strokeWidth={12}
                strokeLinecap="round"
                opacity={0.78}
              />
              <ellipse cx={-75} cy={14} rx={22} ry={8} fill="#ffb86b" opacity={0.48} />
            </g>

            {/* Dried Bay Leaves (Enter in Scene 11!) */}
            {[
              { x: -235, y: -40, rot: -38 },
              { x: 220, y: -65, rot: 28 },
            ].map((leaf, i) => (
              <g key={i} transform={`translate(${leaf.x}, ${leaf.y}) rotate(${leaf.rot})`}>
                <path
                  d="M -62 0 C -25 -34, 25 -34, 62 0 C 25 34, -25 34, -62 0 Z"
                  fill="#6e7a36"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
                <line x1={-52} y1={0} x2={52} y2={0} stroke="#94a34d" strokeWidth={4} />
              </g>
            ))}

            {/* Whole Black Peppercorns (Enter in Scene 11!) */}
            {[
              [-95, -25], [-195, 72], [25, 18], [168, -15], [75, 108], [-10, -125], [115, -112], [-255, 22],
            ].map(([px, py], i) => (
              <g key={i} transform={`translate(${px}, ${py})`}>
                <circle cx={0} cy={0} r={11} fill="#1c1412" stroke={OUTLINE} strokeWidth={3} />
                <circle cx={-3} cy={-3} r={3.5} fill="#6b5c58" />
              </g>
            ))}

            {/* Golden Crispy Garlic Bits */}
            {[
              [-45, -72], [90, 52], [-125, 42], [20, 96], [185, 12],
            ].map(([gx, gy], i) => (
              <ellipse
                key={i}
                cx={gx}
                cy={gy}
                rx={16}
                ry={10}
                fill="#f5be4f"
                stroke={OUTLINE}
                strokeWidth={3.5}
                transform={`rotate(${i * 36}, ${gx}, ${gy})`}
              />
            ))}
          </g>

          <SteamCurls frame={frame} cx={515} baseY={760} spread={170} rise={380} opacityMult={0.85} />
          <LowerSubtitleBand id="s11_sub" />
        </svg>
      </div>

      {/* Subtle Beat Hit Sheen */}
      {beatFlash > 0 && (
        <AbsoluteFill style={{ backgroundColor: "#fff4cc", opacity: beatFlash }} />
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 12 (1350 - 1500): 100% Filipino Soul Finale
// Warm Pull-Back: scale 1.10 -> 1.0 + 15-frame seamless cross-dissolve loop to Scene 01
// ============================================================================

const FamilyMember: React.FC<{
  x: number;
  y: number;
  shirt: string;
  hair: string;
  skin?: string;
  scale?: number;
  glasses?: boolean;
  bobOffset?: number;
}> = ({
  x,
  y,
  shirt,
  hair,
  skin = "#cf8c5c",
  scale = 1,
  glasses = false,
  bobOffset = 0,
}) => (
  <g transform={`translate(${x}, ${y + bobOffset}) scale(${scale})`}>
    <path
      d="M -78 140 C -80 78, -50 52, 0 52 C 50 52, 80 78, 82 140 L 88 265 L -88 265 Z"
      fill={shirt}
      stroke={OUTLINE}
      strokeWidth={6}
    />
    <ellipse cx={0} cy={-16} rx={58} ry={66} fill={skin} stroke={OUTLINE} strokeWidth={6} />
    <path
      d="M -62 -28 C -64 -96, 64 -96, 62 -28 C 35 -56, -35 -56, -62 -28 Z"
      fill={hair}
      stroke={OUTLINE}
      strokeWidth={6}
    />
    {/* Happy laughing crescent eyes */}
    <path d="M -30 -18 Q -20 -28 -10 -18" fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    <path d="M 10 -18 Q 20 -28 30 -18" fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    {glasses && (
      <g fill="none" stroke={OUTLINE} strokeWidth={3.5}>
        <circle cx={-20} cy={-18} r={14} />
        <circle cx={20} cy={-18} r={14} />
        <line x1={-6} y1={-18} x2={6} y2={-18} />
      </g>
    )}
    {/* Joyful laughing mouth */}
    <path d="M -22 14 Q 0 38 22 14 Z" fill="#b83b3b" stroke={OUTLINE} strokeWidth={4} />
  </g>
);

const Scene12FamilyFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 150], [1.1, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Seamless 15-frame cross-dissolve into Scene 01 at frames 135-150
  const loopCrossfade = interpolate(frame, [135, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#382112", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="s12_room" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5c982" />
              <stop offset="55%" stopColor="#d99a5b" />
              <stop offset="100%" stopColor="#8c542b" />
            </linearGradient>
            <radialGradient id="s12_goldenHour" cx="18%" cy="32%" r="72%">
              <stop offset="0%" stopColor="#fff4b8" stopOpacity="0.65" />
              <stop offset="55%" stopColor="#ffb74d" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#8c542b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="s12_table" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a66432" />
              <stop offset="100%" stopColor="#693917" />
            </linearGradient>
          </defs>

          {/* Cozy Filipino Home Interior */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#s12_room)" />

          {/* Traditional Capiz-Shell Window glowing with Golden Hour Light */}
          <g transform="translate(80, 290)">
            <rect x={0} y={0} width={310} height={370} fill="#fff3b5" stroke={OUTLINE} strokeWidth={7} />
            {[77, 155, 232].map((wx, i) => (
              <line key={i} x1={wx} y1={0} x2={wx} y2={370} stroke="#8f5d32" strokeWidth={5} />
            ))}
            {[92, 185, 277].map((wy, i) => (
              <line key={i} x1={0} y1={wy} x2={310} y2={wy} stroke="#8f5d32" strokeWidth={5} />
            ))}
          </g>

          {/* Framed Wall Decor (Right) */}
          <rect x={685} y={340} width={135} height={165} rx={8} fill="#7d4a26" stroke={OUTLINE} strokeWidth={6} />
          <rect x={703} y={358} width={99} height={129} fill="#f2d396" />
          <rect x={855} y={370} width={120} height={135} rx={8} fill="#7d4a26" stroke={OUTLINE} strokeWidth={6} />
          <rect x={871} y={386} width={88} height={103} fill="#e6b673" />

          {/* Warm Golden-Hour Light Beam */}
          <rect x={0} y={0} width={1080} height={1550} fill="url(#s12_goldenHour)" />

          {/* Back Row Family Members: Lolo, Mom, Dad, Lola */}
          <FamilyMember
            x={195}
            y={825}
            shirt="#e0d2a8"
            hair="#cfd4d9"
            glasses
            scale={0.96}
            bobOffset={Math.sin(frame * 0.16) * 5}
          />
          <FamilyMember
            x={420}
            y={790}
            shirt="#d96b6b"
            hair="#2b1b14"
            scale={1.0}
            bobOffset={Math.sin(frame * 0.18 + 1.2) * 5}
          />
          <FamilyMember
            x={665}
            y={785}
            shirt="#3c82a8"
            hair="#241712"
            scale={1.02}
            bobOffset={Math.sin(frame * 0.17 + 2.4) * 5}
          />
          <FamilyMember
            x={890}
            y={825}
            shirt="#9474b5"
            hair="#d4d9de"
            scale={0.96}
            bobOffset={Math.sin(frame * 0.15 + 3.6) * 5}
          />

          {/* Sunlit Wooden Dining Table */}
          <ellipse cx={540} cy={1180} rx={510} ry={225} fill="url(#s12_table)" stroke={OUTLINE} strokeWidth={8} />
          <ellipse cx={540} cy={1168} rx={475} ry={198} fill="#ba743d" opacity={0.35} />

          {/* Plates of White Rice around the table */}
          {[
            [270, 1110],
            [810, 1110],
            [355, 1280],
            [725, 1280],
          ].map(([px, py], i) => (
            <g key={i} transform={`translate(${px}, ${py})`}>
              <ellipse cx={0} cy={0} rx={78} ry={34} fill="#fffaf0" stroke={OUTLINE} strokeWidth={5} />
              <ellipse cx={0} cy={-6} rx={46} ry={22} fill="#ffffff" stroke={OUTLINE} strokeWidth={3.5} />
            </g>
          ))}

          {/* Centerpiece Big Steaming Clay Pot of Dark Brown Adobo */}
          <g transform="translate(540, 1105)">
            <ellipse cx={0} cy={78} rx={168} ry={48} fill="#42210c" opacity={0.45} />
            <path
              d="M -165 -20 C -175 68, -115 118, 0 124 C 115 118, 175 68, 165 -20 Z"
              fill="#a84822"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <ellipse cx={0} cy={-20} rx={174} ry={52} fill="#c45c31" stroke={OUTLINE} strokeWidth={7} />
            <ellipse cx={0} cy={-18} rx={150} ry={38} fill="#3d1506" stroke={OUTLINE} strokeWidth={4} />
            {/* Dark glossy adobo pieces */}
            <rect x={-90} y={-36} width={68} height={32} rx={12} fill="#782d0d" stroke={OUTLINE} strokeWidth={4} />
            <rect x={-12} y={-40} width={76} height={34} rx={12} fill="#8a3610" stroke={OUTLINE} strokeWidth={4} />
            <rect x={58} y={-30} width={58} height={28} rx={10} fill="#6b2509" stroke={OUTLINE} strokeWidth={4} />
          </g>
          <SteamCurls frame={frame} cx={540} baseY={1020} spread={80} rise={230} opacityMult={0.82} />

          {/* Two Foreground Kids leaning happily into the meal */}
          <g transform={`translate(225, ${1265 + Math.sin(frame * 0.22 + 0.8) * 4})`}>
            <path d="M -78 135 C -75 68, 75 68, 78 135 L 95 235 L -95 235 Z" fill="#f0b83c" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={22} r={62} fill="#261710" stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={26} cy={28} rx={24} ry={22} fill="#cf8c5c" />
          </g>
          <g transform={`translate(855, ${1265 + Math.sin(frame * 0.21 + 2.2) * 4})`}>
            <path d="M -78 135 C -75 68, 75 68, 78 135 L 95 235 L -95 235 Z" fill="#e65c65" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={22} r={62} fill="#261710" stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={-26} cy={28} rx={24} ry={22} fill="#cf8c5c" />
          </g>

          {/* Golden Hour Dust Motes */}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={140 + ((i * 88) % 820)}
              cy={340 + ((i * 110 - frame * 1.3 + 900) % 880)}
              r={4 + (i % 3) * 3}
              fill="#fff7c2"
              opacity={0.55}
            />
          ))}

          <LowerSubtitleBand id="s12_sub" />
        </svg>
      </div>

      {/* Seamless 15-frame loop cross-dissolve back into Scene 01 */}
      {loopCrossfade > 0 && (
        <AbsoluteFill style={{ opacity: loopCrossfade }}>
          <Scene01Palayok overrideFrame={0} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ============================================================================
// KINETIC SUBTITLE OVERLAY (Bottom: 320px, maxWidth: 860px, 64px, #FBBF24)
// ============================================================================

const KineticCaptions: React.FC = () => {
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
          gap: "12px 18px",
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
          const wordScale = isActive ? interpolate(wordPop, [0, 1], [1.0, 1.1]) : 1;

          return (
            <span
              key={`${activePhrase.start}-${idx}`}
              style={{
                fontFamily: "'Montserrat', 'Poppins', 'Arial Black', sans-serif",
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

// ============================================================================
// MASTER COMPOSITION: ALL 12 SCENES (50.0s / 1,500 FRAMES @ 30FPS)
// ============================================================================

export const TrueOriginOfAdobo: React.FC<TrueOriginOfAdoboProps> = ({
  enableAudio = false,
  showCaptions = true,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0e07" }}>
      {/* Scene 01: 0:00-0:03 (0-90) */}
      <Sequence from={0} durationInFrames={90} name="Scene 01 - Hook Palayok">
        <Scene01Palayok />
      </Sequence>

      {/* Scene 02: 0:03-0:06 (90-180) */}
      <Sequence from={90} durationInFrames={90} name="Scene 02 - Pre-Colonial Archipelago">
        <Scene02Archipelago />
      </Sequence>

      {/* Scene 03: 0:06-0:09 (180-270) */}
      <Sequence from={180} durationInFrames={90} name="Scene 03 - Scorching Tropical Heat">
        <Scene03Heat />
      </Sequence>

      {/* Scene 04: 0:09-0:12 (270-360) */}
      <Sequence from={270} durationInFrames={90} name="Scene 04 - Spoiling Meat">
        <Scene04SpoilingMeat />
      </Sequence>

      {/* Scene 05: 0:12-0:16 (360-480) */}
      <Sequence from={360} durationInFrames={120} name="Scene 05 - Vinegar & Salt Splash">
        <Scene05VinegarSplash />
      </Sequence>

      {/* Scene 06: 0:16-0:22 (480-660) */}
      <Sequence from={480} durationInFrames={180} name="Scene 06 - Acid Preservation Cutaway">
        <Scene06AcidCutaway />
      </Sequence>

      {/* Scene 07: 0:22-0:26 (660-780) */}
      <Sequence from={660} durationInFrames={120} name="Scene 07 - 1500s Spanish Landing">
        <Scene07SpanishLanding />
      </Sequence>

      {/* Scene 08: 0:26-0:31 (780-930) */}
      <Sequence from={780} durationInFrames={150} name="Scene 08 - First Taste Adobar">
        <Scene08FirstTaste />
      </Sequence>

      {/* Scene 09: 0:31-0:36 (930-1080) */}
      <Sequence from={930} durationInFrames={150} name="Scene 09 - Claiming the Name">
        <Scene09ClaimingName />
      </Sequence>

      {/* Scene 10: 0:36-0:41 (1080-1230) */}
      <Sequence from={1080} durationInFrames={150} name="Scene 10 - Chinese Soy Sauce">
        <Scene10SoySauce />
      </Sequence>

      {/* Scene 11: 0:41-0:45 (1230-1350) */}
      <Sequence from={1230} durationInFrames={120} name="Scene 11 - Iconic Modern Adobo">
        <Scene11ModernAdobo />
      </Sequence>

      {/* Scene 12: 0:45-0:50 (1350-1500) */}
      <Sequence from={1350} durationInFrames={150} name="Scene 12 - 100% Filipino Soul">
        <Scene12FamilyFinale />
      </Sequence>

      {/* Subtle Cinematic Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 58%, rgba(16,8,3,0.42) 100%)",
        }}
      />

      {/* Kinetic Subtitles */}
      {showCaptions && <KineticCaptions />}

      {/* Optional Audio & SFX Track Wiring */}
      {enableAudio && (
        <>
          <Audio src={staticFile("audio/vo.mp3")} volume={1} />
          <Sequence from={0} durationInFrames={90}>
            <Audio src={staticFile("audio/sfx/sizzle-bass.mp3")} volume={0.65} />
          </Sequence>
          <Sequence from={270} durationInFrames={90}>
            <Audio src={staticFile("audio/sfx/fly-buzz.mp3")} volume={0.45} />
          </Sequence>
          <Sequence from={360} durationInFrames={120}>
            <Audio src={staticFile("audio/sfx/vinegar-splash.mp3")} volume={0.7} />
          </Sequence>
          <Sequence from={660} durationInFrames={120}>
            <Audio src={staticFile("audio/sfx/ocean-galleon.mp3")} volume={0.55} />
          </Sequence>
          <Sequence from={930} durationInFrames={150}>
            <Audio src={staticFile("audio/sfx/quill-scratch.mp3")} volume={0.55} />
          </Sequence>
          <Sequence from={1080} durationInFrames={150}>
            <Audio src={staticFile("audio/sfx/soy-pour.mp3")} volume={0.65} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};