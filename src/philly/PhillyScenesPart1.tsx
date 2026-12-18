import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  interpolateColors,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { PALETTE, SCENES } from "./timings";
import {
  CartoonHotDog,
  CheckeredTaxi,
  LowerSubtitleBand,
  ShavedRibeyePile,
  SteakSandwich,
  SteamCurls,
  USMapPhillyCard,
  VintageBadge,
} from "./components/SteakSandwich";

const OUTLINE = PALETTE.outline;

// ============================================================================
// SCENE 01 (0–136): THE VIRAL PHILADELPHIA HOOK
// Large US Map pinning Philadelphia + waving US Flag + Scrolling Philadelphia
// Landmarks (City Hall, Independence Hall, Liberty Place, Ben Franklin Bridge,
// Art Museum, South Philly Rowhouses) + Cab Brake-Slam -> Resumes Driving!
// ============================================================================

/** Exact per-frame velocity for Scene 01: fast entry -> sharp brake slam (f8–f22) -> accelerates & cruises! */
const getCabSpeed = (f: number): number => {
  if (f <= 8) return 26;
  if (f <= 16) return interpolate(f, [8, 16], [26, 1.5]);
  if (f <= 23) return 1.2; // brief brake-slam dip/lock
  if (f <= 38) {
    return interpolate(f, [23, 38], [1.2, 20], {
      easing: Easing.out(Easing.cubic),
    });
  }
  return 20; // lively steady cruise through Philadelphia!
};

const getWorldTravel = (frame: number): number => {
  let total = 0;
  const steps = Math.max(0, Math.floor(frame));
  for (let i = 0; i < steps; i++) {
    total += getCabSpeed(i);
  }
  const frac = Math.max(0, frame - steps);
  return total + frac * getCabSpeed(steps);
};

/** Repeating 2,400px Far Skyline Strip of Iconic Philadelphia Landmarks */
const PhillySkylineStrip: React.FC<{ offsetX: number }> = ({ offsetX }) => (
  <g transform={`translate(${offsetX}, 0)`}>
    {/* 1. PHILADELPHIA CITY HALL (Ornate Tower, Clock & William Penn Statue!) */}
    <g transform="translate(210, 0)">
      <rect x={-125} y={760} width={250} height={330} fill="#4A1111" stroke="#2A0707" strokeWidth={5} />
      <rect x={-140} y={744} width={280} height={24} fill="#5C1616" stroke="#2A0707" strokeWidth={4} />
      {/* Center Clock Tower */}
      <rect x={-52} y={585} width={104} height={175} fill="#5C1616" stroke="#2A0707" strokeWidth={5} />
      <rect x={-62} y={575} width={124} height={18} fill="#7F1D1D" stroke="#2A0707" strokeWidth={4} />
      {/* Glowing City Hall Clock Face */}
      <circle cx={0} cy={642} r={26} fill="#FEF3C7" stroke="#2A0707" strokeWidth={4} opacity={0.85} />
      <line x1={0} y1={642} x2={0} y2={624} stroke="#2A0707" strokeWidth={3.5} strokeLinecap="round" />
      <line x1={0} y1={642} x2={13} y2={642} stroke="#2A0707" strokeWidth={3.5} strokeLinecap="round" />
      {/* Tapered Spire */}
      <polygon points="-44,575 44,575 22,505 -22,505" fill="#4A1111" stroke="#2A0707" strokeWidth={4} />
      <polygon points="-20,505 20,505 0,468" fill="#5C1616" stroke="#2A0707" strokeWidth={4} />
      {/* William Penn Statue Silhouette Atop City Hall */}
      <circle cx={0} cy={456} r={7} fill="#FDE68A" opacity={0.85} />
      <rect x={-6} y={462} width={12} height={14} rx={3} fill="#FDE68A" opacity={0.85} />
      <line x1={-12} y1={452} x2={12} y2={452} stroke="#FDE68A" strokeWidth={3} opacity={0.85} />
      {/* Warm Lit Windows */}
      {[-88, -32, 32, 88].map((wx, i) =>
        [800, 855, 910].map((wy, j) => (
          <rect key={`ch_${i}_${j}`} x={wx - 11} y={wy} width={22} height={32} rx={10} fill="#FDE68A" opacity={0.38} />
        ))
      )}
    </g>

    {/* 2. ONE & TWO LIBERTY PLACE (Iconic Stepped Philly Art-Deco Spires!) */}
    <g transform="translate(715, 0)">
      {/* Two Liberty Place (Shorter Twin) */}
      <rect x={45} y={625} width={120} height={465} fill="#3F0E0E" stroke="#2A0707" strokeWidth={5} />
      <polygon points="45,625 165,625 135,565 75,565" fill="#521414" stroke="#2A0707" strokeWidth={4} />
      <line x1={105} y1={565} x2={105} y2={505} stroke="#FDE68A" strokeWidth={5} opacity={0.65} />
      {/* One Liberty Place (Tall Stepped Crown & Spire) */}
      <rect x={-110} y={560} width={145} height={530} fill="#521414" stroke="#2A0707" strokeWidth={5} />
      <polygon points="-110,560 35,560 10,498 -85,498" fill="#691A1A" stroke="#2A0707" strokeWidth={4} />
      <polygon points="-82,498 7,498 -18,448 -57,448" fill="#7F1D1D" stroke="#2A0707" strokeWidth={4} />
      <line x1={-37} y1={448} x2={-37} y2={382} stroke="#FDE68A" strokeWidth={6} opacity={0.75} />
      {/* Horizontal Art-Deco Window Glow Bands */}
      {[590, 640, 690, 740, 790, 840, 890].map((wy, i) => (
        <rect key={`lp_${i}`} x={-90} y={wy} width={105} height={14} rx={3} fill="#FEF08A" opacity={0.32} />
      ))}
    </g>

    {/* 3. BEN FRANKLIN BRIDGE (Twin Suspension Towers & Sweeping Cables!) */}
    <g transform="translate(1285, 0)">
      {/* Bridge Deck */}
      <rect x={-315} y={842} width={630} height={24} fill="#3B0D0D" stroke="#2A0707" strokeWidth={4} />
      {/* Twin Gothic-Steel Suspension Towers */}
      {[-175, 175].map((tx, idx) => (
        <g key={idx} transform={`translate(${tx}, 0)`}>
          <rect x={-26} y={575} width={18} height={515} fill="#5C1616" stroke="#2A0707" strokeWidth={4} />
          <rect x={8} y={575} width={18} height={515} fill="#5C1616" stroke="#2A0707" strokeWidth={4} />
          <rect x={-28} y={605} width={56} height={18} fill="#7F1D1D" stroke="#2A0707" strokeWidth={4} />
          <rect x={-28} y={690} width={56} height={18} fill="#7F1D1D" stroke="#2A0707" strokeWidth={4} />
          <rect x={-28} y={775} width={56} height={18} fill="#7F1D1D" stroke="#2A0707" strokeWidth={4} />
        </g>
      ))}
      {/* Main Catenary Suspension Cables */}
      <path d="M -315 842 Q -245 725, -175 582 Q 0 805, 175 582 Q 245 725, 315 842" fill="none" stroke="#FDE68A" strokeWidth={6} opacity={0.62} />
      {/* Vertical Suspender Cables */}
      {[-130, -85, -40, 5, 50, 95, 135].map((cx, i) => {
        const norm = cx / 175;
        const cableY = 582 + (1 - norm * norm) * 112;
        return (
          <line key={`bf_${i}`} x1={cx} y1={cableY} x2={cx} y2={842} stroke="#FDE68A" strokeWidth={2.5} opacity={0.42} />
        );
      })}
    </g>

    {/* 4. INDEPENDENCE HALL (Historic Red Brick Colonial Hall + White Georgian Steeple!) */}
    <g transform="translate(1845, 0)">
      {/* Side Wings */}
      <rect x={-205} y={825} width={410} height={265} fill="#5C1616" stroke="#2A0707" strokeWidth={5} />
      {/* Main Georgian Hall */}
      <rect x={-120} y={755} width={240} height={335} fill="#7F1D1D" stroke="#2A0707" strokeWidth={5} />
      <polygon points="-132,755 132,755 0,702" fill="#450A0A" stroke="#2A0707" strokeWidth={5} />
      {/* Iconic White Georgian Clocktower & Belfry */}
      <rect x={-40} y={620} width={80} height={105} fill="#7F1D1D" stroke="#2A0707" strokeWidth={5} />
      <rect x={-32} y={548} width={64} height={74} fill="#FEF3C7" stroke="#2A0707" strokeWidth={5} opacity={0.82} />
      <circle cx={0} cy={584} r={16} fill="#FFFFFF" stroke="#2A0707" strokeWidth={3.5} />
      <polygon points="-34,548 34,548 0,468" fill="#FEF3C7" stroke="#2A0707" strokeWidth={5} opacity={0.85} />
      {/* Colonial Arched Windows */}
      {[-84, -36, 36, 84].map((wx, i) => (
        <rect key={`ih_${i}`} x={wx - 12} y={795} width={24} height={42} rx={10} fill="#FEF08A" opacity={0.48} />
      ))}
    </g>

    {/* 5. PHILADELPHIA MUSEUM OF ART (Neoclassical Temple & Iconic Steps!) */}
    <g transform="translate(2250, 0)">
      <rect x={-145} y={785} width={290} height={305} fill="#521414" stroke="#2A0707" strokeWidth={5} />
      <polygon points="-155,785 155,785 0,712" fill="#691A1A" stroke="#2A0707" strokeWidth={5} />
      {/* Classical Columns */}
      {[-108, -64, -22, 22, 64, 108].map((px, i) => (
        <rect key={`pm_${i}`} x={px - 9} y={792} width={18} height={145} fill="#FEF3C7" opacity={0.42} />
      ))}
      {/* Sweeping "Rocky" Steps */}
      {[0, 1, 2, 3].map((st) => (
        <rect key={`st_${st}`} x={-130 - st * 14} y={945 + st * 22} width={260 + st * 28} height={18} fill="#7F1D1D" stroke="#2A0707" strokeWidth={3} />
      ))}
    </g>
  </g>
);

