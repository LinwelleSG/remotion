import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PADTHAI_PALETTE } from "./timings";
import {
  AuthenticWok,
  LowerSubtitleBand,
  ModernThailandTempleEmblem,
  PadThaiPlate,
  PrimeMinisterPhibun,
  SiamWhiteElephantEmblem,
  SteamCurls,
  ThaiFlag,
  ThaiFlagBackdrop,
  VintageBadge,
} from "./components/PadThaiShared";

const OUTLINE = PADTHAI_PALETTE.outline;

// ============================================================================
// SCENE 01 (0–82): THE VIRAL CHEF-NOPE HOOK
// Authentic Bangkok Pad Thai on Thai Flag Tricolor Backdrop!
// Matches Scene 08's final frame 1-to-1 (scale 1.08, y=960) for 100% smooth loop!
// ============================================================================

export const Scene01ChefNopeHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Starts at EXACT Scene 08 end pose (1.08), then gives a subtle lively beat once chef hat arrives
  const plateScale = interpolate(frame, [0, 14, 24], [1.08, 1.08, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // White cartoon chef's hat drops onto the authentic Pad Thai plate (f16–f49)
  const hatDrop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.7 },
  });
  // Giant red "X / NOPE!" stamp violently slams the chef's hat off-screen at frame 50!
  const slamP = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const hatY = interpolate(hatDrop, [0, 1], [-220, 745]) - slamP * 260;
  const hatX = 540 + slamP * 760;
  const hatRot = slamP * 92;

  const stampSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.55 },
  });
  const stampScale = frame >= 50 ? interpolate(stampSpring, [0, 1], [2.4, 1.0]) : 0;

  // Crisp screen shake on stamp impact (f50–f64)
  const shakeEnv = frame >= 50 && frame <= 65 ? Math.exp(-(frame - 50) * 0.25) : 0;
  const shakeX = Math.sin(frame * 2.9) * 24 * shakeEnv;
  const shakeY = Math.cos(frame * 3.4) * 18 * shakeEnv;

  // Bold kinetic headline "NOT A CHEF?!" pops in right on the slam
  const titlePop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.55 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PADTHAI_PALETTE.royalNavy, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          {/* AUTHENTIC THAI FLAG COLORS BACKDROP (Matches Scene 08 100%!) */}
          <ThaiFlagBackdrop idPrefix="pt1_bg" />

          {/* High-Energy Radial Impact Speed Lines on Stamp Slam */}
          {frame >= 50 && (
            <g opacity={interpolate(frame, [50, 74], [0.85, 0.2], { extrapolateRight: "clamp" })}>
              {Array.from({ length: 14 }).map((_, i) => {
                const ang = (i * Math.PI * 2) / 14;
                return (
                  <line
                    key={i}
                    x1={540 + Math.cos(ang) * 320}
                    y1={840 + Math.sin(ang) * 320}
                    x2={540 + Math.cos(ang) * 620}
                    y2={840 + Math.sin(ang) * 620}
                    stroke={i % 2 === 0 ? PADTHAI_PALETTE.cream : PADTHAI_PALETTE.gold}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>
          )}

          {/* Authentic Steaming Bangkok Pad Thai Plate Center-Frame */}
          <SteamCurls frame={frame} cx={540} baseY={805} spread={145} rise={260} opacityMult={0.85} />
          <PadThaiPlate idPrefix="pt1_hero" x={540} y={960} scale={plateScale} />

          {/* White Cartoon Chef's Toque Hat Dropping -> Getting Slammed Off-Screen! */}
          {frame >= 16 && slamP < 0.99 && (
            <g transform={`translate(${hatX}, ${hatY}) rotate(${hatRot})`}>
              <path
                d="M -110 22 C -145 -32, -110 -106, -54 -96 C -36 -142, 36 -142, 54 -96 C 110 -106, 145 -32, 110 22 Z"
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth={8}
                strokeLinejoin="round"
              />
              <rect x={-96} y={14} width={192} height={64} rx={12} fill="#F8FAFC" stroke={OUTLINE} strokeWidth={8} />
              <line x1={-90} y1={52} x2={90} y2={52} stroke={PADTHAI_PALETTE.crimson} strokeWidth={8} />
              <path d="M -38 -66 L -32 8 M 0 -80 L 0 8 M 38 -66 L 32 8" stroke="#CBD5E1" strokeWidth={6} strokeLinecap="round" />
            </g>
          )}

          {/* Giant Red "X / NOPE!" Rubber Stamp Slammed Across Center */}
          {frame >= 50 && (
            <g transform={`translate(540, 740) rotate(-11) scale(${stampScale})`}>
              <rect x={-292} y={-92} width={584} height={184} rx={24} fill={PADTHAI_PALETTE.cream} stroke={PADTHAI_PALETTE.crimson} strokeWidth={14} />
              <rect x={-274} y={-74} width={548} height={148} rx={14} fill="none" stroke={PADTHAI_PALETTE.crimson} strokeWidth={5} strokeDasharray="16 8" />
              <g transform="translate(-186, 0)">
                <line x1={-36} y1={-36} x2={36} y2={36} stroke={PADTHAI_PALETTE.crimson} strokeWidth={20} strokeLinecap="round" />
                <line x1={36} y1={-36} x2={-36} y2={36} stroke={PADTHAI_PALETTE.crimson} strokeWidth={20} strokeLinecap="round" />
              </g>
              <text
                x={68}
                y={32}
                textAnchor="middle"
                fill={PADTHAI_PALETTE.crimson}
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={92}
                letterSpacing="4"
              >
                NOPE!
              </text>
            </g>
          )}

          {/* Bold Kinetic Hook Text: "NOT A CHEF?!" */}
          {frame >= 52 && (
            <g transform={`translate(540, 445) scale(${interpolate(titlePop, [0, 1], [0.4, 1])})`}>
              <rect x={-355} y={-64} width={710} height={128} rx={26} fill={PADTHAI_PALETTE.darkNavy} stroke={PADTHAI_PALETTE.gold} strokeWidth={9} />
              <text
                x={0}
                y={26}
                textAnchor="middle"
                fill={PADTHAI_PALETTE.gold}
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={72}
                letterSpacing="3"
              >
                NOT A CHEF?!
              </text>
            </g>
          )}

          <LowerSubtitleBand id="pt1_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 02 (82–208): 1930s GOVERNMENT PROPAGANDA POSTER
// NO rotating stripes! Crisp vintage poster outline, MUCH LARGER heroic PM Phibun,
// and unmistakable state propaganda elements (Official Decree, Stamp, Laurel, Megaphone)!
// ============================================================================

export const Scene02PropagandaTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const posterPop = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 190, mass: 0.7 },
  });
  const pmRise = spring({
    frame: Math.max(0, frame - 5),
    fps,
    config: { damping: 12, stiffness: 165, mass: 0.8 },
  });
  const stampPop = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: { damping: 10, stiffness: 240, mass: 0.55 },
  });
  const bannerSnap = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.55 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: PADTHAI_PALETTE.cream, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="pt2_posterBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="65%" stopColor="#172554" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <radialGradient id="pt2_heroHalo" cx="50%" cy="46%" r="44%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#B91C1C" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Vintage Parchment Poster Paper Margin */}
        <rect x={0} y={0} width={1080} height={1920} fill={PADTHAI_PALETTE.cream} />

        {/* Framed 1930s State Propaganda Poster (Clean Outline — NO Rotating Stripes!) */}
        <g transform={`translate(540, 815) scale(${interpolate(posterPop, [0, 1], [0.92, 1])})`}>
          <clipPath id="pt2_posterClip">
            <rect x={-468} y={-585} width={936} height={1150} rx={24} />
          </clipPath>

          <g clipPath="url(#pt2_posterClip)">
            {/* Clean Solid Vintage Royal Navy Poster Field */}
            <rect x={-468} y={-585} width={936} height={1150} fill="url(#pt2_posterBg)" />
            <ellipse cx={0} cy={-30} rx={420} ry={400} fill="url(#pt2_heroHalo)" />

            {/* Top Official State Propaganda Header Strip */}
            <rect x={-468} y={-585} width={936} height={116} fill={PADTHAI_PALETTE.crimson} />
            <line x1={-468} y1={-469} x2={468} y2={-469} stroke={PADTHAI_PALETTE.gold} strokeWidth={7} />
            <text
              x={0}
              y={-516}
              textAnchor="middle"
              fill={PADTHAI_PALETTE.cream}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={32}
              letterSpacing="3"
            >
              ★ OFFICIAL STATE DECREE • 1939 ★
            </text>

            {/* Golden Propaganda Laurel Wreath Halo Framing the Large Prime Minister */}
            <g transform="translate(0, -105)" opacity={0.85}>
              <circle cx={0} cy={0} r={285} fill="none" stroke={PADTHAI_PALETTE.gold} strokeWidth={5} strokeDasharray="16 14" />
              {[-1, 1].map((side) => (
                <g key={side} transform={`scale(${side}, 1)`}>
                  {[0, 1, 2, 3, 4, 5].map((leaf) => {
                    const ang = -0.3 + leaf * 0.25;
                    const lx = Math.cos(ang) * 305;
                    const ly = Math.sin(ang) * 305 - 35;
                    return (
                      <ellipse
                        key={leaf}
                        cx={lx}
                        cy={ly}
                        rx={24}
                        ry={11}
                        fill={PADTHAI_PALETTE.gold}
                        stroke={OUTLINE}
                        strokeWidth={3}
                        transform={`rotate(${(ang * 180) / Math.PI + 35}, ${lx}, ${ly})`}
                      />
                    );
                  })}
                </g>
              ))}
            </g>

            {/* LARGE COMMANDING PRIME MINISTER PLAEK PHIBUNSONGKHRAM (Hero Scale 1.65!) */}
            <g transform={`translate(0, ${interpolate(pmRise, [0, 1], [360, 20])})`}>
              <PrimeMinisterPhibun x={0} y={0} scale={1.65} silhouette={false} holdingBowl={true} />
              {/* Authentic Pad Thai Plate Held Proudly Right in Front of His Chest! */}
              <g transform="translate(0, 325)">
                <SteamCurls frame={frame} cx={0} baseY={-75} spread={92} rise={155} opacityMult={0.85} />
                <PadThaiPlate idPrefix="pt2_plate" x={0} y={0} scale={0.78} />
              </g>
            </g>

            {/* Vintage Propaganda Elements: Left Bullhorn Icon + Right Waving Thai Flag */}
            <g transform="translate(-335, -345) rotate(-14)">
              <circle cx={0} cy={0} r={66} fill={PADTHAI_PALETTE.cream} stroke={OUTLINE} strokeWidth={6} />
              <polygon points="-32,-12 34,-34 34,34 -32,12" fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={5} strokeLinejoin="round" />
              <rect x={-22} y={8} width={14} height={30} rx={5} fill="#1F2937" stroke={OUTLINE} strokeWidth={4} />
            </g>
            <ThaiFlag frame={frame} idPrefix="pt2_flag" x={330} y={-345} scale={0.76} />

            {/* Slammed Red Propaganda Approval Seal Stamp: "NATIONAL DISH" */}
            {frame >= 28 && (
              <g transform={`translate(305, 85) rotate(14) scale(${interpolate(stampPop, [0, 1], [2.1, 1])})`}>
                <circle cx={0} cy={0} r={96} fill={PADTHAI_PALETTE.cream} stroke={PADTHAI_PALETTE.crimson} strokeWidth={10} opacity={0.94} />
                <circle cx={0} cy={0} r={80} fill="none" stroke={PADTHAI_PALETTE.crimson} strokeWidth={4} strokeDasharray="10 6" />
                <text x={0} y={-10} textAnchor="middle" fill={PADTHAI_PALETTE.crimson} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={26}>
                  STATE
                </text>
                <text x={0} y={22} textAnchor="middle" fill={PADTHAI_PALETTE.crimson} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={28}>
                  APPROVED
                </text>
                <text x={0} y={50} textAnchor="middle" fill={PADTHAI_PALETTE.royalNavy} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={18}>
                  ★ 1939 ★
                </text>
              </g>
            )}
          </g>

          {/* Bold 1930s Double Vintage Poster Outline (Left Intact Cleanly!) */}
          <rect x={-468} y={-585} width={936} height={1150} rx={24} fill="none" stroke={OUTLINE} strokeWidth={12} />
          <rect x={-446} y={-563} width={892} height={1106} rx={16} fill="none" stroke={PADTHAI_PALETTE.gold} strokeWidth={6} />

          {/* Corner Propaganda Stars */}
          {[
            [-412, -528],
            [412, -528],
            [-412, 528],
            [412, 528],
          ].map(([sx, sy], i) => (
            <circle key={i} cx={sx} cy={sy} r={14} fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={4} />
          ))}
        </g>

        {/* Kinetic Poster Ribbon: "GOVERNMENT PROPAGANDA" */}
        {frame >= 42 && (
          <g transform={`translate(540, 1295) scale(${interpolate(bannerSnap, [0, 1], [0.45, 1])})`}>
            <polygon points="-475,-68 475,-68 445,0 475,68 -475,68 -445,0" fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={9} strokeLinejoin="round" />
            <text
              x={0}
              y={22}
              textAnchor="middle"
              fill={PADTHAI_PALETTE.cream}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={52}
              letterSpacing="2.5"
            >
              GOVERNMENT PROPAGANDA
            </text>
          </g>
        )}

        <LowerSubtitleBand id="pt2_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (208–582): 1939 SIAM -> THAILAND + HISTORIC SYMBOL TRANSITION + RICE CRISIS
