import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { OUTLINE, SCENES } from "./phoData";
import {
  BeefMarrowBone,
  LowerSubtitleBand,
  NonLaHat,
  SteamCurls,
  WoodEmberFire,
} from "./PhoShared";

// ============================================================================
// SCENE 05 (518–633): "Then French colonizers arrived, slaughtering cows for steaks"
// Contrast Snap: Bustling early-1900s French colonial kitchen, copper pots,
// mustachioed French chef poised on arrival, then executing 3 crisp downward
// steak slices (f72, f88, f104) where each marbled steak physically detaches
// from the roast and lands neatly on the butcher block in sync with SFX.
// ============================================================================

const STEAK_CUTS = [
  {
    // Cut #1: right on "SLAUGHTERING" (local f72 = 2.40s)
    liftStart: 60,
    cutFrame: 72,
    cutX: 592, // x-coord on butcher block where blade hits (right edge of roast)
    landX: 785,
    landY: 1152,
    landRot: 12,
  },
  {
    // Cut #2: right on "COWS" (local f88 = 2.93s)
    liftStart: 76,
    cutFrame: 88,
    cutX: 540,
    landX: 688,
    landY: 1162,
    landRot: 4,
  },
  {
    // Cut #3: right on "FOR STEAKS" (local f104 = 3.47s)
    liftStart: 92,
    cutFrame: 104,
    cutX: 488,
    landX: 588,
    landY: 1154,
    landRot: -6,
  },
] as const;