/** Repeating 1,800px Mid-Ground South Philly Brick Rowhouses, Vintage Corner Storefronts & Lampposts */
const PhillyStreetStrip: React.FC<{ offsetX: number }> = ({ offsetX }) => {
  const buildings = [
    { x: 20, w: 195, h: 255, color: "#7C2D12", trim: "#FEF3C7", sign: "SOUTH ST" },
    { x: 225, w: 175, h: 225, color: "#991B1B", trim: "#FDE68A", sign: "" },
    { x: 410, w: 215, h: 270, color: "#6D2816", trim: "#FEF3C7", sign: "PHILLY" },
    { x: 635, w: 170, h: 215, color: "#7F1D1D", trim: "#FDE68A", sign: "" },
    { x: 815, w: 220, h: 260, color: "#881337", trim: "#FEF3C7", sign: "9TH ST" },
    { x: 1045, w: 185, h: 230, color: "#7C2D12", trim: "#FDE68A", sign: "" },
    { x: 1240, w: 205, h: 265, color: "#991B1B", trim: "#FEF3C7", sign: "DELI" },
    { x: 1455, w: 165, h: 220, color: "#6D2816", trim: "#FDE68A", sign: "" },
    { x: 1630, w: 160, h: 245, color: "#7F1D1D", trim: "#FEF3C7", sign: "" },
  ];

  return (
    <g transform={`translate(${offsetX}, 0)`}>
      {buildings.map((b, idx) => {
        const topY = 1072 - b.h;
        return (
          <g key={idx}>
            {/* Rowhouse Brick Body */}
            <rect x={b.x} y={topY} width={b.w} height={b.h} fill={b.color} stroke={OUTLINE} strokeWidth={5} />
            {/* Classic South Philly Cornice */}
            <rect x={b.x - 6} y={topY - 12} width={b.w + 12} height={18} rx={4} fill="#3F110B" stroke={OUTLINE} strokeWidth={4} />
            {/* Warm Lit Rowhouse Windows */}
            {[0.24, 0.56, 0.8].map((rx, wi) =>
              b.w > 180 || wi < 2 ? (
                <React.Fragment key={wi}>
                  <rect x={b.x + b.w * rx - 18} y={topY + 34} width={30} height={44} rx={5} fill="#FEF08A" stroke={OUTLINE} strokeWidth={3.5} opacity={0.82} />
                  <rect x={b.x + b.w * rx - 18} y={topY + 102} width={30} height={44} rx={5} fill="#FDE68A" stroke={OUTLINE} strokeWidth={3.5} opacity={0.62} />
                </React.Fragment>
              ) : null
            )}
            {/* Optional Vintage Street Sign / Marquee */}
            {b.sign && (
              <g transform={`translate(${b.x + b.w / 2}, ${topY + 178})`}>
                <rect x={-62} y={-18} width={124} height={34} rx={8} fill="#1F2937" stroke={PALETTE.cabYellow} strokeWidth={3.5} />
                <text
                  x={0}
                  y={7}
                  textAnchor="middle"
                  fill={PALETTE.cabYellow}
                  fontFamily="'Montserrat', 'Arial Black', sans-serif"
                  fontWeight={900}
                  fontSize={20}
                  letterSpacing="1"
                >
                  {b.sign}
                </text>
              </g>
            )}
          </g>
        );
      })}
      {/* Vintage Cast-Iron Philadelphia Streetlamps */}
      {[180, 620, 1060, 1500].map((lx, i) => (
        <g key={`lamp_${i}`} transform={`translate(${lx}, 915)`}>
          <rect x={-5} y={0} width={10} height={158} fill="#111827" stroke={OUTLINE} strokeWidth={2.5} />
          <circle cx={0} cy={-10} r={18} fill="#FEF9C3" stroke={OUTLINE} strokeWidth={4} />
          <circle cx={0} cy={-10} r={34} fill="#FEF08A" opacity={0.22} />
        </g>
      ))}
    </g>
  );
};