// At bottom of flag & map: Historic Siam White Elephant -> Modern Thailand Golden Chedi!
// ============================================================================

export const Scene03SiamToThailand1939: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const years = ["1932", "1935", "1937", "1938", "1939"];
  const yearIdx = Math.min(
    years.length - 1,
    Math.floor(interpolate(frame, [4, 34], [0, years.length - 0.01], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))
  );

  // SIAM -> THAILAND flip + Symbol Transition right on "changed its name to Thailand" (f62–f92)
  const flipP = interpolate(frame, [62, 88], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isThailand = flipP >= 0.5;
  const flipScaleX = Math.max(0.06, Math.abs(Math.cos(flipP * Math.PI)));

  // Golden transition burst right at the midpoint of the symbol morph (f70–f98)
  const symbolBurst = interpolate(frame, [68, 78, 96], [0, 0.88, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // PM Plaek Phibunsongkhram enters when named (f144 = global 352)
  const pmPop = spring({
    frame: Math.max(0, frame - 144),
    fps,
    config: { damping: 12, stiffness: 175, mass: 0.75 },
  });

  // Looming Rice Crisis (f266–f374)
  const crisisPop = spring({
    frame: Math.max(0, frame - 266),
    fps,
    config: { damping: 13, stiffness: 185, mass: 0.7 },
  });
  const riceLevel = interpolate(frame, [282, 344], [1, 0.08], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const alarmFlash = frame >= 286 && Math.floor(frame / 6) % 2 === 0;

  // Symbol medallion moves gracefully up/compact once Beat 2 (PM + Rice Crisis) enters
  const symbolDock = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.8 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1E293B", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="pt3_bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={PADTHAI_PALETTE.royalNavy} />
            <stop offset="55%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#pt3_bg)" />

        {[420, 620, 820, 1020, 1220].map((gy, i) => (
          <line key={`g_${i}`} x1={0} y1={gy} x2={1080} y2={gy} stroke="#38BDF8" strokeWidth={2} strokeDasharray="10 12" opacity={0.14} />
        ))}

        {/* TOP-LEFT VINTAGE CALENDAR BADGE: "1939" */}
        <g transform="translate(225, 345) scale(0.78)">
          <rect x={-165} y={-95} width={330} height={54} rx={16} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={7} />
          {[-95, 0, 95].map((rx, i) => (
            <rect key={i} x={rx - 10} y={-118} width={20} height={42} rx={8} fill="#E5E7EB" stroke={OUTLINE} strokeWidth={5} />
          ))}
          <rect x={-165} y={-48} width={330} height={148} rx={16} fill={PADTHAI_PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
          <text x={0} y={62} textAnchor="middle" fill={PADTHAI_PALETTE.darkNavy} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={88}>
            {years[yearIdx]}
          </text>
        </g>

        {/* WAVING THAI FLAG (Top-Right) */}
        <ThaiFlag
          frame={frame}
          idPrefix="pt3_flag"
          x={825}
          y={345}
          scale={isThailand ? 1.08 : 0.92}
          opacity={isThailand ? 1 : 0.32}
        />

        {/* STYLIZED THAILAND MAP + DYNAMIC FLIP BANNER ("SIAM" -> "THAILAND") */}
        <g transform="translate(540, 620)">
          <rect x={-425} y={-168} width={850} height={320} rx={30} fill={PADTHAI_PALETTE.cream} stroke={OUTLINE} strokeWidth={8} />
          <rect x={-405} y={-148} width={810} height={280} rx={20} fill="#BAE6FD" stroke="#94A3B8" strokeWidth={3} />

          {/* Stylized Thailand Kingdom Map Silhouette */}
          <g transform="translate(-215, -8) scale(0.84)">
            <path
              d="M -42 -136 C -10 -146, 32 -134, 48 -108 C 68 -88, 108 -78, 118 -46 C 122 -16, 98 10, 62 12 C 36 14, 18 28, 12 52 C 6 88, 22 124, 34 152 C 16 164, -8 158, -16 134 C -24 102, -32 62, -26 24 C -48 6, -64 -26, -54 -62 C -68 -88, -62 -124, -42 -136 Z"
              fill={isThailand ? "#65A30D" : "#D97706"}
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            <circle cx={22} cy={4} r={10} fill={PADTHAI_PALETTE.crimson} stroke={PADTHAI_PALETTE.gold} strokeWidth={4} />
          </g>

          {/* Dynamic Flipping Banner: SIAM -> THAILAND */}
          <g transform={`translate(115, -10) scale(${flipScaleX}, 1)`}>
            {!isThailand ? (
              <g>
                <rect x={-230} y={-74} width={460} height={148} rx={22} fill={PADTHAI_PALETTE.tamarindDark} stroke={OUTLINE} strokeWidth={8} />
                <text x={0} y={-16} textAnchor="middle" fill={PADTHAI_PALETTE.cream} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={800} fontSize={26} letterSpacing="3">
                  KINGDOM OF
                </text>
                <text x={0} y={46} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={76} letterSpacing="5">
                  SIAM
                </text>
              </g>
            ) : (
              <g>
                <rect x={-245} y={-78} width={490} height={156} rx={22} fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={8} />
                <rect x={-237} y={-52} width={474} height={104} fill="#FFFFFF" />
                <rect x={-237} y={-38} width={474} height={76} fill={PADTHAI_PALETTE.royalNavy} />
                <text x={0} y={22} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={62} letterSpacing="3">
                  THAILAND
                </text>
              </g>
            )}
          </g>
        </g>

        {/* BOTTOM OF FLAG & MAP: HISTORIC SIAM SYMBOL (WHITE ELEPHANT) -> MODERN THAILAND SYMBOL (GOLDEN CHEDI)! */}
        <g
          transform={`translate(540, ${interpolate(symbolDock, [0, 1], [965, 865])}) scale(${interpolate(symbolDock, [0, 1], [1.26, 0.72])})`}
          opacity={interpolate(crisisPop, [0, 0.6], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        >
          <g transform={`scale(${flipScaleX}, 1)`}>
            {!isThailand ? (
              <SiamWhiteElephantEmblem x={0} y={0} scale={1} />
            ) : (
              <ModernThailandTempleEmblem x={0} y={0} scale={1} />
            )}
          </g>
          {/* Golden Transformation Shimmer Burst Right as Symbol Transitions! */}
          {symbolBurst > 0.01 && (
            <ellipse cx={0} cy={0} rx={220} ry={130} fill={PADTHAI_PALETTE.gold} opacity={symbolBurst} />
          )}
        </g>

        {/* BEAT 2: PM PLAEK PHIBUNSONGKHRAM */}
        {pmPop > 0.01 && (
          <g
            transform={`translate(${interpolate(crisisPop, [0, 1], [540, 255])}, ${interpolate(pmPop, [0, 1], [1480, 1110])}) scale(${interpolate(crisisPop, [0, 1], [0.9, 0.74])})`}
            opacity={Math.min(1, pmPop * 1.4)}
          >
            <PrimeMinisterPhibun x={0} y={0} scale={1} silhouette={false} holdingBowl={false} />
            <g transform="translate(0, 268)">
              <rect x={-238} y={-40} width={476} height={80} rx={18} fill={PADTHAI_PALETTE.darkNavy} stroke={PADTHAI_PALETTE.gold} strokeWidth={6} />
              <text x={0} y={-6} textAnchor="middle" fill={PADTHAI_PALETTE.gold} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={22} letterSpacing="1.5">
                PRIME MINISTER
              </text>
              <text x={0} y={26} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={24} letterSpacing="0.5">
                PLAEK PHIBUNSONGKHRAM
              </text>
            </g>
          </g>
        )}

        {/* BEAT 3: LOOMING RICE CRISIS — RAPIDLY EMPTYING RICE BOWL & FLASHING "LOW RICE" METER */}
        {crisisPop > 0.01 && (
          <g
            transform={`translate(730, ${interpolate(crisisPop, [0, 1], [1540, 1125])})`}
            opacity={Math.min(1, crisisPop * 1.5)}
          >
            <rect x={-255} y={-205} width={510} height={415} rx={28} fill="#111827" stroke={alarmFlash ? "#EF4444" : PADTHAI_PALETTE.gold} strokeWidth={8} />

            <rect x={-195} y={-178} width={390} height={68} rx={16} fill={alarmFlash ? "#DC2626" : "#7F1D1D"} stroke={OUTLINE} strokeWidth={5} />
            <text x={0} y={-130} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={40} letterSpacing="2">
              ⚠ LOW RICE
            </text>

            <rect x={-188} y={-88} width={376} height={36} rx={18} fill="#374151" stroke={OUTLINE} strokeWidth={5} />
            <rect x={-183} y={-83} width={Math.max(24, 366 * riceLevel)} height={26} rx={13} fill={riceLevel < 0.35 ? "#EF4444" : "#F59E0B"} />

            <g transform="translate(0, 88)">
              <ellipse
                cx={0}
                cy={interpolate(riceLevel, [0, 1], [14, -22])}
                rx={125 * (0.25 + riceLevel * 0.75)}
                ry={68 * riceLevel}
                fill="#FFFFFF"
                stroke={OUTLINE}
                strokeWidth={riceLevel > 0.14 ? 6 : 0}
              />
              {riceLevel < 0.45 &&
                [
                  [-45, 2],
                  [-12, 8],
                  [22, 4],
                  [48, 10],
                  [4, -2],
                ].map(([gx, gy], idx) => (
                  <ellipse key={idx} cx={gx} cy={gy} rx={9} ry={4.5} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={2.5} transform={`rotate(${idx * 35}, ${gx}, ${gy})`} />
                ))}
              <path d="M -146 0 C -138 92, -74 114, 0 114 C 74 114, 138 92, 146 0 Z" fill={PADTHAI_PALETTE.royalNavy} stroke={OUTLINE} strokeWidth={8} />
              <rect x={-72} y={108} width={144} height={22} rx={8} fill="#1E40AF" stroke={OUTLINE} strokeWidth={6} />
              <path d="M -112 36 Q 0 58, 112 36" fill="none" stroke={PADTHAI_PALETTE.gold} strokeWidth={6} strokeDasharray="16 10" />
            </g>
          </g>
        )}

        <LowerSubtitleBand id="pt3_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (582–936): THE 2X BROKEN RICE HACK + UPGRADED AUTHENTIC WOK MAKEOVER
// ============================================================================

export const Scene04RiceNoodleHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isMakeoverBeat = frame >= 178;
  const pressDrop = interpolate(frame, [16, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const doublePop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.6 },
  });

  // Beat 2 (f178–f354): Authentic seasoned carbon-steel Chinese kway teow wok -> Thai makeover!
  const mFrame = Math.max(0, frame - 178);
  const wokSlide = spring({
    frame: mFrame,
    fps,
    config: { damping: 13, stiffness: 175, mass: 0.8 },
  });
  const waveP = interpolate(mFrame, [32, 92], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const sauceP = interpolate(mFrame, [52, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const thaiTransformed = waveP > 0.52;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F2937", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {!isMakeoverBeat ? (
          /* ================= BEAT 1: 1 BOWL RICE VS. 2 FULL BOWLS NOODLES ================= */
          <g>
            <rect x={0} y={0} width={540} height={1920} fill="#374151" />
            <rect x={540} y={0} width={540} height={1920} fill={PADTHAI_PALETTE.royalNavy} />
            <line x1={540} y1={0} x2={540} y2={1920} stroke={PADTHAI_PALETTE.gold} strokeWidth={10} />

            <VintageBadge text="STEAMED RICE" x={270} y={355} scale={0.92} bg="#1F2937" border="#9CA3AF" fontSize={38} />
            <VintageBadge text="BROKEN RICE" x={810} y={355} scale={0.92} bg={PADTHAI_PALETTE.crimson} border={PADTHAI_PALETTE.gold} fontSize={38} />

            {/* LEFT SIDE: Just 1 Plain Steamed Rice Bowl */}
            <g transform="translate(270, 965)">
              <ellipse cx={0} cy={-38} rx={126} ry={66} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
              <path d="M -146 0 C -138 92, -74 116, 0 116 C 74 116, 138 92, 146 0 Z" fill="#9CA3AF" stroke={OUTLINE} strokeWidth={8} />
              <rect x={-72} y={110} width={144} height={22} rx={8} fill="#6B7280" stroke={OUTLINE} strokeWidth={6} />
              <text x={0} y={200} textAnchor="middle" fill="#D1D5DB" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={54}>
                1 BOWL
              </text>
            </g>

            {/* RIGHT SIDE: Broken Rice Grains -> Noodle Press -> 2 FULL BOWLS OF RICE NOODLES */}
            <g transform="translate(810, 0)">
              {Array.from({ length: 14 }).map((_, i) => {
                const p = (frame * 0.08 + i * 0.14) % 1;
                const gx = ((i % 5) - 2) * 26;
                const gy = 430 + p * 185;
                return (
                  <ellipse key={i} cx={gx} cy={gy} rx={8} ry={4.5} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={2} transform={`rotate(${i * 42}, ${gx}, ${gy})`} />
                );
              })}

              <g transform="translate(0, 625)">
                <path d="M -92 -48 L 92 -48 L 62 32 L -62 32 Z" fill="#D97706" stroke={OUTLINE} strokeWidth={7} />
                <rect x={-78} y={28} width={156} height={42} rx={10} fill="#374151" stroke={OUTLINE} strokeWidth={7} />
                {[-36, -12, 12, 36].map((nx, i) => (
                  <path
                    key={i}
                    d={`M ${nx} 70 Q ${nx + Math.sin(frame * 0.35 + i) * 14} 140, ${nx * 1.6} ${70 + pressDrop * 165}`}
                    fill="none"
                    stroke="#FEF3C7"
                    strokeWidth={11}
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {[-125, 125].map((bx, idx) => {
                const bPop = spring({
                  frame: Math.max(0, frame - (48 + idx * 18)),
                  fps,
                  config: { damping: 11, stiffness: 200, mass: 0.65 },
                });
                return (
                  <g key={idx} transform={`translate(${bx}, 1020) scale(${interpolate(bPop, [0, 1], [0.2, 0.78])})`} opacity={Math.min(1, bPop * 1.5)}>
                    <ellipse cx={0} cy={-26} rx={124} ry={58} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={7} />
                    <path d="M -96 -28 Q -32 -78, 36 -28 T 100 -24 M -80 -6 Q 0 -54, 82 -8" fill="none" stroke="#D97706" strokeWidth={9} strokeLinecap="round" />
                    <path d="M -140 0 C -132 88, -72 112, 0 112 C 72 112, 132 88, 140 0 Z" fill={PADTHAI_PALETTE.crimson} stroke={OUTLINE} strokeWidth={8} />
                    <path d="M -105 38 Q 0 58, 105 38" fill="none" stroke={PADTHAI_PALETTE.gold} strokeWidth={6} />
                  </g>
                );
              })}

              {frame >= 96 && (
                <g transform={`translate(0, 1225) scale(${interpolate(doublePop, [0, 1], [0.35, 0.94])})`}>
                  <rect x={-215} y={-54} width={430} height={108} rx={26} fill={PADTHAI_PALETTE.limeGreen} stroke="#ECFCCB" strokeWidth={8} />
                  <text x={0} y={24} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={52} letterSpacing="2">
                    2X FURTHER!
                  </text>
                </g>
              )}
            </g>
          </g>
        ) : (
          /* ================= BEAT 2: AUTHENTIC SEASONED CHINESE KWAY TEOW WOK -> THAI MAKEOVER! ================= */
          <g>
            <rect x={0} y={0} width={1080} height={1920} fill={thaiTransformed ? PADTHAI_PALETTE.royalNavy : "#1F2937"} />
            {thaiTransformed && (
              <g opacity={0.38}>
                <rect x={0} y={0} width={1080} height={240} fill={PADTHAI_PALETTE.crimson} />
                <rect x={0} y={240} width={1080} height={120} fill="#FEF3C7" />
                <rect x={0} y={1560} width={1080} height={120} fill="#FEF3C7" />
                <rect x={0} y={1680} width={1080} height={240} fill={PADTHAI_PALETTE.crimson} />
              </g>
            )}

            <VintageBadge
              text={thaiTransformed ? "THAI MAKEOVER!" : "CHINESE KWAY TEOW"}
              x={540}
              y={355}
              scale={0.96}
              bg={thaiTransformed ? PADTHAI_PALETTE.crimson : "#374151"}
              border={PADTHAI_PALETTE.gold}
              fontSize={46}
            />

            {/* UPGRADED AUTHENTIC CARBON-STEEL WOK & FINE STIR-FRIED RICE NOODLES + SPATULA */}
            <SteamCurls frame={mFrame} cx={540} baseY={735} spread={150} rise={230} opacityMult={0.8} />
            <AuthenticWok
              idPrefix="pt4_wok"
              frame={mFrame}
              x={interpolate(wokSlide, [0, 1], [-420, 515])}
              y={940}
              scale={1.06}
              sauceProgress={sauceP}
              topDown={false}
              showSpatula={true}
              showThaiGarnish={thaiTransformed}
            />

            {/* Sweeping Sparkling Thai Tricolor Makeover Wave */}
            {waveP > 0 && waveP < 1 && (
              <g transform={`translate(${interpolate(waveP, [0, 1], [-240, 1320])}, 0)`}>
                <path d="M -90 220 Q 50 620, -60 980 T 40 1580" fill="none" stroke={PADTHAI_PALETTE.crimson} strokeWidth={42} />
                <path d="M -45 220 Q 95 620, -15 980 T 85 1580" fill="none" stroke="#FFFFFF" strokeWidth={28} />
                <path d="M 10 220 Q 150 620, 40 980 T 140 1580" fill="none" stroke={PADTHAI_PALETTE.royalNavy} strokeWidth={48} />
                {[520, 740, 960, 1180].map((sy, i) => (
                  <circle key={i} cx={65 + (i % 2) * 35} cy={sy} r={16} fill={PADTHAI_PALETTE.gold} stroke={OUTLINE} strokeWidth={4} />
                ))}
              </g>
            )}

            {thaiTransformed && (
              <ThaiFlag frame={mFrame} idPrefix="pt4_flag" x={845} y={555} scale={1.08} />
            )}
          </g>
        )}

        <LowerSubtitleBand id="pt4_sub" />
      </svg>
    </AbsoluteFill>
  );
};
