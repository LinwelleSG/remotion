import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE, SCENES } from "./timings";
import {
  CheckeredTaxi,
  LowerSubtitleBand,
  SteakSandwich,
  SteamCurls,
  VintageBadge,
} from "./components/SteakSandwich";
import { Scene01CabHook } from "./PhillyScenesPart1";

const OUTLINE = PALETTE.outline;

// ============================================================================
// SCENE 06 (732–980): THE CABBIE'S DEMAND — CABBIE INSIDE HIS CHECKERED CAB!
// Pat holds original steak sandwich (NO CHEESE); checkered taxi pulls up from right
// with the cabbie clearly INSIDE leaning out pointing + comic speech bubble!
// ============================================================================

export const Scene06CabbieDemand: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const biteLift = interpolate(frame, [0, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Checkered taxi pulls right up from right side (local f48 = global 780)
  const cabEntry = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.9 },
  });
  const cabX = interpolate(cabEntry, [0, 1], [1420, 815]);
  const cabMoving = frame >= 48 && frame < 76;

  // Punchy speech bubble springs open on "'Forget the hot dogs—sell these.'" (local f172 = global 904)
  const bubblePop = spring({
    frame: Math.max(0, frame - 172),
    fps,
    config: { damping: 10, stiffness: 230, mass: 0.6 },
  });

  const aromaOffset = frame * 4;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FEF3C7", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph6_bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="58%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ph6_bg)" />

        {/* South Philly Curbside Street & Brick Stand Wall on Left */}
        <rect x={0} y={770} width={520} height={420} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={7} />
        <rect x={0} y={1150} width={1080} height={770} fill={PALETTE.charcoal} stroke={OUTLINE} strokeWidth={7} />
        <rect x={0} y={1130} width={520} height={36} fill="#D99B52" stroke={OUTLINE} strokeWidth={6} />
        <rect x={520} y={1145} width={560} height={24} fill="#6B7280" stroke={OUTLINE} strokeWidth={5} />

        {/* PAT OLIVIERI AT HIS STAND (LEFT) ABOUT TO TAKE A BITE */}
        <g transform="translate(245, 875)">
          <path d="M -125 85 L 125 85 L 145 310 L -145 310 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={8} />
          <rect x={-76} y={108} width={152} height={202} fill="#F3F4F6" stroke={OUTLINE} strokeWidth={5} />
          <circle cx={0} cy={-22} r={82} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={8} />
          <path d="M -86 -80 L -62 -156 L 62 -156 L 86 -80 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
          <line x1={-78} y1={-94} x2={78} y2={-94} stroke={PALETTE.brickRed} strokeWidth={11} />
          <circle cx={-26} cy={-32} r={frame >= 56 ? 13 : 9} fill={frame >= 56 ? "#FFFFFF" : OUTLINE} stroke={OUTLINE} strokeWidth={4} />
          {frame >= 56 && <circle cx={-22} cy={-32} r={5} fill={OUTLINE} />}
          <circle cx={26} cy={-32} r={frame >= 56 ? 13 : 9} fill={frame >= 56 ? "#FFFFFF" : OUTLINE} stroke={OUTLINE} strokeWidth={4} />
          {frame >= 56 && <circle cx={30} cy={-32} r={5} fill={OUTLINE} />}
          <ellipse cx={6} cy={20} rx={24} ry={frame >= 56 ? 20 : 15 + biteLift * 10} fill="#991B1B" stroke={OUTLINE} strokeWidth={5} />
        </g>

        {/* Original Shaved-Ribeye Steak Sandwich Held by Pat (STRICTLY NO CHEESE!) */}
        <g transform={`translate(320, ${1035 - biteLift * 42})`}>
          <SteakSandwich cheeseType="none" idPrefix="ph6" x={0} y={0} scale={0.7} rot={-6} />
          <SteamCurls frame={frame} cx={0} baseY={-75} spread={72} rise={190} opacityMult={0.85} />
        </g>

        {/* Wavy Golden Aroma Lines Drifting Right Directly Into the Passing Taxi Window */}
        {[0, 1, 2].map((w) => {
          const y0 = 945 + (w - 1) * 38;
          const wave = Math.sin(frame * 0.2 + w * 1.5) * 16;
          return (
            <path
              key={w}
              d={`M 425 ${y0} Q 545 ${y0 - 30 + wave}, 655 ${y0 + 18 - wave} T 760 ${y0 + 35}`}
              fill="none"
              stroke={PALETTE.cabYellow}
              strokeWidth={8 - w * 2}
              strokeLinecap="round"
              strokeDasharray="28 18"
              strokeDashoffset={-aromaOffset}
              opacity={0.88}
            />
          );
        })}

        {/* CABBIE CLEARLY INSIDE HIS 1930s YELLOW CHECKERED TAXI PULLING UP FROM RIGHT! */}
        <CheckeredTaxi
          frame={frame}
          x={cabX}
          y={1145}
          scale={1.08}
          flipX={true}
          showCabbieLeaning={true}
          showCabbiePointing={true}
          wheelsMoving={cabMoving}
        />

        {/* PUNCHY COMIC SPEECH BUBBLE FROM THE CABBIE INSIDE HIS TAXI */}
        {bubblePop > 0.01 && (
          <g
            transform={`translate(540, 485) scale(${interpolate(bubblePop, [0, 1], [0.25, 1])})`}
            opacity={Math.min(1, bubblePop * 1.6)}
          >
            <polygon
              points="115,115 215,380 205,108"
              fill="#FFFFFF"
              stroke={OUTLINE}
              strokeWidth={9}
              strokeLinejoin="round"
            />
            <rect x={-455} y={-135} width={910} height={255} rx={44} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={10} />
            <rect x={-438} y={-118} width={876} height={221} rx={32} fill="none" stroke={PALETTE.brickRed} strokeWidth={6} strokeDasharray="18 12" />
            <text
              x={0}
              y={-22}
              textAnchor="middle"
              fill={PALETTE.charcoal}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={52}
            >
              “FORGET THE HOT DOGS —
            </text>
            <text
              x={0}
              y={66}
              textAnchor="middle"
              fill={PALETTE.brickRed}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={72}
              letterSpacing="1.5"
            >
              SELL THESE!”
            </text>
          </g>
        )}

        <LowerSubtitleBand id="ph6_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 07 (980–1222): PAT'S KING OF STEAKS