export const Scene01CabHook: React.FC<{ overrideFrame?: number }> = ({
  overrideFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = overrideFrame ?? currentFrame;
  const { fps } = useVideoConfig();

  // Exact physics: fast entry -> sharp brake slam (f8–f22) -> accelerates & keeps driving!
  const speed = getCabSpeed(frame);
  const worldTravel = getWorldTravel(frame);
  const isBraking = frame >= 8 && frame <= 24;
  const wheelsMoving = speed > 2.0;

  // Cab rushes into frame (f0–f18), dips on brake slam, then cruises dynamically in frame!
  const cabEntry = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 14, stiffness: 195, mass: 0.9 },
  });
  const cruiseDrift = frame > 24 ? Math.sin((frame - 24) * 0.085) * 18 : 0;
  const cabX = interpolate(cabEntry, [0, 1], [-420, 345]) + cruiseDrift;

  // Nose dips forward during brake slam (f8–f23), then slightly squats back when accelerating (f24–f38)!
  const brakeDip =
    frame >= 8 && frame <= 23
      ? Math.sin(interpolate(frame, [8, 23], [0, Math.PI])) * 5.6
      : 0;
  const accelSquat =
    frame >= 24 && frame <= 38
      ? -Math.sin(interpolate(frame, [24, 38], [0, Math.PI])) * 2.4
      : 0;
  const cabTilt = brakeDip + accelSquat;

  // Wheel rotation locked 1:1 with road travel so tires lock during brake slam and spin back up smoothly!
  const wheelAngle = worldTravel * 0.92;

  // Parallax offsets synced to exact worldTravel so all iconic Philly landmarks glide past smoothly!
  const farSkylineOffset = -((worldTravel * 0.62) % 2400);
  const midStreetOffset = -((worldTravel * 0.95) % 1800);

  // Brief brake smoke puffs behind rear tire during brake slam
  const smokeProgress = interpolate(frame, [8, 36], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Mouthwatering modern Philly Cheesesteak hook reveal + golden aroma waves (f24+)
  const steakReveal = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.7 },
  });
  const aromaOffset = frame * 4.8;

  // Subtle camera punch-in on cabbie's sniff while cruising (f68+)
  const sniffZoom = interpolate(frame, [68, 130], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  // Speed-line opacity scales directly with true cab velocity (fades during brake slam, returns when cruising!)
  const speedLineOpacity = interpolate(speed, [1.5, 22], [0.02, 0.24], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#1F2937", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${sniffZoom})`,
          transformOrigin: "54% 56%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="ph1_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7F1D1D" />
              <stop offset="48%" stopColor="#B91C1C" />
              <stop offset="100%" stopColor="#450A0A" />
            </linearGradient>
            <radialGradient id="ph1_steakGlow" cx="76%" cy="48%" r="36%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#1F2937" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm Retro Philadelphia Brick-Red Sunset Sky */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#ph1_sky)" />

          {/* FAR PARALLAX LAYER: SCROLLING ICONIC PHILADELPHIA LANDMARKS */}
          {/* (City Hall w/ William Penn, Liberty Place, Ben Franklin Bridge, Independence Hall, Art Museum) */}
          <g opacity={0.82}>
            <PhillySkylineStrip offsetX={farSkylineOffset} />
            <PhillySkylineStrip offsetX={farSkylineOffset + 2400} />
          </g>

          {/* MID PARALLAX LAYER: SCROLLING SOUTH PHILLY ROWHOUSES & STREETLAMPS */}
          <g opacity={0.9}>
            <PhillyStreetStrip offsetX={midStreetOffset} />
            <PhillyStreetStrip offsetX={midStreetOffset + 1800} />
          </g>

          {/* Motion Speed Lines Synced Directly to Cab Velocity */}
          {Array.from({ length: 8 }).map((_, i) => {
            const y = 720 + i * 54;
            const x = ((1200 - worldTravel * (1.1 + (i % 3) * 0.25) + i * 210) % 1400 + 1400) % 1400 - 200;
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x + 150}
                y2={y}
                stroke={i % 2 === 0 ? PALETTE.cream : PALETTE.cabYellow}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={speedLineOpacity}
              />
            );
          })}

          {/* LARGE OBVIOUS US MAP PINNING PHILADELPHIA + WAVING US FLAG */}
          <USMapPhillyCard
            frame={frame}
            fps={fps}
            x={420}
            y={435}
            scale={0.98}
          />

          {/* Charcoal 1930s Philly Asphalt Street & Dashed Road Line Moving 1:1 with Cab! */}
          <rect x={0} y={1085} width={1080} height={835} fill={PALETTE.charcoal} stroke={OUTLINE} strokeWidth={7} />
          <rect x={0} y={1065} width={1080} height={34} fill="#6B7280" stroke={OUTLINE} strokeWidth={5} />
          <line
            x1={-160}
            y1={1265}
            x2={1240}
            y2={1265}
            stroke={PALETTE.cabYellow}
            strokeWidth={14}
            strokeDasharray="90 70"
            strokeDashoffset={worldTravel * 1.15}
            opacity={0.82}
          />

          {/* MOUTH-WATERING MODERN STEAMING PHILLY CHEESESTEAK HOOK (Upper-Right) */}
          <ellipse cx={805} cy={835} rx={320} ry={260} fill="url(#ph1_steakGlow)" opacity={steakReveal} />
          {steakReveal > 0.02 && (
            <g opacity={Math.min(1, steakReveal * 1.5)}>
              {/* Glowing Golden Aroma Waves Pulling the Hungry Cabbie */}
              {[0, 1, 2].map((w) => {
                const y0 = 785 + (w - 1) * 44;
                const waveY = Math.sin(frame * 0.22 + w * 1.6) * 18;
                return (
                  <path
                    key={w}
                    d={`M 655 ${y0} Q 545 ${y0 - 34 + waveY}, 455 ${y0 + 26 - waveY} T ${cabX + 35} ${y0 + 145}`}
                    fill="none"
                    stroke={PALETTE.cabYellow}
                    strokeWidth={9 - w * 2}
                    strokeLinecap="round"
                    strokeDasharray="32 20"
                    strokeDashoffset={-aromaOffset}
                    opacity={0.92}
                  />
                );
              })}

              {/* Actual Mouthwatering Modern Philly Cheesesteak Loaded with Melted Whiz! */}
              <SteakSandwich
                cheeseType="whiz"
                idPrefix="ph1_hero"
                x={805}
                y={840 + Math.sin(frame * 0.14) * 8}
                scale={0.78 * interpolate(steakReveal, [0, 1], [0.4, 1])}
                rot={-8}
                meltProgress={1}
              />
              <SteamCurls frame={frame} cx={805} baseY={745} spread={78} rise={200} opacityMult={0.85} />
            </g>
          )}

          {/* Brake Smoke Puffs Behind Rear Tire During Brake Slam */}
          {frame >= 8 && frame <= 38 && (
            <g opacity={interpolate(smokeProgress, [0, 0.22, 1], [0, 0.92, 0])}>
              {[
                { dx: -190, dy: 82, r: 40 },
                { dx: -245, dy: 58, r: 52 },
                { dx: -290, dy: 76, r: 36 },
              ].map((s, i) => (
                <circle
                  key={i}
                  cx={cabX + s.dx - smokeProgress * 95}
                  cy={1138 + s.dy - smokeProgress * (24 + i * 8)}
                  r={s.r * (0.7 + smokeProgress * 0.55)}
                  fill="#F3F4F6"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              ))}
            </g>
          )}

          {/* Subtle Exhaust Puffs Once Cab Resumes Driving! */}
          {!isBraking && frame > 26 && (
            <g>
              {[0, 1, 2].map((pIdx) => {
                const p = ((frame * 0.08 + pIdx * 0.33) % 1);
                return (
                  <circle
                    key={pIdx}
                    cx={cabX - 282 - p * 115}
                    cy={1184 - p * 22}
                    r={12 + p * 20}
                    fill="#E5E7EB"
                    stroke={OUTLINE}
                    strokeWidth={3.5}
                    opacity={(1 - p) * 0.62}
                  />
                );
              })}
            </g>
          )}

          {/* 1930s Yellow-and-Black Checkered Philadelphia Taxi */}
          <g transform={`rotate(${cabTilt}, ${cabX}, 1210)`}>
            <CheckeredTaxi
              frame={frame}
              x={cabX}
              y={1125}
              scale={1.06}
              showCabbieLeaning={true}
              wheelsMoving={wheelsMoving}
              wheelAngle={wheelAngle}
            />
          </g>

          <LowerSubtitleBand id="ph1_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 02 (136–212): THE PLOT TWIST — ORIGINAL HAD NO CHEESE