export const Scene05FrenchKitchen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Subtle arrival drift, then contrast snap zoom into the butcher block during slicing
  const gentleDrift = interpolate(frame, [0, 62], [1.0, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const steakSnap = interpolate(frame, [62, 108], [0, 0.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Subtle butcher-block impact jolt on each exact cut frame (f72, f88, f104)
  let blockJolt = 0;
  let activeSliceFlash = 0;
  let activeFlashX = 540;
  for (const cut of STEAK_CUTS) {
    const dt = frame - cut.cutFrame;
    if (dt >= 0 && dt <= 6) {
      blockJolt = Math.max(
        blockJolt,
        interpolate(dt, [0, 2, 6], [6, -2, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      );
    }
    if (dt >= -1 && dt <= 4) {
      activeSliceFlash = interpolate(dt, [-1, 0, 4], [0.4, 1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      activeFlashX = cut.cutX;
    }
  }

  // Compute exact blade tip X, Y, and knife pitch angle across arrival & 3 cuts
  // Resting/poised during "Then French colonizers arrived," (f0-f60), then 3 crisp chops
  let bladeX = 592;
  let bladeY = 935 + Math.sin(frame * 0.14) * 6;
  let bladeAngle = -24 + Math.sin(frame * 0.12) * 3;

  if (frame >= 60) {
    // Determine which of the 3 cuts we are currently preparing or executing
    const idx = frame < 76 ? 0 : frame < 92 ? 1 : 2;
    const cut = STEAK_CUTS[idx];
    const prevX = idx === 0 ? 592 : STEAK_CUTS[idx - 1].cutX;

    // Move horizontally to the exact cut plane during lift
    bladeX = interpolate(frame, [cut.liftStart, cut.cutFrame - 4], [prevX, cut.cutX], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });

    if (frame <= cut.cutFrame - 4) {
      // Raise knife clearly above roast
      bladeY = interpolate(frame, [cut.liftStart, cut.cutFrame - 4], [1085, 920], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
      });
      bladeAngle = interpolate(frame, [cut.liftStart, cut.cutFrame - 4], [6, -28], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    } else if (frame <= cut.cutFrame) {
      // Fast decisive downward slice straight onto butcher block (y = 1138)
      bladeY = interpolate(frame, [cut.cutFrame - 4, cut.cutFrame], [920, 1138], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.cubic),
      });
      bladeAngle = interpolate(frame, [cut.cutFrame - 4, cut.cutFrame], [-28, 6], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    } else {
      // Brief follow-through rest on block before next lift
      bladeY = interpolate(frame, [cut.cutFrame, cut.cutFrame + 4], [1138, 1118], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      bladeAngle = 6;
    }
  }

  // How much of the roast has been sliced off the right edge (each cut removes 52px cleanly)
  const roastRightTrim =
    (frame >= STEAK_CUTS[0].cutFrame ? 52 : 0) +
    (frame >= STEAK_CUTS[1].cutFrame ? 52 : 0) +
    (frame >= STEAK_CUTS[2].cutFrame ? 52 : 0);
  const roastLeftX = 245;
  const roastRightX = 612 - roastRightTrim;

  // Specular glint sweeping along the poised knife blade at local f10-f26 (synced to shing SFX @ 0.45s)
  const glintProgress = interpolate(frame, [10, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const showGlint = frame >= 10 && frame <= 26;

  // Compute world coordinates of the knife hand so the chef's sleeve stays
  // anatomically anchored to his right shoulder (686, 858) across all 3 cuts.
  const rad = (bladeAngle * Math.PI) / 180;
  const handLocalX = 114;
  const handLocalY = -38;
  const handWorldX = bladeX + handLocalX * Math.cos(rad) - handLocalY * Math.sin(rad);
  const handWorldY = bladeY + handLocalX * Math.sin(rad) + handLocalY * Math.cos(rad);
  const elbowX = (686 + handWorldX) / 2 + 52;
  const elbowY = (858 + handWorldY) / 2 + 10;

  return (
    <AbsoluteFill style={{ backgroundColor: "#26160c", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${blockJolt}px) scale(${gentleDrift + steakSnap})`,
          transformOrigin: "52% 62%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p5_wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#69462d" />
              <stop offset="55%" stopColor="#8c6240" />
              <stop offset="100%" stopColor="#3d2414" />
            </linearGradient>
            <radialGradient id="p5_lampGlow" cx="50%" cy="32%" r="46%">
              <stop offset="0%" stopColor="#ffe599" stopOpacity="0.62" />
              <stop offset="65%" stopColor="#e88a2e" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#26160c" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p5_copper" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5a264" />
              <stop offset="55%" stopColor="#c4622b" />
              <stop offset="100%" stopColor="#7a3412" />
            </linearGradient>
            <linearGradient id="p5_butcherBlock" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ba8248" />
              <stop offset="35%" stopColor="#945f2f" />
              <stop offset="100%" stopColor="#523015" />
            </linearGradient>
          </defs>

          {/* Warm Colonial Kitchen Tiled Wall */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p5_wall)" />
          {Array.from({ length: 10 }).map((_, r) => (
            <line
              key={`r${r}`}
              x1={0}
              y1={280 + r * 92}
              x2={1080}
              y2={280 + r * 92}
              stroke="#4d311d"
              strokeWidth={3}
              opacity={0.4}
            />
          ))}
          {Array.from({ length: 9 }).map((_, c) => (
            <line
              key={`c${c}`}
              x1={c * 135}
              y1={280}
              x2={c * 135}
              y2={1150}
              stroke="#4d311d"
              strokeWidth={3}
              opacity={0.4}
            />
          ))}

          {/* Warm Dramatic Kitchen Overhead Light */}
          <ellipse cx={540} cy={680} rx={520} ry={460} fill="url(#p5_lampGlow)" />

          {/* Hanging Iron Rack & Gleaming Copper Pots */}
          <rect x={70} y={330} width={940} height={18} rx={9} fill="#2e2b2b" stroke={OUTLINE} strokeWidth={5} />
          {[190, 345, 755, 905].map((px, i) => {
            const sway = Math.sin(frame * 0.08 + i * 1.5) * 3;
            return (
              <g key={i} transform={`translate(${px}, 348) rotate(${sway})`}>
                <line x1={0} y1={0} x2={0} y2={62} stroke={OUTLINE} strokeWidth={6} />
                <circle
                  cx={0}
                  cy={118}
                  r={58 + (i % 2) * 14}
                  fill="url(#p5_copper)"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                <circle cx={-16} cy={98} r={16} fill="#ffd5a8" opacity={0.55} />
              </g>
            );
          })}

          {/* MUSTACHIOED FRENCH COLONIAL CHEF */}
          <g transform={`translate(520, ${745 + blockJolt * 0.4})`}>
            {/* Broad Crisp White Double-Breasted Chef Coat */}
            <path
              d="M -185 110 C -175 18, -110 -15, 0 -15 C 110 -15, 175 18, 185 110 L 210 385 L -210 385 Z"
              fill="#f8f6f0"
              stroke={OUTLINE}
              strokeWidth={8}
              strokeLinejoin="round"
            />
            {/* Red French Chef Neckerchief */}
            <path d="M -62 -10 L 0 58 L 62 -10 Z" fill="#c9362b" stroke={OUTLINE} strokeWidth={6} />
            {[-28, 28].map((bx) =>
              [78, 134, 190].map((by) => (
                <circle key={`${bx}_${by}`} cx={bx} cy={by} r={8} fill={OUTLINE} />
              ))
            )}

            {/* Chef Head */}
            <ellipse cx={0} cy={-105} rx={88} ry={98} fill="#f2bfa0" stroke={OUTLINE} strokeWidth={8} />
            <path d="M -50 -132 Q -28 -144, -10 -130" fill="none" stroke="#3d2415" strokeWidth={8} strokeLinecap="round" />
            <path d="M 10 -130 Q 28 -144, 50 -132" fill="none" stroke="#3d2415" strokeWidth={8} strokeLinecap="round" />
            <circle cx={-28} cy={-108} r={9} fill={OUTLINE} />
            <circle cx={28} cy={-108} r={9} fill={OUTLINE} />
            {/* Classic Curled French Mustache */}
            <path
              d="M 0 -76 C -26 -90, -76 -84, -84 -54 C -58 -52, -24 -56, 0 -64 C 24 -56, 58 -52, 84 -54 C 76 -84, 26 -90, 0 -76 Z"
              fill="#3d2415"
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />

            {/* Tall Pleated White French Chef Toque */}
            <g transform="translate(0, -182)">
              <rect x={-86} y={-22} width={172} height={46} rx={10} fill="#f8f6f0" stroke={OUTLINE} strokeWidth={7} />
              <path
                d="M -92 -18 C -126 -88, -102 -178, -42 -168 C -22 -210, 28 -210, 46 -168 C 104 -176, 128 -88, 92 -18 Z"
                fill="#ffffff"
                stroke={OUTLINE}
                strokeWidth={7}
                strokeLinejoin="round"
              />
              <line x1={-40} y1={-22} x2={-44} y2={-130} stroke="#d4cec2" strokeWidth={5} />
              <line x1={0} y1={-22} x2={0} y2={-150} stroke="#d4cec2" strokeWidth={5} />
              <line x1={40} y1={-22} x2={44} y2={-130} stroke="#d4cec2" strokeWidth={5} />
            </g>
          </g>

          {/* Heavy Wooden Butcher Block Table */}
          <g transform="translate(540, 1185)">
            <rect x={-460} y={-85} width={920} height={155} rx={16} fill="url(#p5_butcherBlock)" stroke={OUTLINE} strokeWidth={8} />
            <rect x={-460} y={68} width={920} height={680} fill="#422410" stroke={OUTLINE} strokeWidth={8} />
            {[-260, -80, 100, 280].map((gx, i) => (
              <line key={i} x1={gx} y1={-85} x2={gx} y2={70} stroke="#5e3618" strokeWidth={4} opacity={0.65} />
            ))}
          </g>

          {/* PRIME MARBLED BEEF LOIN ROAST (Uncut End Left, Visibly Trims Shorter on Right!) */}
          <g>
            {/* Ground shadow under roast */}
            <ellipse
              cx={(roastLeftX + roastRightX) / 2}
              cy={1172}
              rx={(roastRightX - roastLeftX) / 2 + 12}
              ry={20}
              fill="#261206"
              opacity={0.45}
            />
            {/* Main Roast Body (Rounded Left End to Cut Right Face) */}
            <path
              d={`M ${roastRightX} 1054 L ${roastLeftX + 38} 1046 C ${roastLeftX - 18} 1046, ${roastLeftX - 18} 1166, ${roastLeftX + 38} 1168 L ${roastRightX} 1168 Z`}
              fill="#b83b3b"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Creamy White Top Fat Cap */}
            <path
              d={`M ${roastRightX} 1054 L ${roastLeftX + 42} 1046 C ${roastLeftX + 6} 1046, ${roastLeftX + 6} 1072, ${roastLeftX + 42} 1074 L ${roastRightX} 1078 Z`}
              fill="#fff0e3"
              stroke={OUTLINE}
              strokeWidth={5}
            />
            {/* Freshly Sliced Marbled Pink Cross-Section Face on Right Edge */}
            <ellipse
              cx={roastRightX}
              cy={1111}
              rx={28}
              ry={57}
              fill="#d95353"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            <path
              d={`M ${roastRightX + 8} 1084 Q ${roastRightX - 6} 1110, ${roastRightX + 6} 1140`}
              fill="none"
              stroke="#ffe6de"
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>

          {/* Chef's Right Arm & Hand (Viewer-Left) Steadying the Left Side of the Roast */}
          <g>
            <path
              d="M 352 858 Q 295 955, 318 1046"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={62}
              strokeLinecap="round"
            />
            <path
              d="M 352 858 Q 295 955, 318 1046"
              fill="none"
              stroke="#f8f6f0"
              strokeWidth={46}
              strokeLinecap="round"
            />
            <g transform="translate(318, 1048)">
              <ellipse cx={0} cy={0} rx={44} ry={28} fill="#f2bfa0" stroke={OUTLINE} strokeWidth={6} />
              <line x1={-20} y1={-2} x2={-20} y2={20} stroke={OUTLINE} strokeWidth={4} />
              <line x1={-2} y1={-4} x2={-2} y2={24} stroke={OUTLINE} strokeWidth={4} />
              <line x1={16} y1={-4} x2={16} y2={22} stroke={OUTLINE} strokeWidth={4} />
            </g>
          </g>

          {/* PHYSICALLY DETACHED THICK PRIME STEAKS (Appear ONLY Once Cut & Slide Right!) */}
          {STEAK_CUTS.map((cut, i) => {
            if (frame < cut.cutFrame) return null;
            const age = frame - cut.cutFrame;
            const slideP = spring({
              frame: age,
              fps,
              config: { damping: 14, stiffness: 170, mass: 0.7 },
            });
            const sx = interpolate(slideP, [0, 1], [cut.cutX + 24, cut.landX]);
            const sy = interpolate(slideP, [0, 1], [1114, cut.landY]);
            // Tips over flat onto the butcher block as it separates to the right
            const rot = interpolate(slideP, [0, 1], [84, cut.landRot]);
            const scaleY = interpolate(slideP, [0, 1], [0.75, 1]);

            return (
              <g key={i} transform={`translate(${sx}, ${sy}) rotate(${rot}) scale(1, ${scaleY})`}>
                {/* Shadow beneath steak */}
                <ellipse cx={4} cy={22} rx={64} ry={22} fill="#261206" opacity={0.42} />
                {/* Thick prime steak rim */}
                <ellipse cx={0} cy={8} rx={64} ry={34} fill="#8c2b2b" stroke={OUTLINE} strokeWidth={6} />
                {/* Marbled pink top face */}
                <ellipse cx={0} cy={-2} rx={62} ry={32} fill="#d94e4e" stroke={OUTLINE} strokeWidth={6} />
                {/* Outer creamy fat cap trim */}
                <path
                  d="M -52 -16 C -20 -36, 32 -34, 54 -12"
                  fill="none"
                  stroke="#fff0e3"
                  strokeWidth={9}
                  strokeLinecap="round"
                />
                {/* Fine white marbling */}
                <path
                  d="M -34 2 Q 0 -10, 36 4"
                  fill="none"
                  stroke="#ffded4"
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={0.85}
                />
                <circle cx={-12} cy={10} r={5} fill="#ffded4" opacity={0.7} />
              </g>
            );
          })}

          {/* ANIMATED CHEF'S RIGHT ARM (ANCHORED AT SHOULDER) & GLEAMING CHEF'S KNIFE */}
          <g>
            {/* Connected white chef sleeve curving naturally from right shoulder to knife hand */}
            <path
              d={`M 686 858 Q ${elbowX} ${elbowY}, ${handWorldX} ${handWorldY}`}
              fill="none"
              stroke={OUTLINE}
              strokeWidth={64}
              strokeLinecap="round"
            />
            <path
              d={`M 686 858 Q ${elbowX} ${elbowY}, ${handWorldX} ${handWorldY}`}
              fill="none"
              stroke="#f8f6f0"
              strokeWidth={48}
              strokeLinecap="round"
            />
          </g>

          <g transform={`translate(${bladeX}, ${bladeY}) rotate(${bladeAngle})`}>
            {/* Gleaming Wide Chef's Knife Blade (Cutting edge centered directly at x=0, y=0) */}
            <path
              d="M 65 -68 L -115 -34 C -84 22, 8 28, 65 8 Z"
              fill="#e3ebf2"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Beveled sharp steel bottom edge */}
            <path
              d="M -102 -26 C -68 14, 4 20, 58 2"
              fill="none"
              stroke="#ffffff"
              strokeWidth={6}
              strokeLinecap="round"
            />
            {/* Animated Steel Glint Sweep during poised arrival */}
            {showGlint && (
              <line
                x1={interpolate(glintProgress, [0, 1], [48, -90])}
                y1={-55}
                x2={interpolate(glintProgress, [0, 1], [20, -110])}
                y2={12}
                stroke="#ffffff"
                strokeWidth={16}
                strokeLinecap="round"
                opacity={0.9}
              />
            )}
            {/* Wooden riveted knife handle */}
            <rect x={62} y={-58} width={92} height={36} rx={12} fill="#3d2415" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={86} cy={-40} r={4.5} fill="#d9c6a3" />
            <circle cx={116} cy={-40} r={4.5} fill="#d9c6a3" />
            {/* Chef's right hand firmly gripping handle */}
            <ellipse cx={114} cy={-38} rx={36} ry={28} fill="#f2bfa0" stroke={OUTLINE} strokeWidth={6} />
          </g>

          {/* Crisp Anime Vertical Slice Flash Right Along the Exact Cut Plane */}
          {activeSliceFlash > 0.05 && (
            <g opacity={activeSliceFlash}>
              <path
                d={`M ${activeFlashX} 955 Q ${activeFlashX - 14} 1055, ${activeFlashX} 1168`}
                fill="none"
                stroke="#fffbe6"
                strokeWidth={18}
                strokeLinecap="round"
              />
              {/* Tiny meat-slice impact sparks */}
              <line
                x1={activeFlashX - 28}
                y1={1126}
                x2={activeFlashX - 66}
                y2={1102}
                stroke="#ffe066"
                strokeWidth={7}
                strokeLinecap="round"
              />
              <line
                x1={activeFlashX + 26}
                y1={1126}
                x2={activeFlashX + 64}
                y2={1102}
                stroke="#ffe066"
                strokeWidth={7}
                strokeLinecap="round"
              />
            </g>
          )}

          <LowerSubtitleBand id="p5_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 06 (633–685): "and tossing the bones."
// Impact Whip-Down: Colonial stone back alley, French chef launching beef marrow bones
// along parabolic motion arcs slamming into rattling wooden scrap crate
// ============================================================================

export const Scene06TossingBones: React.FC = () => {
  const frame = useCurrentFrame();

  const whipY = interpolate(frame, [0, 14], [-60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Crate rattle bounce when thrown bones land (local frames 10-28)
  const crateHit =
    frame >= 10 && frame <= 30
      ? Math.sin((frame - 10) * 1.4) *
        interpolate(frame, [10, 30], [12, 0], { extrapolateRight: "clamp" })
      : 0;

  // Parabolic flight paths for 3 tossed bones
  const bones = [
    { delay: 0, dur: 18, x0: 760, y0: 780, x1: 270, y1: 1090, peak: 490, rotSpeed: -14 },
    { delay: 5, dur: 19, x0: 780, y0: 810, x1: 365, y1: 1075, peak: 530, rotSpeed: -11 },
    { delay: 11, dur: 20, x0: 745, y0: 790, x1: 235, y1: 1060, peak: 465, rotSpeed: -16 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: "#241914", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${whipY + crateHit * 0.4}px) scale(1.09)`,
          transformOrigin: "50% 52%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p6_alleyWall" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6e5a49" />
              <stop offset="55%" stopColor="#4f3e32" />
              <stop offset="100%" stopColor="#261c16" />
            </linearGradient>
            <radialGradient id="p6_doorGlow" cx="85%" cy="46%" r="44%">
              <stop offset="0%" stopColor="#ffd978" stopOpacity="0.82" />
              <stop offset="55%" stopColor="#e88a2e" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#241914" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Heavy Colonial Stone Back Alley Wall */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p6_alleyWall)" />
          {/* Stone blocks */}
          {[320, 460, 600, 740, 880, 1020].map((sy, r) => (
            <g key={r} opacity={0.45}>
              <line x1={0} y1={sy} x2={1080} y2={sy} stroke={OUTLINE} strokeWidth={5} />
              {[160, 420, 680].map((sx, c) => (
                <line
                  key={c}
                  x1={sx + (r % 2) * 110}
                  y1={sy}
                  x2={sx + (r % 2) * 110}
                  y2={sy + 140}
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              ))}
            </g>
          ))}

          {/* Arched Colonial Kitchen Back Doorway spilling Golden Light */}
          <path
            d="M 730 1220 L 730 620 A 185 185 0 0 1 1100 620 L 1100 1220 Z"
            fill="#f5b856"
            stroke={OUTLINE}
            strokeWidth={8}
          />
          <ellipse cx={860} cy={880} rx={480} ry={460} fill="url(#p6_doorGlow)" />

          {/* Cobblestone Alley Floor */}
          <rect x={0} y={1180} width={1080} height={740} fill="#3d3029" stroke={OUTLINE} strokeWidth={7} />

          {/* French Chef in Doorway Heaving Bones Outward */}
          <g transform={`translate(835, 895) rotate(${interpolate(frame, [0, 18], [12, -8], { extrapolateRight: "clamp" })})`}>
            <path d="M -85 60 L 85 60 L 105 280 L -95 280 Z" fill="#f5f2eb" stroke={OUTLINE} strokeWidth={7} />
            <path d="M -38 60 L 0 102 L 38 60 Z" fill="#c9362b" stroke={OUTLINE} strokeWidth={5} />
            <circle cx={0} cy={-18} r={54} fill="#f2bfa0" stroke={OUTLINE} strokeWidth={7} />
            {/* Expressive eyes & curled French mustache (matching Scene 05) */}
            <circle cx={-20} cy={-26} r={6} fill={OUTLINE} />
            <circle cx={10} cy={-26} r={6} fill={OUTLINE} />
            <path
              d="M -6 -6 C -22 -14, -48 -10, -52 6 C -34 6, -18 4, -6 -1 C 6 4, 24 6, 40 6 C 36 -10, 10 -14, -6 -6 Z"
              fill="#3d2415"
              stroke={OUTLINE}
              strokeWidth={4}
            />
            {/* Tall Toque */}
            <path d="M -52 -65 C -68 -145, 68 -145, 52 -65 Z" fill="#ffffff" stroke={OUTLINE} strokeWidth={7} />
            {/* Throwing Arms */}
            <path d="M -55 75 L -160 -25" stroke="#f5f2eb" strokeWidth={34} strokeLinecap="round" />
            <path d="M -55 75 L -160 -25" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
          </g>

          {/* Mid-Air Motion Arc Trails */}
          <path
            d="M 745 770 Q 515 470, 275 1065"
            fill="none"
            stroke="#fff7d6"
            strokeWidth={8}
            strokeDasharray="24 18"
            strokeLinecap="round"
            opacity={0.75}
          />
          <path
            d="M 770 815 Q 560 520, 360 1065"
            fill="none"
            stroke="#ffe082"
            strokeWidth={6}
            strokeDasharray="18 16"
            strokeLinecap="round"
            opacity={0.6}
          />

          {/* Galvanized Metal Garbage Can (Receiving Tossed Bones) */}
          <g transform={`translate(305, ${1160 + crateHit * 0.6}) rotate(${crateHit * 0.35})`}>
            {/* Ground shadow */}
            <ellipse cx={10} cy={176} rx={210} ry={34} fill="#140c08" opacity={0.5} />

            {/* Tilted Metal Garbage Can Lid leaning on right side */}
            <g transform="translate(182, 118) rotate(58)">
              <ellipse cx={0} cy={0} rx={125} ry={32} fill="#8a96a3" stroke={OUTLINE} strokeWidth={7} />
              <ellipse cx={0} cy={-6} rx={104} ry={22} fill="#a4b0bd" stroke={OUTLINE} strokeWidth={4} />
              <path
                d="M -28 -26 C -26 -54, 26 -54, 28 -26"
                fill="none"
                stroke="#5b6670"
                strokeWidth={11}
                strokeLinecap="round"
              />
            </g>

            {/* Dark Open Interior Mouth of Garbage Can */}
            <ellipse cx={0} cy={-78} rx={166} ry={46} fill="#24292e" stroke={OUTLINE} strokeWidth={8} />

            {/* Existing piled bones sticking out of the garbage can */}
            <BeefMarrowBone x={-56} y={-88} rot={-22} scale={0.86} />
            <BeefMarrowBone x={56} y={-84} rot={26} scale={0.84} />

            {/* Ribbed Galvanized Steel Cylinder Body */}
            <path
              d="M -164 -76 L -142 152 C -136 184, 136 184, 142 152 L 164 -76 Z"
              fill="#7c8894"
              stroke={OUTLINE}
              strokeWidth={8}
              strokeLinejoin="round"
            />
            {/* Metallic cel-shaded highlight & shadow bands */}
            <path
              d="M -118 -64 L -102 162 L -56 168 L -66 -62 Z"
              fill="#a8b5c2"
              opacity={0.75}
            />
            <path
              d="M 54 -62 L 46 168 L 138 156 L 158 -72 Z"
              fill="#56606b"
              opacity={0.62}
            />
            {/* Vertical Corrugated Garbage Can Flutes */}
            {[-106, -54, 0, 54, 106].map((rx, i) => (
              <line
                key={i}
                x1={rx}
                y1={-56}
                x2={rx * 0.88}
                y2={156}
                stroke={OUTLINE}
                strokeWidth={5}
                opacity={0.7}
              />
            ))}
            {/* Horizontal reinforcement bands */}
            <path
              d="M -154 22 Q 0 52, 154 22"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            <path
              d="M -146 116 Q 0 144, 146 116"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={6}
            />
            {/* Metal Side Handles */}
            <path
              d="M -160 -24 C -202 -20, -200 32, -154 32"
              fill="none"
              stroke="#5b6670"
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M 160 -24 C 202 -20, 200 32, 154 32"
              fill="none"
              stroke="#5b6670"
              strokeWidth={14}
              strokeLinecap="round"
            />
            {/* Front Rolled Steel Rim Lip */}
            <path
              d="M -166 -78 A 166 46 0 0 0 166 -78"
              fill="none"
              stroke="#b4c0cc"
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M -166 -78 A 166 46 0 0 0 166 -78"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinecap="round"
            />
          </g>

          {/* Flying & Landing Beef Marrow Bones */}
          {bones.map((b, i) => {
            const p = interpolate(frame - b.delay, [0, b.dur], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const bx = interpolate(p, [0, 1], [b.x0, b.x1]);
            const linearY = interpolate(p, [0, 1], [b.y0, b.y1]);
            const arcOffset = -Math.sin(p * Math.PI) * (b.y0 - b.peak);
            const by = linearY + arcOffset;
            return (
              <BeefMarrowBone
                key={i}
                x={bx}
                y={by}
                rot={p * 360 * (b.rotSpeed / 12)}
                scale={0.95}
              />
            );
          })}

          {/* Impact Dust Puffs & Clatter Sparks when bones hit crate */}
          {frame >= 11 && frame <= 32 && (
            <g
              transform="translate(305, 1070)"
              opacity={interpolate(frame, [11, 32], [0.95, 0], { extrapolateRight: "clamp" })}
            >
              {[
                { x: -120, y: -45, r: 34 },
                { x: 110, y: -55, r: 38 },
                { x: 0, y: -88, r: 28 },
              ].map((d, i) => (
                <circle
                  key={i}
                  cx={d.x * (1 + (frame - 11) * 0.04)}
                  cy={d.y - (frame - 11) * 3}
                  r={d.r}
                  fill="#ede0cc"
                  stroke={OUTLINE}
                  strokeWidth={4}
                />
              ))}
            </g>
          )}

          <LowerSubtitleBand id="p6_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (685–764): "Clever street vendors rescued those scraps,"
// Rescue Zoom-In: Smiling Northern Vietnamese street vendor in áo nâu + nón lá
// balancing gánh phở and lowering clean beef bones with tongs into glowing simmering pot
// ============================================================================

export const Scene07StreetVendors: React.FC = () => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [0, SCENES.s07.duration], [1.0, 1.11], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Phase 1 (f0–f22): Vendor lowers clean marrow bone in wooden tongs directly above simmering pot
  // Phase 2 (f22–f36): Tongs open & release bone — bone plunges cleanly INTO golden broth (y: 1035 -> 1152)
  // Phase 3 (f36–f79): Golden splash crown bursts out of broth & bone submerges gently inside pot!
  const lowerArm = interpolate(frame, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const liftArmAfterDrop = interpolate(frame, [32, 54], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const handY = 920 + lowerArm * 75 - liftArmAfterDrop * 48;
  const tongSpread = interpolate(frame, [20, 28], [16, 44], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Bone trajectory: carried down to y=1035, then drops directly INTO broth center (y=1126 -> 1156)
  let boneY = interpolate(lowerArm, [0, 1], [965, 1035]);
  if (frame > 22) {
    boneY = interpolate(frame, [22, 35], [1035, 1156], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.in(Easing.quad),
    });
  }
  const boneSubmerged = frame >= 34;
  const boneRot = interpolate(frame, [0, 35], [-16, 12], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Golden broth splash crown & concentric ripple right when bone plunges in (f30–f62)
  const splashAge = frame - 30;
  const splashCrownScale =
    splashAge >= 0 && splashAge <= 18
      ? interpolate(splashAge, [0, 5, 18], [0.25, 1.18, 0.4], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const splashCrownOpacity =
    splashAge >= 0 && splashAge <= 18
      ? interpolate(splashAge, [0, 4, 18], [0, 0.96, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const splashRipple = splashAge >= 0 ? (splashAge % 28) / 28 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1624", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${scale})`,
          transformOrigin: "45% 58%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p7_alley" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1c223b" />
              <stop offset="52%" stopColor="#3b2f45" />
              <stop offset="100%" stopColor="#1a1210" />
            </linearGradient>
            <radialGradient id="p7_potGlow" cx="42%" cy="62%" r="44%">
              <stop offset="0%" stopColor="#ffca57" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#ff7b1c" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1b1624" stopOpacity="0" />
            </radialGradient>
            {/* Clip region above the broth waterline so the dropping bone visibly plunges INTO the golden liquid */}
            <clipPath id="p7_aboveBrothClip">
              <path d="M 140 700 L 570 700 L 570 1138 C 495 1172, 215 1172, 140 1138 Z" />
            </clipPath>
          </defs>

          {/* Warm Lantern-Lit Alley Dusk Backdrop */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p7_alley)" />
          <rect x={-10} y={420} width={310} height={860} fill="#2e2736" stroke={OUTLINE} strokeWidth={6} />
          <rect x={785} y={460} width={310} height={820} fill="#292230" stroke={OUTLINE} strokeWidth={6} />
          {[220, 480, 820].map((lx, i) => (
            <g key={i} transform={`translate(${lx}, ${520 + i * 25})`}>
              <circle cx={0} cy={0} r={65} fill="#ffae34" opacity={0.28} />
              <ellipse cx={0} cy={0} rx={18} ry={24} fill="#ff9e2c" stroke={OUTLINE} strokeWidth={4} />
            </g>
          ))}

          {/* Shadowed Alley Cobblestones */}
          <rect x={0} y={1240} width={1080} height={680} fill="#2b211c" stroke={OUTLINE} strokeWidth={6} />

          {/* Warm Hero Glow Radiating from Simmering Broth Pot */}
          <ellipse cx={430} cy={1120} rx={440} ry={380} fill="url(#p7_potGlow)" />

          {/* RESOURCEFUL VIETNAMESE STREET VENDOR */}
          <g transform="translate(560, 775)">
            {/* Dark Brown Áo Nâu Tunic */}
            <path
              d="M -128 88 C -120 12, -72 -14, 0 -14 C 72 -14, 120 12, 128 88 L 148 395 L -148 395 Z"
              fill="#5c3822"
              stroke={OUTLINE}
              strokeWidth={8}
              strokeLinejoin="round"
            />
            <rect x={-128} y={245} width={256} height={36} fill="#3d2415" stroke={OUTLINE} strokeWidth={5} />

            {/* Bamboo Shoulder Pole (Đòn Gánh) across shoulders */}
            <path
              d="M -420 26 Q 0 -18, 420 26"
              fill="none"
              stroke="#c99747"
              strokeWidth={24}
              strokeLinecap="round"
            />
            <path d="M -420 26 Q 0 -18, 420 26" fill="none" stroke={OUTLINE} strokeWidth={6} />

            {/* Ropes hanging down to right bowl basket */}
            <line x1={315} y1={14} x2={250} y2={250} stroke={OUTLINE} strokeWidth={6} />
            <line x1={315} y1={14} x2={380} y2={250} stroke={OUTLINE} strokeWidth={6} />

            {/* Right Woven Bamboo Basket with Stacked Ceramic Bowls */}
            <g transform="translate(315, 295)">
              <ellipse cx={-30} cy={-56} rx={36} ry={14} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={5} />
              <ellipse cx={-30} cy={-70} rx={36} ry={14} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={5} />
              <ellipse cx={35} cy={-54} rx={36} ry={14} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={5} />
              <path
                d="M -98 -44 L 98 -44 L 74 78 L -74 78 Z"
                fill="#b58340"
                stroke={OUTLINE}
                strokeWidth={7}
              />
            </g>

            {/* Expressive Smiling Face */}
            <ellipse cx={0} cy={-86} rx={76} ry={84} fill="#d69c6e" stroke={OUTLINE} strokeWidth={8} />
            <path d="M -42 -96 Q -26 -112, -10 -96" fill="none" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <path d="M 10 -96 Q 26 -112, 42 -96" fill="none" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <path d="M -32 -52 Q 0 -22, 34 -52" fill="none" stroke={OUTLINE} strokeWidth={7} strokeLinecap="round" />
            <NonLaHat x={0} y={-158} scale={1.32} />

            {/* Vendor's Forearm Extending Out Over Simmering Pot */}
            <path
              d={`M -92 105 Q -170 ${handY - 775 - 12}, -205 ${handY - 775}`}
              fill="none"
              stroke={OUTLINE}
              strokeWidth={46}
              strokeLinecap="round"
            />
            <path
              d={`M -92 105 Q -170 ${handY - 775 - 12}, -205 ${handY - 775}`}
              fill="none"
              stroke="#5c3822"
              strokeWidth={34}
              strokeLinecap="round"
            />
            <circle cx={-205} cy={handY - 775} r={22} fill="#d69c6e" stroke={OUTLINE} strokeWidth={6} />
          </g>

          {/* Left Simmering Metal Broth Pot over Crackling Wood Embers (Back & Broth Surface) */}
          <g transform="translate(355, 1140)">
            <rect x={-135} y={120} width={270} height={115} rx={16} fill="#4d3226" stroke={OUTLINE} strokeWidth={8} />
            <WoodEmberFire frame={frame} cx={0} cy={145} scale={0.68} />

            {/* Glowing Iron/Steel Broth Pot Body */}
            <path
              d="M -178 -18 L -162 128 C -155 162, 155 162, 162 128 L 178 -18 Z"
              fill="#7c8b99"
              stroke={OUTLINE}
              strokeWidth={8}
            />
            <path d="M -145 0 L -135 120" stroke="#c7d6e3" strokeWidth={12} strokeLinecap="round" opacity={0.55} />
            {/* Pot rim & crystal-clear golden-amber broth */}
            <ellipse cx={0} cy={-18} rx={178} ry={58} fill="#9aa9b8" stroke={OUTLINE} strokeWidth={8} />
            <ellipse cx={0} cy={-14} rx={156} ry={46} fill="#f2b838" stroke={OUTLINE} strokeWidth={5} />

            {/* Submerged glowing silhouette of bone bobbing inside golden broth once dropped */}
            {boneSubmerged && (
              <g
                transform={`translate(0, ${-12 + Math.sin(frame * 0.28) * 3})`}
                opacity={0.48}
              >
                <BeefMarrowBone x={0} y={0} rot={8} scale={0.72} />
                <ellipse cx={0} cy={-2} rx={152} ry={42} fill="#f2b838" opacity={0.58} />
              </g>
            )}

            {/* Expanding concentric golden splash ripples after bone enters pot */}
            {splashAge >= 0 && (
              <>
                <ellipse
                  cx={0}
                  cy={-14}
                  rx={24 + splashRipple * 124}
                  ry={8 + splashRipple * 36}
                  fill="none"
                  stroke="#fff7c2"
                  strokeWidth={6}
                  opacity={1 - splashRipple}
                />
                <ellipse
                  cx={0}
                  cy={-14}
                  rx={12 + ((splashRipple + 0.5) % 1) * 115}
                  ry={4 + ((splashRipple + 0.5) % 1) * 32}
                  fill="none"
                  stroke="#ffe484"
                  strokeWidth={4}
                  opacity={1 - ((splashRipple + 0.5) % 1)}
                />
              </>
            )}
          </g>

          {/* Wooden Tongs & Clean Beef Marrow Bone Plunging Directly INTO Broth (Clipped at Waterline!) */}
          <g clipPath="url(#p7_aboveBrothClip)">
            <line
              x1={355}
              y1={handY}
              x2={355 - tongSpread}
              y2={Math.min(handY + 86, 1075)}
              stroke="#a66f38"
              strokeWidth={10}
              strokeLinecap="round"
            />
            <line
              x1={355}
              y1={handY}
              x2={355 + tongSpread}
              y2={Math.min(handY + 86, 1075)}
              stroke="#a66f38"
              strokeWidth={10}
              strokeLinecap="round"
            />
            {!boneSubmerged && (
              <BeefMarrowBone x={355} y={boneY} rot={boneRot} scale={0.8} />
            )}
          </g>

          {/* Golden Broth Splash Crown & Flying Droplets Bursting Out When Bone Plunges In! */}
          {splashCrownOpacity > 0.02 && (
            <g
              transform={`translate(355, 1126) scale(${splashCrownScale})`}
              opacity={splashCrownOpacity}
            >
              <path
                d="M -88 4 C -106 -38, -68 -70, -44 -22 C -24 -84, 14 -88, 24 -26 C 50 -80, 92 -64, 72 -18 C 102 -46, 122 -14, 90 6 C 44 18, -44 18, -88 4 Z"
                fill="#ffea85"
                stroke={OUTLINE}
                strokeWidth={5}
                strokeLinejoin="round"
              />
              {[
                { x: -102, y: -72, r: 9 },
                { x: -35, y: -112, r: 11 },
                { x: 46, y: -105, r: 10 },
                { x: 108, y: -62, r: 8 },
              ].map((d, i) => (
                <circle
                  key={i}
                  cx={d.x}
                  cy={d.y - splashAge * 3}
                  r={d.r}
                  fill="#fff7c2"
                  stroke={OUTLINE}
                  strokeWidth={3.5}
                />
              ))}
            </g>
          )}

          {/* Front Lip Overlay of Pot Rim so Splash & Submerged Bone Sit Inside the Pot */}
          <path
            d="M 177 1122 A 178 58 0 0 0 533 1122"
            fill="none"
            stroke="#9aa9b8"
            strokeWidth={12}
            strokeLinecap="round"
          />
          <path
            d="M 177 1122 A 178 58 0 0 0 533 1122"
            fill="none"
            stroke={OUTLINE}
            strokeWidth={6}
            strokeLinecap="round"
          />

          {/* Rising Golden Sparkles & Steam Curls */}
          <SteamCurls frame={frame} cx={355} baseY={1075} spread={105} rise={360} opacityMult={0.95} />

          <LowerSubtitleBand id="p7_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (764–912): "evolving local buffalo soup with charred ginger, onions, and star anise."
// Spice Beat Zooms: Overhead macro of glowing orange embers charring ginger & shallots,
// while star anise, cinnamon bark, and black cardamom tumble on exact voiceover beats!
// ============================================================================

export const Scene08CharringSpices: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Exact beat-synced stepped spring pulse zooms:
  // Beat 1: "charred ginger" = local f57 (1.04)
  // Beat 2: "onions"         = local f95 (1.08)
  // Beat 3: "star anise"     = local f117 (1.12)
  const b1 =
    frame >= 57
      ? spring({ frame: frame - 57, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } })
      : 0;
  const b2 =
    frame >= 95
      ? spring({ frame: frame - 95, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } })
      : 0;
  const b3 =
    frame >= 117
      ? spring({ frame: frame - 117, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } })
      : 0;

  const scale = 1.0 + b1 * 0.04 + b2 * 0.04 + b3 * 0.04;
  const emberPulse = 0.85 + Math.sin(frame * 0.35) * 0.15;

  // Star anise, cinnamon, and cardamom cascade progress
  const spiceFall = interpolate(frame, [105, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // 8-pointed Star Anise pod helper path
  const starAnisePath = (rOuter: number, rInner: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 16; i++) {
      const r = i % 2 === 0 ? rOuter : rInner;
      const a = (i * Math.PI) / 8;
      pts.push(`${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`);
    }
    return `M ${pts.join(" L ")} Z`;
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0b04", overflow: "hidden" }}>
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
            <radialGradient id="p8_emberGlow" cx="50%" cy="32%" r="46%">
              <stop offset="0%" stopColor="#ff881c" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#c4340e" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1a0b04" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="p8_goldenBroth" cx="50%" cy="55%" r="58%">
              <stop offset="0%" stopColor="#ffe587" />
              <stop offset="52%" stopColor="#e8ab33" />
              <stop offset="100%" stopColor="#a86714" />
            </radialGradient>
          </defs>

          {/* Dark Searing Background */}
          <rect x={0} y={0} width={1080} height={1920} fill="#1c0d06" />

          {/* Sparkling Crystal-Clear Golden-Amber Broth Basin (Lower Half) */}
          <ellipse cx={540} cy={1365} rx={640} ry={410} fill="url(#p8_goldenBroth)" stroke={OUTLINE} strokeWidth={8} />
          {/* Expanding golden simmering ripples */}
          {[0, 1, 2].map((r) => {
            const p = ((frame + r * 30) % 90) / 90;
            return (
              <ellipse
                key={r}
                cx={540}
                cy={1295}
                rx={120 + p * 410}
                ry={42 + p * 145}
                fill="none"
                stroke="#fff7c2"
                strokeWidth={5}
                opacity={(1 - p) * 0.7}
              />
            );
          })}

          {/* Glowing Orange Wood Charcoal Embers Bed (Upper-Mid Grill) */}
          <ellipse cx={540} cy={615} rx={480} ry={290} fill="url(#p8_emberGlow)" opacity={emberPulse} />
          {[
            { x: 260, y: 635, w: 150, h: 58, rot: -12 },
            { x: 445, y: 670, w: 175, h: 64, rot: 8 },
            { x: 660, y: 660, w: 165, h: 60, rot: -15 },
            { x: 810, y: 620, w: 140, h: 54, rot: 14 },
            { x: 540, y: 585, w: 195, h: 62, rot: -4 },
          ].map((coal, i) => (
            <g key={i} transform={`translate(${coal.x}, ${coal.y}) rotate(${coal.rot})`}>
              <rect
                x={-coal.w / 2}
                y={-coal.h / 2}
                width={coal.w}
                height={coal.h}
                rx={18}
                fill="#291610"
                stroke="#ff6d1c"
                strokeWidth={6}
              />
              <line
                x1={-coal.w * 0.3}
                y1={0}
                x2={coal.w * 0.3}
                y2={4}
                stroke="#ffb838"
                strokeWidth={5}
                opacity={emberPulse}
              />
            </g>
          ))}

          {/* BEAT 1: CHARRED FRESH GINGER ROOT (Right over Embers -> Pulses on f57) */}
          <g
            transform={`translate(710, ${535 + b1 * 28}) scale(${1 + b1 * 0.14}) rotate(${-8 + Math.sin(frame * 0.18) * 3})`}
          >
            <path
              d="M -115 28 C -145 -22, -92 -68, -42 -42 C -26 -96, 42 -96, 56 -38 C 118 -56, 152 8, 108 56 C 72 92, -74 88, -115 28 Z"
              fill="#e3b659"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {/* Blackened char sear marks intensifying on beat 1 */}
            <ellipse cx={-48} cy={22} rx={42} ry={22} fill="#261710" opacity={0.45 + b1 * 0.45} />
            <ellipse cx={54} cy={12} rx={36} ry={20} fill="#261710" opacity={0.4 + b1 * 0.48} />
            <ellipse cx={8} cy={-34} rx={26} ry={16} fill="#362016" opacity={0.5 + b1 * 0.35} />
          </g>

          {/* BEAT 2: CHARRED HALVED SHALLOTS / ONIONS (Left over Embers -> Pulses on f95) */}
          <g
            transform={`translate(355, ${535 + b2 * 28}) scale(${1 + b2 * 0.14}) rotate(${10 - Math.sin(frame * 0.16) * 3})`}
          >
            <ellipse cx={0} cy={0} rx={105} ry={84} fill="#f2dec4" stroke={OUTLINE} strokeWidth={7} />
            {/* Purple-brown caramelized rings */}
            <ellipse cx={0} cy={0} rx={82} ry={64} fill="none" stroke="#8f4a5c" strokeWidth={8} />
            <ellipse cx={0} cy={0} rx={54} ry={40} fill="none" stroke="#a65b6c" strokeWidth={7} />
            <ellipse cx={0} cy={0} rx={26} ry={18} fill="none" stroke="#8f4a5c" strokeWidth={6} />
            {/* Blackened grill char stripes */}
            <path d="M -88 -26 L 88 -12" stroke="#24140e" strokeWidth={12} strokeLinecap="round" opacity={0.4 + b2 * 0.45} />
            <path d="M -82 28 L 82 40" stroke="#24140e" strokeWidth={12} strokeLinecap="round" opacity={0.4 + b2 * 0.45} />
          </g>

          {/* BEAT 3: TUMBLING STAR ANISE, CINNAMON BARK & BLACK CARDAMOM */}
          <g transform={`translate(0, ${interpolate(spiceFall, [0, 1], [-55, 115])})`}>
            {/* Rolled Cinnamon Bark Sticks (Quế) */}
            <g transform={`translate(365, 925) rotate(${-32 + frame * 0.35})`}>
              <rect x={-96} y={-24} width={192} height={48} rx={18} fill="#8c441e" stroke={OUTLINE} strokeWidth={7} />
              <line x1={-76} y1={-6} x2={76} y2={-6} stroke="#b86435" strokeWidth={7} strokeLinecap="round" />
            </g>
            <g transform={`translate(730, 955) rotate(${28 - frame * 0.3})`}>
              <rect x={-86} y={-22} width={172} height={44} rx={16} fill="#7d3a18" stroke={OUTLINE} strokeWidth={7} />
              <line x1={-65} y1={-5} x2={65} y2={-5} stroke="#a8582d" strokeWidth={6} strokeLinecap="round" />
            </g>

            {/* Iconic 8-Pointed Star Anise Pods (Hoa Hồi) */}
            {[
              { x: 540, y: 885, s: 1.15 + b3 * 0.18, rot: frame * 0.9 },
              { x: 255, y: 1030, s: 0.88 + b3 * 0.12, rot: -frame * 1.1 },
              { x: 820, y: 1045, s: 0.92 + b3 * 0.12, rot: frame * 0.8 },
            ].map((sa, i) => (
              <g key={i} transform={`translate(${sa.x}, ${sa.y}) rotate(${sa.rot}) scale(${sa.s})`}>
                <path
                  d={starAnisePath(74, 28)}
                  fill="#6e3315"
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <path d={starAnisePath(46, 16)} fill="#944b24" />
                <circle cx={0} cy={0} r={12} fill="#421c09" />
              </g>
            ))}

            {/* Black Cardamom Pods (Thảo Quả) */}
            {[
              { x: 465, y: 1065, rot: -22 },
              { x: 635, y: 1055, rot: 26 },
            ].map((cd, i) => (
              <g key={i} transform={`translate(${cd.x}, ${cd.y}) rotate(${cd.rot + frame * 0.5})`}>
                <ellipse cx={0} cy={0} rx={36} ry={24} fill="#3d261a" stroke={OUTLINE} strokeWidth={6} />
                <line x1={-24} y1={-6} x2={24} y2={-6} stroke="#63402d" strokeWidth={4} />
                <line x1={-24} y1={6} x2={24} y2={6} stroke="#63402d" strokeWidth={4} />
              </g>
            ))}
          </g>

          {/* Rising Floating Ember Sparks */}
          {Array.from({ length: 14 }).map((_, i) => {
            const p = ((frame * 2.2 + i * 24) % 100) / 100;
            const x = 180 + ((i * 137) % 720) + Math.sin(frame * 0.15 + i) * 26;
            const y = 760 - p * 440;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={5 + (i % 3) * 2}
                fill={i % 2 === 0 ? "#ffe066" : "#ff7b1c"}
                opacity={(1 - p) * 0.9}
              />
            );
          })}

          {/* Aromatic White Steam Curls */}
          <SteamCurls frame={frame} cx={540} baseY={1180} spread={210} rise={480} opacityMult={0.82} />

          <LowerSubtitleBand id="p8_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