// Customers CATCH sandwiches right in their outstretched hands (NOT on their heads!)
// + LIVE MONEY COUNTER: 10¢ -> 20¢ -> 30¢ -> 40¢ -> 50¢ -> 60¢ (turns GREEN & enlarges on final ding!)
// ============================================================================

const CUSTOMERS = [
  { x: 145, shirt: "#2563EB", hat: "#1F2937", enterFrame: 36, catchFrame: 68 },
  { x: 295, shirt: "#059669", hat: "#78350F", enterFrame: 48, catchFrame: 86 },
  { x: 445, shirt: "#D97706", hat: "#374151", enterFrame: 60, catchFrame: 104 },
  { x: 595, shirt: "#7C3AED", hat: "#1F2937", enterFrame: 72, catchFrame: 122 },
  { x: 745, shirt: "#DC2626", hat: "#78350F", enterFrame: 84, catchFrame: 140 },
  { x: 895, shirt: "#0284C7", hat: "#374151", enterFrame: 96, catchFrame: 158 },
] as const;

export const Scene07PatsKingOfSteaks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const neonLit =
    frame < 10 ? 0.25 : frame < 15 ? 1.0 : frame < 19 ? 0.35 : frame < 23 ? 1.0 : frame < 26 ? 0.55 : 1.0;
  const bulbPhase = Math.floor(frame / 4) % 2;

  // Compute how many customers have caught their sandwich (10¢ per catch -> 60¢ total!)
  let caughtCount = 0;
  let lastCatchFrame = -1;
  for (const c of CUSTOMERS) {
    if (frame >= c.catchFrame) {
      caughtCount += 1;
      lastCatchFrame = c.catchFrame;
    }
  }
  const cents = caughtCount * 10;
  const isFinalDing = caughtCount === CUSTOMERS.length;

  // Bouncy pop on every +10¢ increment, plus BIG green enlargement on final 60¢ ding!
  const tickPop =
    lastCatchFrame >= 0
      ? spring({
          frame: frame - lastCatchFrame,
          fps,
          config: { damping: 10, stiffness: 250, mass: 0.5 },
        })
      : 0;
  const counterScale = isFinalDing
    ? interpolate(tickPop, [0, 1], [1.05, 1.42])
    : interpolate(tickPop, [0, 1], [1.22, 1.0]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#111827", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph7_night" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="48%" stopColor="#1F2937" />
            <stop offset="100%" stopColor="#374151" />
          </linearGradient>
          <radialGradient id="ph7_neonGlow" cx="50%" cy="28%" r="44%">
            <stop offset="0%" stopColor="#FACC15" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#B91C1C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#111827" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ph7_night)" />
        <ellipse cx={540} cy={510} rx={520} ry={340} fill="url(#ph7_neonGlow)" opacity={neonLit} />

        {/* Brick Storefront & Glowing Serving Window */}
        <rect x={60} y={640} width={960} height={680} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={8} />
        <rect x={165} y={760} width={750} height={240} rx={16} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={8} />
        <rect x={120} y={985} width={840} height={36} rx={10} fill="#D99B52" stroke={OUTLINE} strokeWidth={7} />

        {/* Pat & Harry Tossing Original Sandwiches From Serving Window */}
        {[385, 695].map((wx, i) => (
          <g key={i} transform={`translate(${wx}, ${885 + Math.sin(frame * 0.25 + i) * 5})`}>
            <path d="M -68 42 L 68 42 L 76 110 L -76 110 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={-8} r={44} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={-14} cy={-12} r={5} fill={OUTLINE} />
            <circle cx={14} cy={-12} r={5} fill={OUTLINE} />
            <path d="M -14 8 Q 0 20, 14 8" fill="none" stroke={OUTLINE} strokeWidth={4.5} strokeLinecap="round" />
            <path d="M -46 -38 L -32 -84 L 32 -84 L 46 -38 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={5} />
            <line x1={-40} y1={-46} x2={40} y2={-46} stroke={PALETTE.brickRed} strokeWidth={7} />
          </g>
        ))}

        {/* RETRO MARQUEE SIGN: "PAT'S KING OF STEAKS" */}
        <g transform="translate(540, 485)">
          <path
            d="M -95 -138 L -115 -212 L -46 -170 L 0 -228 L 46 -170 L 115 -212 L 95 -138 Z"
            fill={neonLit > 0.7 ? PALETTE.cabYellow : "#78350F"}
            stroke={OUTLINE}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <rect x={-450} y={-140} width={900} height={260} rx={32} fill="#111827" stroke={neonLit > 0.7 ? PALETTE.cabYellow : "#4B5563"} strokeWidth={12} />
          <rect x={-422} y={-114} width={844} height={208} rx={22} fill="#7F1D1D" stroke={PALETTE.cream} strokeWidth={5} opacity={0.45 + neonLit * 0.55} />
          {Array.from({ length: 14 }).map((_, i) => {
            const bx = -410 + i * 63;
            const on = (i + bulbPhase) % 2 === 0 && neonLit > 0.7;
            return (
              <React.Fragment key={i}>
                <circle cx={bx} cy={-127} r={9} fill={on ? "#FEF9C3" : "#78350F"} stroke={OUTLINE} strokeWidth={2.5} />
                <circle cx={bx} cy={107} r={9} fill={!on && neonLit > 0.7 ? "#FEF9C3" : "#78350F"} stroke={OUTLINE} strokeWidth={2.5} />
              </React.Fragment>
            );
          })}
          <text x={0} y={-22} textAnchor="middle" fill={neonLit > 0.7 ? PALETTE.cabYellow : "#9CA3AF"} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={74} letterSpacing="3">
            PAT&apos;S
          </text>
          <text x={0} y={64} textAnchor="middle" fill={neonLit > 0.7 ? "#FFFFFF" : "#6B7280"} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={58} letterSpacing="2">
            KING OF STEAKS
          </text>
        </g>

        <rect x={0} y={1290} width={1080} height={630} fill="#1F2937" stroke={OUTLINE} strokeWidth={7} />

        {/* CUSTOMERS ACTUALLY CATCHING SANDWICHES IN THEIR OUTSTRETCHED HANDS! */}
        {CUSTOMERS.map((c, idx) => {
          if (frame < c.enterFrame) return null;
          const cPop = spring({
            frame: frame - c.enterFrame,
            fps,
            config: { damping: 11, stiffness: 210, mass: 0.65 },
          });
          const cy = interpolate(cPop, [0, 1], [1560, 1235]);

          // Sandwich launches 18 frames before catchFrame and lands cleanly at chest-hand height (y = cy + 68)!
          const launchFrame = c.catchFrame - 18;
          const flyP = interpolate(frame, [launchFrame, c.catchFrame], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const hasCaught = frame >= c.catchFrame;
          const catchBounce = hasCaught
            ? Math.sin(Math.min(frame - c.catchFrame, 10) * 0.6) * 8
            : 0;

          const swX = interpolate(flyP, [0, 1], [540, c.x]);
          const swY = hasCaught
            ? cy + 68 + catchBounce
            : interpolate(flyP, [0, 0.5, 1], [985, 895, cy + 68]);

          // Customer raises both arms eagerly as sandwich approaches, then holds it proudly!
          const reachUp = interpolate(frame, [launchFrame, c.catchFrame - 4], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const handY = hasCaught ? 72 + catchBounce : interpolate(reachUp, [0, 1], [105, 42]);

          return (
            <React.Fragment key={idx}>
              <g transform={`translate(${c.x}, ${cy})`}>
                {/* Customer torso */}
                <path d="M -50 24 L 50 24 L 60 155 L -60 155 Z" fill={c.shirt} stroke={OUTLINE} strokeWidth={6} />
                {/* Head & vintage 1930s hat */}
                <circle cx={0} cy={-26} r={40} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
                <ellipse cx={0} cy={-55} rx={52} ry={12} fill={c.hat} stroke={OUTLINE} strokeWidth={5} />
                <path d="M -34 -55 L -26 -90 L 26 -90 L 34 -55 Z" fill={c.hat} stroke={OUTLINE} strokeWidth={5} />
                <circle cx={-13} cy={-30} r={5} fill={OUTLINE} />
                <circle cx={13} cy={-30} r={5} fill={OUTLINE} />
                <path d={hasCaught ? "M -16 -12 Q 0 8, 16 -12 Z" : "M -12 -10 Q 0 2, 12 -10"} fill={hasCaught ? "#FFFFFF" : "none"} stroke={OUTLINE} strokeWidth={4.5} strokeLinecap="round" />

                {/* Left & Right Arms Reaching Forward to Catch Sandwich */}
                <path d={`M -48 48 Q -66 ${handY + 6}, -42 ${handY}`} fill="none" stroke={OUTLINE} strokeWidth={24} strokeLinecap="round" />
                <path d={`M -48 48 Q -66 ${handY + 6}, -42 ${handY}`} fill="none" stroke={c.shirt} strokeWidth={14} strokeLinecap="round" />
                <path d={`M 48 48 Q 66 ${handY + 6}, 42 ${handY}`} fill="none" stroke={OUTLINE} strokeWidth={24} strokeLinecap="round" />
                <path d={`M 48 48 Q 66 ${handY + 6}, 42 ${handY}`} fill="none" stroke={c.shirt} strokeWidth={14} strokeLinecap="round" />
              </g>

              {/* Original Shaved-Ribeye Steak Sandwich Caught Cleanly in Customer's Hands! */}
              {frame >= launchFrame && (
                <g>
                  <SteakSandwich
                    cheeseType="none"
                    idPrefix={`ph7_sw_${idx}`}
                    x={swX}
                    y={swY}
                    scale={0.33}
                    rot={hasCaught ? 0 : interpolate(flyP, [0, 1], [-18, 0])}
                  />
                  {/* Customer's Front Gripping Hands Holding Left & Right Ends of the Caught Sandwich */}
                  {hasCaught && (
                    <>
                      <circle cx={c.x - 44} cy={cy + 70 + catchBounce} r={14} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={4.5} />
                      <circle cx={c.x + 44} cy={cy + 70 + catchBounce} r={14} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={4.5} />
                    </>
                  )}
                </g>
              )}
            </React.Fragment>
          );
        })}

        {/* LIVE RUNNING MONEY COUNTER: 10¢ -> 20¢ -> 30¢ -> 40¢ -> 50¢ -> 60¢ (GREEN & ENLARGED ON FINAL DING!) */}
        {caughtCount > 0 && (
          <g transform={`translate(540, 692) scale(${counterScale})`}>
            {/* Celebratory glow burst when hitting final 60¢ ding */}
            {isFinalDing && (
              <ellipse cx={0} cy={0} rx={165} ry={95} fill="#22C55E" opacity={0.32} />
            )}
            <rect
              x={-118}
              y={-52}
              width={236}
              height={104}
              rx={26}
              fill={isFinalDing ? "#16A34A" : PALETTE.charcoal}
              stroke={isFinalDing ? "#BBF7D0" : PALETTE.cabYellow}
              strokeWidth={8}
            />
            <text
              x={0}
              y={24}
              textAnchor="middle"
              fill={isFinalDing ? "#FFFFFF" : PALETTE.cabYellow}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={66}
              letterSpacing="2"
            >
              {cents}¢
            </text>
          </g>
        )}

        <LowerSubtitleBand id="ph7_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 08 (1222–1430): 1940s PROVOLONE TWIST — SHOWING MANAGER JOE LORENZA AS A PERSON!
// ============================================================================

export const Scene08Provolone1940s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const years = ["1930", "1933", "1936", "1939", "1940s"];
  const yearIdx = Math.min(
    years.length - 1,
    Math.floor(
      interpolate(frame, [6, 40], [0, years.length - 0.01], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );
  const flipBounce = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.6 },
  });

  // Manager Joe Lorenza rises into frame right when mentioned (local f86 = global 1308)
  const joePop = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });
  const joeY = interpolate(joePop, [0, 1], [1160, 775]);

  // White round PROVOLONE slices drape & melt right on "finally added provolone." (local f148–f196)
  const provoloneMelt = interpolate(frame, [146, 194], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const armFlourish = interpolate(frame, [132, 162], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const sparkleActive = frame >= 166;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F2937", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph8_bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1F2937" />
            <stop offset="52%" stopColor="#374151" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
          <radialGradient id="ph8_glow" cx="50%" cy="58%" r="44%">
            <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#FACC15" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1F2937" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ph8_bg)" />

        {/* RETRO FLIP-CALENDAR SNAPPING TO "1940s" (Upper-Left Safe Zone) */}
        <g transform={`translate(245, 420) scale(${(frame >= 38 ? interpolate(flipBounce, [0, 1], [1.14, 1.0]) : 1) * 0.84})`}>
          <rect x={-195} y={-118} width={390} height={64} rx={18} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={7} />
          {[-115, 0, 115].map((rx, i) => (
            <rect key={i} x={rx - 12} y={-142} width={24} height={46} rx={10} fill="#D1D5DB" stroke={OUTLINE} strokeWidth={5} />
          ))}
          <rect x={-195} y={-62} width={390} height={175} rx={18} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
          <line x1={-192} y1={24} x2={192} y2={24} stroke="#D97706" strokeWidth={3} opacity={0.45} />
          <text x={0} y={64} textAnchor="middle" fill={PALETTE.charcoal} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={92} letterSpacing="2">
            {years[yearIdx]}
          </text>
        </g>

        {/* MANAGER JOE LORENZA ILLUSTRATED AS A PERSON BEHIND THE COUNTER! */}
        {joePop > 0.01 && (
          <g transform={`translate(625, ${joeY})`} opacity={Math.min(1, joePop * 1.5)}>
            {/* Crisp 1940s Manager Shirt, Dark Bowtie & Apron */}
            <path d="M -165 92 L 165 92 L 190 365 L -190 365 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={8} />
            <rect x={-105} y={145} width={210} height={220} fill="#E5E7EB" stroke={OUTLINE} strokeWidth={6} />
            {/* Collar & Classic 1940s Manager Bowtie */}
            <polygon points="-48,90 0,126 -16,136 -60,104" fill="#F3F4F6" stroke={OUTLINE} strokeWidth={5} />
            <polygon points="48,90 0,126 16,136 60,104" fill="#F3F4F6" stroke={OUTLINE} strokeWidth={5} />
            <polygon points="-34,114 0,128 -34,142" fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={5} />
            <polygon points="34,114 0,128 34,142" fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={5} />
            <circle cx={0} cy={128} r={10} fill={PALETTE.brickDark} stroke={OUTLINE} strokeWidth={4} />

            {/* Joe Lorenza's Head & Neat 1940s Side-Part Slicked Hair */}
            <ellipse cx={0} cy={-26} rx={88} ry={96} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={8} />
            <path
              d="M -90 -44 C -94 -124, 92 -130, 92 -42 C 56 -64, 18 -72, -16 -64 C -46 -58, -72 -58, -90 -44 Z"
              fill="#2B1D14"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Proud friendly eyes, classic thin 1940s mustache & warm smile */}
            <circle cx={-30} cy={-30} r={8.5} fill={OUTLINE} />
            <circle cx={30} cy={-30} r={8.5} fill={OUTLINE} />
            <path d="M -36 4 Q 0 -10, 36 4" fill="none" stroke="#2B1D14" strokeWidth={8} strokeLinecap="round" />
            <path d="M -26 22 Q 0 42, 26 22" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />

            {/* Joe's Proud Left & Right Hands Flourishing White Provolone Over the Sandwich */}
            <path d={`M -148 165 Q -215 ${225 - armFlourish * 30}, -195 ${275 - armFlourish * 42}`} fill="none" stroke={OUTLINE} strokeWidth={50} strokeLinecap="round" />
            <path d={`M -148 165 Q -215 ${225 - armFlourish * 30}, -195 ${275 - armFlourish * 42}`} fill="none" stroke="#FFFFFF" strokeWidth={36} strokeLinecap="round" />
            <circle cx={-195} cy={275 - armFlourish * 42} r={26} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />

            {/* Pinned Nametag Directly Beside Joe: "JOE LORENZA" */}
            <g transform="translate(185, -135) rotate(4)">
              <rect x={-168} y={-52} width={336} height={104} rx={18} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
              <rect x={-168} y={-52} width={336} height={36} rx={14} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={5} />
              <text x={0} y={-27} textAnchor="middle" fill="#FFFFFF" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={19} letterSpacing="2">
                PAT&apos;S MANAGER
              </text>
              <text x={0} y={29} textAnchor="middle" fill={PALETTE.charcoal} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={36}>
                JOE LORENZA
              </text>
            </g>
          </g>
        )}

        {/* Warm Diner Counter */}
        <rect x={0} y={1085} width={1080} height={835} fill="#78350F" stroke={OUTLINE} strokeWidth={7} />
        <rect x={0} y={1065} width={1080} height={38} fill="#D99B52" stroke={OUTLINE} strokeWidth={6} />
        <ellipse cx={540} cy={1040} rx={460} ry={340} fill="url(#ph8_glow)" opacity={0.4 + provoloneMelt * 0.6} />

        {/* HERO SANDWICH EVOLVING WITH WHITE ROUND PROVOLONE SLICES (#F9FAFB) */}
        <SteakSandwich cheeseType="provolone" idPrefix="ph8" x={540} y={1135} scale={1.24} meltProgress={provoloneMelt} />

        {/* Fanning White Round Provolone Slices Entering From Joe's Hand */}
        {frame >= 134 && frame <= 176 && (
          <g
            opacity={interpolate(frame, [134, 148, 176], [0, 0.95, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            {[-140, -48, 48, 140].map((px, i) => (
              <ellipse
                key={i}
                cx={540 + px}
                cy={interpolate(frame, [134, 174], [910 - Math.abs(px) * 0.2, 1055])}
                rx={56}
                ry={32}
                fill="#F9FAFB"
                stroke={OUTLINE}
                strokeWidth={5.5}
              />
            ))}
          </g>
        )}

        {sparkleActive && (
          <g>
            {[
              { x: 255, y: 990, s: 1.0 },
              { x: 830, y: 975, s: 1.15 },
              { x: 540, y: 925, s: 0.95 },
            ].map((sp, i) => {
              const pulse = 0.65 + Math.sin(frame * 0.35 + i * 1.4) * 0.35;
              return (
                <path
                  key={i}
                  d="M 0 -28 L 8 -8 L 28 0 L 8 8 L 0 28 L -8 8 L -28 0 L -8 -8 Z"
                  fill={PALETTE.cabYellow}
                  stroke={OUTLINE}
                  strokeWidth={3.5}
                  transform={`translate(${sp.x}, ${sp.y}) scale(${sp.s * pulse})`}
                />
              );
            })}
          </g>
        )}

        <SteamCurls frame={frame} cx={540} baseY={955} spread={170} rise={250} opacityMult={0.82} />
        <LowerSubtitleBand id="ph8_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 09 (1430–1740): 1952 CHEEZ WHIZ & SPEED COMPARISON (WITH CLOCK TICK-TOCK!)
// ============================================================================

export const Scene09CheezWhiz1952: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const yearPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 11, stiffness: 210, mass: 0.6 },
  });
  const jarPop = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: { damping: 10, stiffness: 220, mass: 0.65 },
  });
  const lidLift = spring({
    frame: Math.max(0, frame - 64),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.5 },
  });
  const splitReveal = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: { damping: 13, stiffness: 170, mass: 0.8 },
  });

  // Stepped mechanical tick-tock hand motion synced to clock-tick-tock.mp3 (ticks every ~14.4 frames!)
  const ticksElapsed = Math.max(0, Math.floor((frame - 120) / 14.4));
  const slowClockDeg = ticksElapsed * 24;
  const slowMelt = interpolate(frame, [130, 300], [0.15, 0.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pourP = interpolate(frame, [186, 232], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const checkPop = spring({
    frame: Math.max(0, frame - 246),
    fps,
    config: { damping: 10, stiffness: 260, mass: 0.55 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F2937", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph9_leftBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
          <linearGradient id="ph9_rightBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B91C1C" />
            <stop offset="65%" stopColor="#991B1B" />
            <stop offset="100%" stopColor="#450A0A" />
          </linearGradient>
          <linearGradient id="ph9_whizRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="45%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="#1F2937" />

        {/* Classic Cartoon Glass Jar Labeled "WHIZ" */}
        {frame >= 58 && (
          <g
            transform={`translate(540, 880) scale(${interpolate(jarPop, [0, 1], [0.3, 1.12])})`}
            opacity={interpolate(frame, [112, 128], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          >
            <ellipse cx={0} cy={225} rx={185} ry={34} fill="#0F172A" opacity={0.48} />
            <rect x={-165} y={-135} width={330} height={345} rx={48} fill="#F59E0B" stroke={OUTLINE} strokeWidth={10} />
            <rect x={-135} y={-105} width={34} height={275} rx={16} fill="#FEF9C3" opacity={0.42} />
            <rect x={-155} y={-42} width={310} height={162} rx={18} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
            <text x={0} y={58} textAnchor="middle" fill={PALETTE.brickRed} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={92} letterSpacing="2">
              WHIZ
            </text>
            <g transform={`translate(0, ${-175 - interpolate(lidLift, [0, 1], [0, 38])}) rotate(${interpolate(lidLift, [0, 1], [0, -10])})`}>
              <rect x={-142} y={-28} width={284} height={64} rx={14} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={8} />
              <line x1={-110} y1={-4} x2={110} y2={-4} stroke="#FCA5A5" strokeWidth={6} strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* SPLIT-SCREEN SPEED COMPARISON */}
        {splitReveal > 0.01 && (
          <g opacity={Math.min(1, splitReveal * 1.4)}>
            <rect x={0} y={0} width={540} height={1920} fill="url(#ph9_leftBg)" />

            {/* Stepped Ticking Wall Clock */}
            <g transform="translate(270, 685)">
              <circle cx={0} cy={0} r={108} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={9} />
              <circle cx={0} cy={0} r={92} fill="none" stroke="#9CA3AF" strokeWidth={4} strokeDasharray="8 16" />
              <line x1={0} y1={0} x2={0} y2={-52} stroke={OUTLINE} strokeWidth={9} strokeLinecap="round" />
              <line
                x1={0}
                y1={0}
                x2={Math.sin((slowClockDeg * Math.PI) / 180) * 72}
                y2={-Math.cos((slowClockDeg * Math.PI) / 180) * 72}
                stroke={PALETTE.brickRed}
                strokeWidth={7}
                strokeLinecap="round"
              />
              <circle cx={0} cy={0} r={10} fill={OUTLINE} />
            </g>
            <rect x={165} y={825} width={210} height={54} rx={16} fill="#111827" stroke="#9CA3AF" strokeWidth={5} />
            <text x={270} y={862} textAnchor="middle" fill="#D1D5DB" fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={32}>
              SLOW...
            </text>
            <SteakSandwich cheeseType="provolone" idPrefix="ph9_left" x={270} y={1140} scale={0.78} meltProgress={slowMelt} />

            {/* RIGHT HALF: FAST CHEEZ WHIZ LADLE */}
            <rect x={540} y={0} width={540} height={1920} fill="url(#ph9_rightBg)" />
            {Array.from({ length: 8 }).map((_, i) => (
              <line
                key={i}
                x1={585 + i * 64}
                y1={420 + ((frame * 16 + i * 90) % 720)}
                x2={585 + i * 64}
                y2={540 + ((frame * 16 + i * 90) % 720)}
                stroke={PALETTE.cabYellow}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={0.35}
              />
            ))}
            <SteakSandwich cheeseType="whiz" idPrefix="ph9_right" x={810} y={1140} scale={0.82} meltProgress={pourP} />

            <g transform="translate(865, 765)">
              {pourP > 0.02 && (
                <path
                  d={`M -68 20 C -58 140, -68 220, -54 ${interpolate(pourP, [0, 0.5], [20, 325], { extrapolateRight: "clamp" })} L -20 ${interpolate(pourP, [0, 0.5], [20, 325], { extrapolateRight: "clamp" })} C -30 210, -24 135, -36 20 Z`}
                  fill="url(#ph9_whizRibbon)"
                  stroke={OUTLINE}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
              )}
              <g transform={`rotate(${interpolate(pourP, [0, 1], [-12, -34])})`}>
                <rect x={28} y={-22} width={220} height={24} rx={10} fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} />
                <path d="M -86 -8 C -82 62, 56 62, 60 -8 Z" fill="#D1D5DB" stroke={OUTLINE} strokeWidth={7} />
                <ellipse cx={-12} cy={-8} rx={72} ry={24} fill="#F59E0B" stroke={OUTLINE} strokeWidth={6} />
              </g>
            </g>

            {checkPop > 0.01 && (
              <g
                transform={`translate(810, 625) scale(${interpolate(checkPop, [0, 1], [0.25, 1.08])})`}
                opacity={Math.min(1, checkPop * 1.6)}
              >
                <circle cx={0} cy={0} r={86} fill="#16A34A" stroke="#FFFFFF" strokeWidth={10} />
                <path d="M -38 4 L -10 34 L 44 -28" fill="none" stroke="#FFFFFF" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            )}

            <line x1={540} y1={0} x2={540} y2={1920} stroke={OUTLINE} strokeWidth={14} />
            <line x1={540} y1={0} x2={540} y2={1920} stroke={PALETTE.cabYellow} strokeWidth={4} />
          </g>
        )}

        <VintageBadge
          text="1952 • CHEEZ WHIZ"
          x={540}
          y={355}
          scale={interpolate(yearPop, [0, 1], [0.4, 1])}
          bg={PALETTE.charcoal}
          border={PALETTE.cabYellow}
          textColor={PALETTE.cabYellow}
          fontSize={44}
        />

        <LowerSubtitleBand id="ph9_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (1740–1920): OUTRO CALL-BACK + SEAMLESS LOOP
// ============================================================================

export const Scene10OutroCallback: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroZoom = interpolate(frame, [0, SCENES.s10.duration - 15], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const patPop = spring({
    frame: Math.max(0, frame - 54),
    fps,
    config: { damping: 11, stiffness: 200, mass: 0.65 },
  });
  const patWave = Math.sin(frame * 0.35) * 16;

  const cabbiePop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 11, stiffness: 200, mass: 0.65 },
  });

  const loopCrossfade = interpolate(
    frame,
    [SCENES.s10.duration - 15, SCENES.s10.duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#7F1D1D", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${heroZoom})`,
          transformOrigin: "50% 54%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="ph10_bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#991B1B" />
              <stop offset="52%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
            <radialGradient id="ph10_heroGlow" cx="50%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.72" />
              <stop offset="52%" stopColor="#FACC15" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#450A0A" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#ph10_bg)" />
          <ellipse cx={540} cy={1035} rx={520} ry={420} fill="url(#ph10_heroGlow)" />
          <rect x={0} y={1135} width={1080} height={785} fill="#451A03" stroke={OUTLINE} strokeWidth={8} />
          <rect x={0} y={1115} width={1080} height={42} fill="#D99B52" stroke={OUTLINE} strokeWidth={7} />

          <SteakSandwich cheeseType="whiz" idPrefix="ph10" x={540} y={1095} scale={1.36} meltProgress={1} />
          <SteamCurls frame={frame} cx={540} baseY={905} spread={190} rise={310} opacityMult={0.92} />

          {/* LEFT BADGE: PAT WAVING */}
          {patPop > 0.01 && (
            <g
              transform={`translate(285, 560) scale(${interpolate(patPop, [0, 1], [0.25, 1])})`}
              opacity={Math.min(1, patPop * 1.6)}
            >
              <circle cx={6} cy={10} r={175} fill="#140904" opacity={0.45} />
              <circle cx={0} cy={0} r={175} fill={PALETTE.cream} stroke={PALETTE.cabYellow} strokeWidth={12} />
              <circle cx={0} cy={0} r={162} fill="none" stroke={OUTLINE} strokeWidth={6} />
              <g transform="translate(0, 34)">
                <path d="M -88 55 L 88 55 L 98 118 L -98 118 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
                <circle cx={0} cy={-16} r={62} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
                <path d="M -66 -60 L -48 -122 L 48 -122 L 66 -60 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} />
                <line x1={-58} y1={-72} x2={58} y2={-72} stroke={PALETTE.brickRed} strokeWidth={9} />
                <circle cx={-20} cy={-24} r={7} fill={OUTLINE} />
                <circle cx={20} cy={-24} r={7} fill={OUTLINE} />
                <path d="M -26 6 Q 0 32, 26 6 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={5} />
                <g transform={`translate(95, 24) rotate(${-15 + patWave})`}>
                  <ellipse cx={0} cy={-18} rx={24} ry={28} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
                </g>
              </g>
              <rect x={-105} y={136} width={210} height={54} rx={16} fill={PALETTE.charcoal} stroke={PALETTE.cabYellow} strokeWidth={5} />
              <text x={0} y={173} textAnchor="middle" fill={PALETTE.cream} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={32}>
                PAT
              </text>
            </g>
          )}

          {/* RIGHT BADGE: CABBIE THUMBS-UP */}
          {cabbiePop > 0.01 && (
            <g
              transform={`translate(795, 560) scale(${interpolate(cabbiePop, [0, 1], [0.25, 1])})`}
              opacity={Math.min(1, cabbiePop * 1.6)}
            >
              <circle cx={6} cy={10} r={175} fill="#140904" opacity={0.45} />
              <circle cx={0} cy={0} r={175} fill={PALETTE.cabYellow} stroke="#FFFFFF" strokeWidth={12} />
              <circle cx={0} cy={0} r={162} fill="none" stroke={OUTLINE} strokeWidth={6} />
              {Array.from({ length: 7 }).map((_, i) => (
                <rect key={i} x={-112 + i * 32} y={92} width={32} height={24} fill={i % 2 === 0 ? "#111827" : "#FFFFFF"} stroke={OUTLINE} strokeWidth={3} />
              ))}
              <g transform="translate(-8, 22)">
                <path d="M -78 48 L 78 48 L 88 94 L -88 94 Z" fill={PALETTE.charcoal} stroke={OUTLINE} strokeWidth={7} />
                <circle cx={0} cy={-16} r={58} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
                <path d="M -64 -42 C -62 -98, 58 -98, 66 -44 L 84 -36 L -64 -42 Z" fill="#374151" stroke={OUTLINE} strokeWidth={6} />
                <circle cx={-18} cy={-20} r={7} fill={OUTLINE} />
                <circle cx={18} cy={-20} r={7} fill={OUTLINE} />
                <path d="M -22 8 Q 0 28, 22 8" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
                <g transform={`translate(90, 12) rotate(${Math.sin(frame * 0.25) * 6})`}>
                  <rect x={-18} y={-14} width={44} height={42} rx={12} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
                  <rect x={-8} y={-48} width={22} height={40} rx={10} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
                </g>
              </g>
              <rect x={-115} y={136} width={230} height={54} rx={16} fill={PALETTE.charcoal} stroke={PALETTE.cabYellow} strokeWidth={5} />
              <text x={0} y={173} textAnchor="middle" fill={PALETTE.cabYellow} fontFamily="'Montserrat', 'Arial Black', sans-serif" fontWeight={900} fontSize={32}>
                CABBIE
              </text>
            </g>
          )}

          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={i} cx={140 + ((i * 94) % 820)} cy={340 + ((i * 112 - frame * 1.6 + 960) % 860)} r={5 + (i % 3) * 2.5} fill="#FEF9C3" opacity={0.68} />
          ))}

          <LowerSubtitleBand id="ph10_sub" />
        </svg>
      </div>

      {loopCrossfade > 0 && (
        <AbsoluteFill style={{ opacity: loopCrossfade }}>
          <Scene01CabHook overrideFrame={0} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