// ============================================================================

export const Scene02NoCheese: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dropP = interpolate(frame, [4, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const slamFrame = 36;
  const slamAge = frame - slamFrame;
  const isSlammed = slamAge >= 0;

  const stampSpring = isSlammed
    ? spring({
        frame: slamAge,
        fps,
        config: { damping: 9, stiffness: 280, mass: 0.55 },
      })
    : 0;
  const stampScale = isSlammed ? interpolate(stampSpring, [0, 1], [2.4, 1.0]) : 0;

  const shakeEnv =
    isSlammed && slamAge <= 12
      ? interpolate(slamAge, [0, 12], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const shakeX = Math.sin(slamAge * 3.1) * 18 * shakeEnv;
  const shakeY = Math.cos(slamAge * 3.8) * 14 * shakeEnv;

  const flyP = isSlammed
    ? interpolate(slamAge, [0, 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;
  const sliceX = isSlammed ? interpolate(flyP, [0, 1], [540, 1340]) : 540;
  const sliceY = isSlammed
    ? interpolate(flyP, [0, 1], [770, 560])
    : interpolate(dropP, [0, 1], [190, 770]);
  const sliceRot = isSlammed ? interpolate(flyP, [0, 1], [8, 220]) : -8 + dropP * 16;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FEF3C7", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px) scale(${1.02 + shakeEnv * 0.04})`,
          transformOrigin: "50% 52%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="ph2_bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="65%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#ph2_bg)" />

          {/* Red-and-White Checkered Deli Counter Paper Strip */}
          <g transform="translate(0, 1020)">
            <rect x={0} y={0} width={1080} height={900} fill="#78350F" stroke={OUTLINE} strokeWidth={7} />
            {Array.from({ length: 12 }).map((_, c) =>
              Array.from({ length: 3 }).map((__, r) => (
                <rect
                  key={`${c}_${r}`}
                  x={c * 90}
                  y={r * 90}
                  width={90}
                  height={90}
                  fill={(c + r) % 2 === 0 ? "#FEF3C7" : PALETTE.brickRed}
                  opacity={0.85}
                />
              ))
            )}
          </g>

          {/* HERO CLOSE-UP: ORIGINAL SHAVED-RIBEYE STEAK & ONION ROLL (STRICTLY NO CHEESE!) */}
          <SteakSandwich cheeseType="none" idPrefix="ph2" x={540} y={1095} scale={1.32} />
          <SteamCurls frame={frame} cx={540} baseY={920} spread={175} rise={310} opacityMult={0.85} />

          {/* Bright Yellow Cartoon Cheese Slice Dropping & Getting Knocked Off-Screen */}
          <g transform={`translate(${sliceX}, ${sliceY}) rotate(${sliceRot})`}>
            <rect x={-110} y={-96} width={220} height={192} rx={14} fill={PALETTE.cabYellow} stroke={OUTLINE} strokeWidth={8} />
            <path d="M -76 -58 L -12 -58 M -76 -30 L 38 -30" stroke="#FEF9C3" strokeWidth={12} strokeLinecap="round" />
          </g>

          {/* HEAVY RED RUBBER STAMP: "NO CHEESE" */}
          {isSlammed && (
            <g transform={`translate(540, 680) rotate(-11) scale(${stampScale})`}>
              {shakeEnv > 0.1 && (
                <g stroke={PALETTE.brickRed} strokeWidth={9} strokeLinecap="round" opacity={shakeEnv}>
                  <line x1={-370} y1={-120} x2={-435} y2={-160} />
                  <line x1={370} y1={-120} x2={435} y2={-160} />
                  <line x1={-370} y1={120} x2={-435} y2={160} />
                  <line x1={370} y1={120} x2={435} y2={160} />
                </g>
              )}
              <rect x={-355} y={-105} width={710} height={210} rx={24} fill="#FEF3C7" fillOpacity={0.94} stroke={PALETTE.brickRed} strokeWidth={18} />
              <rect x={-335} y={-85} width={670} height={170} rx={14} fill="none" stroke={PALETTE.brickRed} strokeWidth={6} strokeDasharray="16 10" />
              <text
                x={0}
                y={34}
                textAnchor="middle"
                fill={PALETTE.brickRed}
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={96}
                letterSpacing="4"
              >
                NO CHEESE
              </text>
            </g>
          )}

          <LowerSubtitleBand id="ph2_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (212–400): 1930 SOUTH PHILLY HOT DOG STAND
// ============================================================================

export const Scene03SouthPhilly1930: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgePop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 180, mass: 0.7 },
  });
  const standRise = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.9 },
  });
  const standY = interpolate(standRise, [0, 1], [620, 0]);

  const bobPat = Math.sin(frame * 0.16) * 6;
  const bobHarry = Math.cos(frame * 0.16) * 6;
  const serveWave = Math.sin(frame * 0.22) * 14;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FEF3C7", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph3_sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="52%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ph3_sky)" />
        <circle cx={885} cy={430} r={86} fill="#FFFBEB" opacity={0.85} />

        {/* South Philadelphia Brick Rowhouses */}
        <g>
          {[
            { x: -10, y: 510, w: 290, fill: "#991B1B" },
            { x: 280, y: 470, w: 300, fill: "#B91C1C" },
            { x: 580, y: 500, w: 280, fill: "#991B1B" },
            { x: 860, y: 480, w: 240, fill: "#7F1D1D" },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width={b.w} height={740} fill={b.fill} stroke={OUTLINE} strokeWidth={7} />
              <rect x={b.x - 8} y={b.y - 24} width={b.w + 16} height={32} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={6} />
              {[0, 1].map((col) => (
                <rect key={col} x={b.x + 42 + col * 115} y={b.y + 62} width={68} height={110} rx={6} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={5} />
              ))}
            </g>
          ))}
        </g>

        <rect x={0} y={1220} width={1080} height={700} fill="#374151" stroke={OUTLINE} strokeWidth={7} />

        {/* HOT DOG STAND RISING FROM BOTTOM */}
        <g transform={`translate(0, ${standY})`}>
          <rect x={125} y={760} width={34} height={470} fill="#78350F" stroke={OUTLINE} strokeWidth={7} />
          <rect x={921} y={760} width={34} height={470} fill="#78350F" stroke={OUTLINE} strokeWidth={7} />

          {/* Pat Olivieri */}
          <g transform={`translate(375, ${945 + bobPat})`}>
            <path d="M -88 60 L 88 60 L 104 230 L -104 230 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
            <rect x={-52} y={78} width={104} height={152} fill="#F3F4F6" stroke={OUTLINE} strokeWidth={5} />
            <circle cx={0} cy={-16} r={58} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
            <circle cx={-20} cy={-24} r={7} fill={OUTLINE} />
            <circle cx={20} cy={-24} r={7} fill={OUTLINE} />
            <path d="M -22 6 Q 0 24, 22 6" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M -62 -56 L -44 -116 L 44 -116 L 62 -56 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" />
            <line x1={-56} y1={-68} x2={56} y2={-68} stroke={PALETTE.brickRed} strokeWidth={9} />
            <g transform={`translate(82, ${115 + serveWave * 0.4})`}>
              <CartoonHotDog x={24} y={-10} rot={-12} scale={0.72} />
            </g>
          </g>

          {/* Harry Olivieri */}
          <g transform={`translate(705, ${945 + bobHarry})`}>
            <path d="M -88 60 L 88 60 L 104 230 L -104 230 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
            <rect x={-52} y={78} width={104} height={152} fill="#F3F4F6" stroke={OUTLINE} strokeWidth={5} />
            <circle cx={0} cy={-16} r={58} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
            <circle cx={-20} cy={-24} r={7} fill={OUTLINE} />
            <circle cx={20} cy={-24} r={7} fill={OUTLINE} />
            <path d="M -20 8 Q 0 22, 20 8" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
            <path d="M -62 -56 L -44 -116 L 44 -116 L 62 -56 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} strokeLinejoin="round" />
            <line x1={-56} y1={-68} x2={56} y2={-68} stroke={PALETTE.brickRed} strokeWidth={9} />
            <g transform={`translate(-84, ${115 - serveWave * 0.4})`}>
              <CartoonHotDog x={-24} y={-10} rot={14} scale={0.72} />
            </g>
          </g>

          {/* Stand Front Counter */}
          <rect x={95} y={1130} width={890} height={36} rx={10} fill="#D99B52" stroke={OUTLINE} strokeWidth={7} />
          <rect x={115} y={1166} width={850} height={240} fill={PALETTE.brickRed} stroke={OUTLINE} strokeWidth={8} />
          <rect x={250} y={1205} width={580} height={106} rx={18} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
          <text
            x={540}
            y={1276}
            textAnchor="middle"
            fill={PALETTE.brickRed}
            fontFamily="'Montserrat', 'Arial Black', sans-serif"
            fontWeight={900}
            fontSize={52}
            letterSpacing="2"
          >
            HOT DOGS • 5¢
          </text>

          <rect x={475} y={1048} width={130} height={82} rx={8} fill="#9CA3AF" stroke={OUTLINE} strokeWidth={6} />
          <SteamCurls frame={frame} cx={540} baseY={1035} spread={44} rise={155} opacityMult={0.75} />

          {/* Red-and-White Striped Awning */}
          <g transform="translate(0, 650)">
            {Array.from({ length: 10 }).map((_, i) => {
              const ax = 80 + i * 92;
              return (
                <path
                  key={i}
                  d={`M ${ax} 0 L ${ax + 92} 0 L ${ax + 92} 135 A 46 32 0 0 1 ${ax} 135 Z`}
                  fill={i % 2 === 0 ? PALETTE.brickRed : "#FFFFFF"}
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
              );
            })}
            <rect x={165} y={-78} width={750} height={86} rx={16} fill={PALETTE.charcoal} stroke={PALETTE.cabYellow} strokeWidth={7} />
            <text
              x={540}
              y={-18}
              textAnchor="middle"
              fill={PALETTE.cabYellow}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={44}
              letterSpacing="2"
            >
              OLIVIERI BROS. STAND
            </text>
          </g>
        </g>

        <VintageBadge
          text="1930 • SOUTH PHILLY"
          x={540}
          y={355}
          scale={interpolate(badgePop, [0, 1], [0.4, 1])}
          bg={PALETTE.charcoal}
          border={PALETTE.cabYellow}
          textColor={PALETTE.cream}
          fontSize={44}
        />

        <LowerSubtitleBand id="ph3_sub" />
      </svg>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (400–530): SICK OF HOT DOGS
// ============================================================================

export const Scene04SickOfHotDogs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, SCENES.s04.duration], [1.0, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const stackLayers = [
    { delay: 14, x: -38, y: 1135, rot: -4 },
    { delay: 28, x: 46, y: 1135, rot: 5 },
    { delay: 42, x: -16, y: 1084, rot: 6 },
    { delay: 54, x: 24, y: 1034, rot: -7 },
    { delay: 66, x: 0, y: 984, rot: 3 },
  ];

  const shoveStart = 84;
  const shoveP = interpolate(frame, [shoveStart, shoveStart + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const plateX = interpolate(shoveP, [0, 1], [540, 1380]);
  const plateY = interpolate(shoveP, [0, 0.5, 1], [0, -18, 220]);
  const plateRot = interpolate(shoveP, [0, 1], [0, 38]);

  const armPush = spring({
    frame: Math.max(0, frame - (shoveStart - 4)),
    fps,
    config: { damping: 11, stiffness: 240, mass: 0.6 },
  });
  const armX = frame >= shoveStart - 4 ? interpolate(armPush, [0, 1], [290, 565]) : 290;

  return (
    <AbsoluteFill style={{ backgroundColor: "#374151", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${zoom})`,
          transformOrigin: "50% 48%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="ph4_wall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4B5563" />
              <stop offset="55%" stopColor="#374151" />
              <stop offset="100%" stopColor="#1F2937" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#ph4_wall)" />

          {Array.from({ length: 10 }).map((_, i) => {
            const rx = 85 + ((i * 195) % 940);
            const ry = ((frame * (7 + (i % 3) * 2.5) + i * 185) % 1450) - 120;
            const rrot = -30 + i * 28 + frame * 1.4;
            return (
              <g key={i} opacity={0.28}>
                <CartoonHotDog x={rx} y={ry} rot={rrot} scale={0.78} />
              </g>
            );
          })}

          {/* GROGGY, ANNOYED PAT OLIVIERI */}
          <g transform="translate(500, 740)">
            <path d="M -215 120 L 215 120 L 245 480 L -245 480 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={8} />
            <rect x={-130} y={150} width={260} height={330} fill="#E5E7EB" stroke={OUTLINE} strokeWidth={6} />
            <ellipse cx={0} cy={-40} rx={124} ry={136} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={8} />
            <path d="M -126 -125 L -92 -238 L 92 -238 L 126 -125 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={8} strokeLinejoin="round" />
            <line x1={-114} y1={-148} x2={114} y2={-148} stroke={PALETTE.brickRed} strokeWidth={14} />

            {[-46, 46].map((ex, i) => (
              <g key={i} transform={`translate(${ex}, -52)`}>
                <circle cx={0} cy={0} r={24} fill="#FFFFFF" stroke={OUTLINE} strokeWidth={5} />
                <circle cx={0} cy={6} r={9} fill={OUTLINE} />
                <path d="M -26 -24 L 26 -24 L 26 2 L -26 2 Z" fill="#E0A37E" stroke={OUTLINE} strokeWidth={5} />
                <path d="M -18 28 Q 0 38, 18 28" fill="none" stroke="#9A6244" strokeWidth={5} strokeLinecap="round" />
              </g>
            ))}

            <path d="M -46 38 Q 0 4, 46 38" fill="none" stroke={OUTLINE} strokeWidth={9} strokeLinecap="round" />
            <path
              d="M 135 -125 Q 158 -155, 178 -128 Q 202 -152, 206 -118 Q 222 -96, 188 -92 Q 165 -72, 145 -98 Z"
              fill="#9CA3AF"
              stroke={OUTLINE}
              strokeWidth={5}
              opacity={0.85}
            />
          </g>

          <rect x={0} y={1175} width={1080} height={745} fill="#78350F" stroke={OUTLINE} strokeWidth={8} />
          <rect x={0} y={1155} width={1080} height={42} fill="#D99B52" stroke={OUTLINE} strokeWidth={7} />

          <g>
            <path d={`M 300 940 Q ${(300 + armX) / 2} 1075, ${armX} 1125`} fill="none" stroke={OUTLINE} strokeWidth={68} strokeLinecap="round" />
            <path d={`M 300 940 Q ${(300 + armX) / 2} 1075, ${armX} 1125`} fill="none" stroke="#FFFFFF" strokeWidth={52} strokeLinecap="round" />
            <circle cx={armX} cy={1125} r={34} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
          </g>

          <g transform={`translate(${plateX}, ${plateY}) rotate(${plateRot}, 0, 1165)`}>
            <ellipse cx={0} cy={1172} rx={195} ry={34} fill="#F9FAFB" stroke={OUTLINE} strokeWidth={7} />
            <ellipse cx={0} cy={1166} rx={152} ry={22} fill="#E5E7EB" stroke={OUTLINE} strokeWidth={4} />
            {stackLayers.map((dog, idx) => {
              if (frame < dog.delay) return null;
              const p = spring({
                frame: frame - dog.delay,
                fps,
                config: { damping: 10, stiffness: 200, mass: 0.7 },
              });
              const dropY = interpolate(p, [0, 1], [-180, 0]);
              return (
                <g key={idx} transform={`translate(${dog.x}, ${dog.y + dropY})`}>
                  <CartoonHotDog x={0} y={0} rot={dog.rot} scale={1.12} />
                </g>
              );
            })}
          </g>

          <LowerSubtitleBand id="ph4_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 05 (530–732): THE ACCIDENTAL INVENTION (3 ANIMATED STORY BEATS!)
// Beat 1 (f0–f82): Pat dashes quickly to the nearby Butcher Shop and grabs raw chopped beef!
// Beat 2 (f82–f148): Pat stands over the flat-top griddle, tossing raw red beef + white onions
//                    and cooking it visibly from RAW RED -> SEARED BROWN with two spatulas!
// Beat 3 (f148–f202): Pat's spatula scoops the seared ribeye & onions into an Italian roll (NO CHEESE!)
// ============================================================================

export const Scene05AccidentalInvention: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isButcherPhase = frame < 82;

  // ---------- BEAT 1: PAT DASHES TO NEARBY BUTCHER SHOP (f0–f82) ----------
  const runIn = interpolate(frame, [0, 32], [115, 455], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const runBack = interpolate(frame, [54, 80], [455, 85], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const patRunX = frame < 54 ? runIn : runBack;
  const patFacingRight = frame < 54;
  const isRunning = frame < 32 || frame >= 54;
  const runStep = isRunning ? Math.sin(frame * 0.85) : 0;
  const hasBeefParcel = frame >= 38;

  // ---------- BEAT 2 & 3: PAT COOKS RAW -> COOKED ON FLAT-TOP GRIDDLE -> STUFFS ROLL (f82–f202) ----------
  const gFrame = Math.max(0, frame - 82);

  // Beef drops raw ruby-red onto hot griddle (gFrame 0–16), then cooks smoothly from raw (0) -> seared brown (1) (gFrame 18–62)!
  const beefDrop = spring({
    frame: gFrame,
    fps,
    config: { damping: 12, stiffness: 190, mass: 0.7 },
  });
  const cookProgress = interpolate(gFrame, [16, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const onionColor = interpolateColors(cookProgress, [0, 0.5, 1], ["#FFFFFF", "#FEF3C7", "#FDE68A"]);

  // Pat's chopping & flipping spatula motion while cooking (gFrame 16–64)
  const chopCycle = gFrame >= 14 && gFrame <= 64 ? Math.sin(gFrame * 0.7) : 0;

  // Scoop into Italian roll (gFrame 66–104 -> global f678–f716)
  const scoopP = interpolate(gFrame, [66, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const rollSlide = spring({
    frame: Math.max(0, gFrame - 62),
    fps,
    config: { damping: 13, stiffness: 185, mass: 0.7 },
  });
  const rollY = interpolate(rollSlide, [0, 1], [1560, 1185]);
  const griddlePileOpacity = interpolate(scoopP, [0.42, 0.74], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stuffedRollOpacity = interpolate(scoopP, [0.5, 0.85], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (isButcherPhase) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#FEF3C7", overflow: "hidden" }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="ph5b_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="60%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#ph5b_sky)" />
          {/* Sidewalk */}
          <rect x={0} y={1195} width={1080} height={725} fill="#374151" stroke={OUTLINE} strokeWidth={7} />

          {/* NEARBY 1930s BUTCHER SHOP STOREFRONT (RIGHT SIDE) */}
          <g transform="translate(565, 535)">
            <rect x={0} y={0} width={500} height={665} fill="#991B1B" stroke={OUTLINE} strokeWidth={8} />
            {/* Butcher Shop Signboard */}
            <rect x={28} y={32} width={444} height={96} rx={16} fill={PALETTE.cream} stroke={OUTLINE} strokeWidth={7} />
            <text
              x={250}
              y={96}
              textAnchor="middle"
              fill={PALETTE.brickRed}
              fontFamily="'Montserrat', 'Arial Black', sans-serif"
              fontWeight={900}
              fontSize={52}
              letterSpacing="1.5"
            >
              BUTCHER
            </text>
            {/* Striped Green-and-White Butcher Awning */}
            {Array.from({ length: 6 }).map((_, i) => (
              <path
                key={i}
                d={`M ${15 + i * 78} 144 L ${93 + i * 78} 144 L ${93 + i * 78} 228 A 39 24 0 0 1 ${15 + i * 78} 228 Z`}
                fill={i % 2 === 0 ? "#15803D" : "#FFFFFF"}
                stroke={OUTLINE}
                strokeWidth={6}
              />
            ))}
            {/* Open Butcher Counter Window */}
            <rect x={42} y={248} width={416} height={240} rx={14} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={7} />
            <rect x={22} y={482} width={456} height={34} rx={8} fill="#D99B52" stroke={OUTLINE} strokeWidth={6} />

            {/* Friendly Butcher Inside Window Handing Out Raw Chopped Beef */}
            <g transform="translate(265, 375)">
              <path d="M -72 46 L 72 46 L 82 110 L -82 110 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} />
              <circle cx={0} cy={-14} r={46} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={6} />
              <path d="M -22 -2 Q -11 -10, 0 -4 Q 11 -10, 22 -2" fill="none" stroke="#3D2415" strokeWidth={6} strokeLinecap="round" />
              <path d="M -14 11 Q 0 22, 14 11" fill="none" stroke={OUTLINE} strokeWidth={4.5} strokeLinecap="round" />
              <circle cx={-16} cy={-22} r={6} fill={OUTLINE} />
              <circle cx={16} cy={-22} r={6} fill={OUTLINE} />
              {/* Butcher handing parcel left */}
              <path d="M -68 65 L -162 55" stroke="#FFFFFF" strokeWidth={28} strokeLinecap="round" />
              <circle cx={-168} cy={55} r={18} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={5} />
            </g>
          </g>

          {/* Raw Chopped Red Beef Parcel on Butcher Counter before Pat grabs it */}
          {!hasBeefParcel && (
            <g transform="translate(650, 998)">
              <path d="M -54 16 L 54 16 L 42 -26 L -42 -26 Z" fill="#F9FAFB" stroke={OUTLINE} strokeWidth={5} />
              <path d="M -36 -18 C -24 -42, 24 -42, 36 -18 Z" fill="#C83E3E" stroke={OUTLINE} strokeWidth={5} />
            </g>
          )}

          {/* PAT DASHING QUICKLY TO THE BUTCHER & BACK! */}
          <g transform={`translate(${patRunX}, ${985 + Math.abs(runStep) * -14}) scale(${patFacingRight ? 1 : -1}, 1)`}>
            {/* Speed motion lines behind running Pat */}
            {isRunning && (
              <g stroke={PALETTE.charcoal} strokeWidth={6} strokeLinecap="round" opacity={0.55}>
                <line x1={-110} y1={-15} x2={-195} y2={-15} />
                <line x1={-125} y1={45} x2={-225} y2={45} />
                <line x1={-105} y1={115} x2={-180} y2={115} />
              </g>
            )}
            {/* Animated running legs */}
            <line x1={-16} y1={135} x2={-18 + runStep * 48} y2={232} stroke={PALETTE.charcoal} strokeWidth={28} strokeLinecap="round" />
            <line x1={18} y1={135} x2={22 - runStep * 48} y2={232} stroke="#111827" strokeWidth={28} strokeLinecap="round" />
            {/* Leaning White Apron Body */}
            <g transform={`rotate(${isRunning ? 10 : 0})`}>
              <path d="M -72 24 L 72 24 L 84 150 L -84 150 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
              <circle cx={0} cy={-38} r={52} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={7} />
              <circle cx={18} cy={-44} r={6.5} fill={OUTLINE} />
              <path d="M 4 -18 Q 20 -6, 32 -18" fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
              <path d="M -54 -72 L -38 -126 L 38 -126 L 54 -72 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={6} />
              <line x1={-48} y1={-84} x2={48} y2={-84} stroke={PALETTE.brickRed} strokeWidth={8} />
              {/* Outstretched arm holding raw red chopped beef butcher parcel! */}
              <path d="M 42 52 L 118 46" stroke="#FFFFFF" strokeWidth={30} strokeLinecap="round" />
              <circle cx={124} cy={46} r={18} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={5} />
              {hasBeefParcel && (
                <g transform="translate(148, 28)">
                  <path d="M -54 22 L 54 22 L 42 -22 L -42 -22 Z" fill="#F9FAFB" stroke={OUTLINE} strokeWidth={5} />
                  {/* Visible bright RAW ruby-red shaved beef peeking out of butcher paper! */}
                  <path d="M -38 -14 C -26 -44, 26 -44, 38 -14 Z" fill="#C83E3E" stroke={OUTLINE} strokeWidth={5} />
                  <path d="M -18 -24 Q 0 -32, 18 -22" fill="none" stroke="#FFE4DA" strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
            </g>
          </g>

          <LowerSubtitleBand id="ph5b_sub" />
        </svg>
      </AbsoluteFill>
    );
  }

  // ---------- BEAT 2 & 3: PAT COOKING RAW -> COOKED BEEF ON FLAT-TOP GRIDDLE -> STUFFING ROLL ----------
  return (
    <AbsoluteFill style={{ backgroundColor: "#1F2937", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="ph5_wall" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
          <linearGradient id="ph5_griddle" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4B5563" />
            <stop offset="55%" stopColor="#374151" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
          <radialGradient id="ph5_heatGlow" cx="50%" cy="54%" r="42%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#B91C1C" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1F2937" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#ph5_wall)" />

        {/* PAT STANDING BEHIND THE FLAT-TOP GRIDDLE ACTIVELY COOKING */}
        <g transform="translate(540, 520)">
          <path d="M -155 95 L 155 95 L 175 315 L -175 315 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={8} />
          <rect x={-95} y={118} width={190} height={197} fill="#E5E7EB" stroke={OUTLINE} strokeWidth={5} />
          <circle cx={0} cy={-16} r={86} fill="#F2BFA0" stroke={OUTLINE} strokeWidth={8} />
          <path d="M -90 -76 L -66 -156 L 66 -156 L 90 -76 Z" fill="#FFFFFF" stroke={OUTLINE} strokeWidth={7} />
          <line x1={-82} y1={-90} x2={82} y2={-90} stroke={PALETTE.brickRed} strokeWidth={11} />
          {/* Focused happy eyes looking down at the sizzling griddle */}
          <circle cx={-28} cy={-14} r={8} fill={OUTLINE} />
          <circle cx={28} cy={-14} r={8} fill={OUTLINE} />
          <path d="M -24 22 Q 0 40, 24 22" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
        </g>

        {/* HEAVY FLAT-TOP IRON GRIDDLE SURFACE */}
        <path
          d="M 110 740 L 970 740 L 1040 1320 L 40 1320 Z"
          fill="url(#ph5_griddle)"
          stroke="#9CA3AF"
          strokeWidth={12}
          strokeLinejoin="round"
        />
        <rect x={40} y={1320} width={1000} height={600} fill="#111827" stroke={OUTLINE} strokeWidth={8} />
        <ellipse cx={540} cy={985} rx={420} ry={220} fill="url(#ph5_heatGlow)" />

        {/* SHAVED RIBEYE BEEF VISIBLY COOKING FROM RAW RED -> SEARED BROWN + ONIONS */}
        <g opacity={griddlePileOpacity}>
          <g
            transform={`translate(540, ${975 + interpolate(beefDrop, [0, 1], [-180, 0])}) scale(1.16)`}
            opacity={Math.min(1, beefDrop * 2)}
          >
            <ShavedRibeyePile
              cookProgress={cookProgress}
              frame={gFrame}
              sizzleJitter={2.8}
            />
            {/* Caramelizing White Onions */}
            {[
              { x: -145, y: -22, rot: -20 },
              { x: -58, y: -48, rot: 14 },
              { x: 46, y: -40, rot: -12 },
              { x: 148, y: -16, rot: 22 },
              { x: -82, y: 20, rot: 8 },
              { x: 78, y: 18, rot: -18 },
            ].map((o, i) => (
              <path
                key={i}
                d="M -28 6 Q 0 -18, 28 6"
                fill="none"
                stroke={onionColor}
                strokeWidth={9}
                strokeLinecap="round"
                transform={`translate(${o.x}, ${o.y}) rotate(${o.rot})`}
              />
            ))}
          </g>
        </g>

        {/* Animated Sizzle Sparks & Steam Rising Off Hot Griddle */}
        {gFrame <= 88 && (
          <g>
            {Array.from({ length: 10 }).map((_, i) => {
              const p = ((gFrame * 2.4 + i * 17) % 36) / 36;
              const ang = (i * Math.PI * 2) / 10;
              const r = 100 + p * 165;
              return (
                <circle
                  key={i}
                  cx={540 + Math.cos(ang) * r}
                  cy={965 + Math.sin(ang) * (r * 0.48)}
                  r={6.5 * (1 - p)}
                  fill={i % 2 === 0 ? PALETTE.cabYellow : "#FB923C"}
                  opacity={(1 - p) * 0.9}
                />
              );
            })}
          </g>
        )}

        {/* PAT'S TWO METAL GRIDDLE SPATULAS CHOPPING, FLIPPING & SCOOPING INTO ROLL */}
        <g>
          {/* Left Spatula */}
          <g transform={`translate(${375 + chopCycle * 26}, ${875 - Math.abs(chopCycle) * 28}) rotate(${28 + chopCycle * 14})`}>
            <path d="M -22 -140 L 22 -140 L 28 -30 L -28 -30 Z" fill="#78350F" stroke={OUTLINE} strokeWidth={6} />
            <path d="M -52 -30 L 52 -30 L 62 72 L -62 72 Z" fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} />
          </g>
          {/* Right Spatula (Scoops Beef Into Roll, Then Lifts Cleanly Above!) */}
          <g
            transform={`translate(${gFrame < 66 ? 705 - chopCycle * 26 : interpolate(scoopP, [0, 0.5, 0.72, 1], [690, 565, 585, 705])}, ${gFrame < 66 ? 875 - Math.abs(chopCycle) * 28 : interpolate(scoopP, [0, 0.5, 0.72, 1], [890, 1020, 910, 845])}) rotate(${gFrame < 66 ? -28 - chopCycle * 14 : interpolate(scoopP, [0, 0.55, 1], [-22, -40, -24])})`}
          >
            <path d="M -22 -140 L 22 -140 L 28 -30 L -28 -30 Z" fill="#78350F" stroke={OUTLINE} strokeWidth={6} />
            <path d="M -52 -30 L 52 -30 L 62 72 L -62 72 Z" fill="#D1D5DB" stroke={OUTLINE} strokeWidth={6} />
          </g>
        </g>

        {/* CRUSTY SPLIT ITALIAN ROLL RECEIVING COOKED SHAVED RIBEYE (STRICTLY NO CHEESE!) */}
        {gFrame >= 62 && (
          <g transform={`translate(0, ${rollY - 1185})`}>
            <g opacity={1 - stuffedRollOpacity * 0.85}>
              <ellipse cx={540} cy={1185} rx={265} ry={96} fill="#D99B52" stroke={OUTLINE} strokeWidth={8} />
              <ellipse cx={540} cy={1180} rx={238} ry={62} fill="#FEF3C7" stroke={OUTLINE} strokeWidth={5} />
            </g>
            <g opacity={stuffedRollOpacity}>
              <SteakSandwich cheeseType="none" idPrefix="ph5_roll" x={540} y={1185} scale={1.06} />
            </g>
          </g>
        )}

        <SteamCurls frame={frame} cx={540} baseY={905} spread={175} rise={290} opacityMult={0.85} />

        <LowerSubtitleBand id="ph5_sub" />
      </svg>
    </AbsoluteFill>
  );
};
