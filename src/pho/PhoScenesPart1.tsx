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
  PhoCeramicBowl,
  SteamCurls,
  VietnamMapCard,
  WavingFlag,
  WoodEmberFire,
  WorldMapVietnamCard,
} from "./PhoShared";

// ============================================================================
// SCENE 01 (0–133): VIRAL HOOK — "Vietnam's most famous soup started as colonial kitchen scraps."
// Sleek cinematic opening: gentle push-in + live golden broth pour + World Map & Vietnam flag
// + dramatic warm spotlight rack-reveal onto the colonial bone crate on "colonial kitchen scraps."
// ============================================================================

export const Scene01ColonialHook: React.FC<{ overrideFrame?: number }> = ({
  overrideFrame,
}) => {
  const currentFrame = useCurrentFrame();
  const frame = overrideFrame ?? currentFrame;
  const { fps } = useVideoConfig();

  // Smooth cinematic opening settle + subtle documentary push-in on "colonial kitchen scraps."
  const openSettle = interpolate(frame, [0, 32], [1.08, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const revealPush = interpolate(frame, [56, 128], [0, 0.055], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const cameraScale = openSettle + revealPush;

  // Dramatic warm spotlight & subtle rise revealing the colonial bone crate (f52-f108)
  const crateReveal = interpolate(frame, [52, 98], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const crateY = interpolate(crateReveal, [0, 1], [18, 0]);

  // Weighty, realistic settle of top marrow bone onto the scrap pile on "SCRAPS." (no cartoonish bounce)
  const boneSettle = interpolate(frame, [96, 114], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const boneDropY = interpolate(boneSettle, [0, 1], [-72, 0]);
  const boneOpacity = interpolate(frame, [96, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Live ladle tilt & golden broth waterfall animation
  const ladleTilt = -28 + Math.sin(frame * 0.14) * 5;
  const streamWobble = Math.sin(frame * 0.55) * 6;
  const splashPulse = 1 + Math.sin(frame * 0.45) * 0.12;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0d07", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${cameraScale})`,
          transformOrigin: "48% 54%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p1_bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1b0e08" />
              <stop offset="48%" stopColor="#3b1f10" />
              <stop offset="100%" stopColor="#160a05" />
            </linearGradient>
            <radialGradient id="p1_goldAura" cx="50%" cy="56%" r="48%">
              <stop offset="0%" stopColor="#ffdc6b" stopOpacity="0.58" />
              <stop offset="55%" stopColor="#e88a1e" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1a0d07" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="p1_crateSpot" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe082" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#d97a26" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1a0d07" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p1_woodTable" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6b3d1e" />
              <stop offset="45%" stopColor="#4c2811" />
              <stop offset="100%" stopColor="#261207" />
            </linearGradient>
            <linearGradient id="p1_brothStream" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fff7be" stopOpacity="0.96" />
              <stop offset="55%" stopColor="#f7c84d" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#d9911e" stopOpacity="0.82" />
            </linearGradient>
            <linearGradient id="p1_ladleSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f0f4f8" />
              <stop offset="50%" stopColor="#a7b5c4" />
              <stop offset="100%" stopColor="#5e6b78" />
            </linearGradient>
          </defs>

          {/* Moody colonial shadow backdrop */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p1_bg)" />

          {/* World Map with Vietnam Pinned + Waving Vietnam Flag (Upper Safe Zone) */}
          <WorldMapVietnamCard
            frame={frame}
            fps={fps}
            x={395}
            y={425}
            scale={0.96}
          />

          {/* Rustic Wooden Counter Surface */}
          <rect
            x={0}
            y={940}
            width={1080}
            height={980}
            fill="url(#p1_woodTable)"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          {[1040, 1180, 1340].map((ly, i) => (
            <line
              key={i}
              x1={0}
              y1={ly}
              x2={1080}
              y2={ly}
              stroke="#2e1609"
              strokeWidth={4}
              opacity={0.55}
            />
          ))}

          {/* Warm Documentary Spotlight Softly Illuminating Colonial Scrap Crate */}
          <ellipse
            cx={265}
            cy={760}
            rx={310}
            ry={250}
            fill="url(#p1_crateSpot)"
            opacity={crateReveal * 0.9}
          />

          {/* Colonial Wooden Scrap Crate Piled with Beef Marrow Bones (Grounded on Rear Counter) */}
          <g
            transform={`translate(265, ${805 + crateY})`}
            opacity={0.34 + crateReveal * 0.66}
          >
            {/* Crate shadow grounded on wooden counter */}
            <ellipse cx={0} cy={172} rx={235} ry={34} fill="#160a04" opacity={0.55} />

            {/* Back crate rim */}
            <rect
              x={-210}
              y={-72}
              width={420}
              height={170}
              rx={8}
              fill="#4a2915"
              stroke={OUTLINE}
              strokeWidth={7}
            />

            {/* Piled White Beef Marrow Bones */}
            <BeefMarrowBone x={-82} y={-88} rot={-22} scale={0.96} />
            <BeefMarrowBone x={76} y={-96} rot={18} scale={0.92} />
            <BeefMarrowBone x={-12} y={-128} rot={-8} scale={1.04} />
            <BeefMarrowBone x={108} y={-55} rot={35} scale={0.86} />
            <BeefMarrowBone x={-105} y={-48} rot={-36} scale={0.85} />

            {/* Weighty smooth marrow bone settling onto crate on "SCRAPS." */}
            {boneOpacity > 0.01 && (
              <g
                transform={`translate(18, ${-148 + boneDropY})`}
                opacity={boneOpacity}
              >
                <BeefMarrowBone x={0} y={0} rot={12} scale={1.04} />
              </g>
            )}

            {/* Front wooden crate slats */}
            <rect
              x={-215}
              y={-42}
              width={430}
              height={208}
              rx={8}
              fill="#784826"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {[-4, 52, 108].map((sy, i) => (
              <g key={i}>
                <rect
                  x={-210}
                  y={sy}
                  width={420}
                  height={44}
                  fill={i % 2 === 0 ? "#8a542d" : "#6e4020"}
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              </g>
            ))}
            {/* Vertical corner braces */}
            <rect x={-215} y={-42} width={36} height={208} fill="#5e361a" stroke={OUTLINE} strokeWidth={5} />
            <rect x={179} y={-42} width={36} height={208} fill="#5e361a" stroke={OUTLINE} strokeWidth={5} />
          </g>

          {/* Warm golden hero glow behind Phở bowl */}
          <ellipse cx={540} cy={1040} rx={480} ry={390} fill="url(#p1_goldAura)" />

          {/* FOREGROUND HERO: Steaming Northern Phở Bắc Ceramic Bowl */}
          <PhoCeramicBowl
            frame={frame}
            idPrefix="p1"
            cx={565}
            cy={1060}
            scale={1.08}
            showSouthernHerbs={false}
          />

          {/* Dynamic Pouring Crystal-Clear Golden Broth Stream */}
          <path
            d={`M 758 632 C ${712 + streamWobble} 740, ${622 - streamWobble} 840, 568 1020 L 614 1020 C ${652 - streamWobble} 845, ${732 + streamWobble} 740, 782 632 Z`}
            fill="url(#p1_brothStream)"
            stroke={OUTLINE}
            strokeWidth={5}
            strokeLinejoin="round"
          />
          <path
            d={`M 768 648 C ${724 + streamWobble} 750, ${638 - streamWobble} 848, 588 1005`}
            fill="none"
            stroke="#fffdf0"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.8}
          />

          {/* Live Golden Broth Splash Crown & Flying Droplets */}
          <g transform={`translate(590, 1020) scale(${splashPulse})`}>
            <path
              d="M -95 4 C -115 -42, -72 -74, -46 -26 C -26 -88, 12 -92, 22 -30 C 52 -85, 96 -68, 76 -22 C 110 -52, 134 -18, 98 6 C 48 18, -48 18, -95 4 Z"
              fill="#ffea85"
              fillOpacity={0.92}
              stroke={OUTLINE}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            {[
              { x: -120, y: -74, r: 10 },
              { x: -45, y: -118, r: 12 },
              { x: 58, y: -112, r: 11 },
              { x: 126, y: -64, r: 9 },
            ].map((drop, i) => (
              <circle
                key={i}
                cx={drop.x + Math.sin(frame * 0.4 + i) * 8}
                cy={drop.y - ((frame * 5 + i * 18) % 45)}
                r={drop.r}
                fill="#fff5b8"
                stroke={OUTLINE}
                strokeWidth={3.5}
              />
            ))}
          </g>

          {/* Gleaming Metal Ladle Pouring Broth (Upper-Right) */}
          <g transform={`translate(835, 575) rotate(${ladleTilt})`}>
            <path
              d="M 48 -18 L 360 -230 L 382 -198 L 72 16 Z"
              fill="url(#p1_ladleSteel)"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <path
              d="M -95 -10 C -92 78, 84 82, 92 -10 Z"
              fill="url(#p1_ladleSteel)"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <ellipse cx={-2} cy={-10} rx={94} ry={34} fill="#cfd8e3" stroke={OUTLINE} strokeWidth={7} />
            <ellipse cx={-6} cy={-4} rx={78} ry={24} fill="#f2b838" stroke={OUTLINE} strokeWidth={4} />
            <path
              d="M -68 24 Q -10 56, 54 22"
              fill="none"
              stroke="#ffffff"
              strokeWidth={7}
              strokeLinecap="round"
              opacity={0.75}
            />
          </g>

          {/* Animated Rising White Cartoon Steam Curls */}
          <SteamCurls frame={frame} cx={565} baseY={895} spread={175} rise={370} opacityMult={0.95} />

          <LowerSubtitleBand id="p1_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 02 (133–298): "Phở isn't an ancient recipe—it was born around 1900 in Northern Vietnam,"
// Era Reveal Pan: Vertical pan down over misty emerald karsts, golden Red River sunrise,
// village houses, gliding sampans & animated ~1900 stamp
// ============================================================================

export const Scene02NorthernVietnam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panY = interpolate(frame, [0, SCENES.s02.duration], [-40, 40], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const mistDrift = frame * 0.75;
  const boatDrift = frame * 0.55;
  const sunPulse = 1 + Math.sin(frame * 0.08) * 0.04;

  // Era stamp "~1900" pops in right when narrator says "around 1900" (local frame 96)
  const eraPop =
    frame >= 96
      ? spring({
          frame: frame - 96,
          fps,
          config: { damping: 12, stiffness: 180, mass: 0.65 },
        })
      : 0;
  const eraScale = interpolate(eraPop, [0, 1], [0.4, 1]);

  // Vietnam Flag #1 springs in right when narrator says "Northern Vietnam" (local frame 126 = global 259)
  const vnFlagPop =
    frame >= 126
      ? spring({
          frame: frame - 126,
          fps,
          config: { damping: 12, stiffness: 200, mass: 0.6 },
        })
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1d2e26", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${panY}px) scale(1.09)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p2_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f7b267" />
              <stop offset="38%" stopColor="#fde29e" />
              <stop offset="72%" stopColor="#e8e2b8" />
              <stop offset="100%" stopColor="#7fa898" />
            </linearGradient>
            <radialGradient id="p2_sunGlow" cx="56%" cy="29%" r="36%">
              <stop offset="0%" stopColor="#fffce0" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#ffd166" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#f7b267" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p2_river" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5d58c" />
              <stop offset="42%" stopColor="#86b3a6" />
              <stop offset="100%" stopColor="#3c6b63" />
            </linearGradient>
          </defs>

          {/* Golden Sunrise Sky */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p2_sky)" />
          <ellipse cx={600} cy={540} rx={520} ry={420} fill="url(#p2_sunGlow)" />

          {/* Rising Golden Sun */}
          <g transform={`translate(610, 520) scale(${sunPulse})`}>
            <circle cx={0} cy={0} r={96} fill="#fff8cc" stroke="#f7b267" strokeWidth={6} />
            {/* Animated sunbeams */}
            {[-40, -15, 12, 36].map((ang, i) => (
              <polygon
                key={i}
                points="0,0 -45,780 45,780"
                fill="#fff6c2"
                opacity={0.14}
                transform={`rotate(${ang + Math.sin(frame * 0.04 + i) * 2})`}
              />
            ))}
          </g>

          {/* Far Misty Limestone Karst Mountains */}
          <path
            d="M -40 940 Q 80 610, 210 660 Q 320 510, 440 720 Q 560 560, 680 680 Q 810 490, 960 650 L 1140 940 Z"
            fill="#699482"
            stroke={OUTLINE}
            strokeWidth={5}
            opacity={0.78}
          />

          {/* Midground Dramatic Emerald Karst Peaks */}
          <path
            d="M -60 1050 C 20 720, 120 520, 235 510 C 345 505, 410 740, 465 920 C 520 820, 610 770, 675 940 L 675 1120 L -60 1120 Z"
            fill="#477a5c"
            stroke={OUTLINE}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path
            d="M 620 1040 C 710 690, 825 530, 945 545 C 1035 555, 1110 720, 1140 980 L 1140 1120 L 620 1120 Z"
            fill="#3d6b52"
            stroke={OUTLINE}
            strokeWidth={7}
            strokeLinejoin="round"
          />

          {/* Drifting Morning Valley Mist Ribbons */}
          {[0, 1, 2].map((i) => (
            <ellipse
              key={i}
              cx={((220 + i * 390 + mistDrift * (0.7 + i * 0.25)) % 1480) - 200}
              cy={860 + i * 52}
              rx={280 + i * 40}
              ry={44}
              fill="#fff7e2"
              opacity={0.42}
            />
          ))}

          {/* Winding Red River (Sông Hồng) */}
          <path
            d="M 0 1040 L 1080 1040 L 1080 1920 L 0 1920 Z"
            fill="url(#p2_river)"
          />
          {/* Riverbanks curving into perspective */}
          <path
            d="M -40 1020 Q 320 1045, 515 1185 Q 645 1295, 380 1445 Q 160 1545, -40 1520 Z"
            fill="#6c9452"
            stroke={OUTLINE}
            strokeWidth={7}
          />
          <path
            d="M 1120 1015 Q 780 1035, 695 1140 Q 655 1220, 860 1320 Q 1020 1395, 1120 1390 Z"
            fill="#5c8245"
            stroke={OUTLINE}
            strokeWidth={7}
          />

          {/* Traditional Northern Vietnamese Tiled-Roof Village Houses (Left Bank) */}
          <g transform="translate(225, 1145)">
            {/* Main House */}
            <rect x={-110} y={-20} width={220} height={110} fill="#9c6c42" stroke={OUTLINE} strokeWidth={6} />
            <rect x={-70} y={10} width={48} height={80} fill="#4d2e17" stroke={OUTLINE} strokeWidth={5} />
            <rect x={25} y={15} width={54} height={42} fill="#ffe194" stroke={OUTLINE} strokeWidth={5} />
            {/* Curved Red-Brown Clay Tile Roof */}
            <path
              d="M -145 -10 Q 0 -115, 145 -10 L 125 6 L -125 6 Z"
              fill="#a84a2a"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Roof tile ridges */}
            <path d="M -95 -34 Q 0 -62, 95 -34" fill="none" stroke="#702b14" strokeWidth={4} />
          </g>
          {/* Second smaller village hut */}
          <g transform="translate(420, 1195) scale(0.68)">
            <rect x={-90} y={-15} width={180} height={95} fill="#8a5d38" stroke={OUTLINE} strokeWidth={6} />
            <path
              d="M -125 -8 Q 0 -95, 125 -8 Z"
              fill="#964024"
              stroke={OUTLINE}
              strokeWidth={7}
            />
          </g>

          {/* Animated Swaying Bamboo Grove (Left Foreground Edge) */}
          {[32, 84, 138].map((bx, i) => {
            const sway = Math.sin(frame * 0.08 + i) * 6;
            return (
              <g key={i} transform={`translate(${bx}, 1360) rotate(${sway * 0.4})`}>
                <path
                  d={`M 0 0 Q ${sway} -220, ${sway * 1.5} -460`}
                  fill="none"
                  stroke="#3b6e38"
                  strokeWidth={14 - i * 2}
                  strokeLinecap="round"
                />
                <path
                  d={`M 0 0 Q ${sway} -220, ${sway * 1.5} -460`}
                  fill="none"
                  stroke={OUTLINE}
                  strokeWidth={4}
                />
              </g>
            );
          })}

          {/* Animated Wooden Sampan River Boats Gliding on Red River */}
          <g
            transform={`translate(${660 - boatDrift}, ${1355 + Math.sin(frame * 0.14) * 5})`}
          >
            <ellipse cx={0} cy={38} rx={120} ry={16} fill="#2a524b" opacity={0.45} />
            <path
              d="M -115 8 Q 0 54, 115 8 L 88 30 Q 0 54, -88 30 Z"
              fill="#7d4a26"
              stroke={OUTLINE}
              strokeWidth={6}
              strokeLinejoin="round"
            />
            {/* Woven bamboo canopy */}
            <path
              d="M -52 14 C -48 -42, 42 -42, 48 14 Z"
              fill="#cfa665"
              stroke={OUTLINE}
              strokeWidth={5}
            />
          </g>

          {/* Animated Water Shimmer Lines */}
          {[1260, 1340, 1460, 1550].map((wy, i) => (
            <line
              key={i}
              x1={520 + Math.sin(frame * 0.1 + i) * 28}
              y1={wy}
              x2={720 + Math.sin(frame * 0.1 + i) * 28}
              y2={wy}
              stroke="#fff4c4"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.45}
            />
          ))}

          {/* Vietnam Flag #1 popping in proudly on "Northern Vietnam" */}
          {vnFlagPop > 0.01 && (
            <WavingFlag
              country="vietnam"
              frame={frame}
              idPrefix="p2"
              x={540}
              y={355}
              scale={interpolate(vnFlagPop, [0, 1], [0.35, 1.02])}
              opacity={Math.min(1, vnFlagPop * 1.6)}
            />
          )}

          {/* Animated Floating Vintage Era Stamp "~1900" */}
          {eraPop > 0.01 && (
            <g
              transform={`translate(540, 488) scale(${eraScale})`}
              opacity={Math.min(1, eraPop * 1.5)}
            >
              <rect
                x={-165}
                y={-52}
                width={330}
                height={104}
                rx={24}
                fill="#2b160a"
                fillOpacity={0.86}
                stroke="#fbbf24"
                strokeWidth={6}
              />
              <text
                x={0}
                y={22}
                textAnchor="middle"
                fill="#fde68a"
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={62}
                letterSpacing="4"
              >
                ~1900
              </text>
            </g>
          )}

          <LowerSubtitleBand id="p2_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 03 (298–358): "in Nam Dinh and Hanoi."
// Street Life Drift: Horizontal pan left-to-right over dusk Old Quarter shophouses,
// glowing swaying lanterns, locals in áo nâu & nón lá, and steaming gánh phở stall
// ============================================================================

export const Scene03HanoiStreets: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panX = interpolate(frame, [0, SCENES.s03.duration], [-45, 45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const walkCycle = Math.sin(frame * 0.35);

  return (
    <AbsoluteFill style={{ backgroundColor: "#1d1a2e", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${panX}px) scale(1.11)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p3_duskSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1d2647" />
              <stop offset="42%" stopColor="#4f3e5e" />
              <stop offset="75%" stopColor="#d97b4c" />
              <stop offset="100%" stopColor="#f5b864" />
            </linearGradient>
            <radialGradient id="p3_lanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffe885" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#ff922b" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ff922b" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Warm Hanoi Dusk Sky */}
          <rect x={0} y={0} width={1080} height={1300} fill="url(#p3_duskSky)" />

          {/* Cobblestone Old Quarter Street */}
          <rect x={0} y={1180} width={1080} height={740} fill="#4a3931" stroke={OUTLINE} strokeWidth={6} />
          {[1240, 1320, 1410, 1510].map((cy, i) => (
            <line key={i} x1={0} y1={cy} x2={1080} y2={cy} stroke="#2e211c" strokeWidth={4} opacity={0.55} />
          ))}

          {/* Left Ochre-Yellow Colonial Shophouses (Nhà Ống) */}
          <g>
            <polygon
              points="-40,420 320,560 320,1220 -40,1260"
              fill="#d9a54c"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            {/* Curved clay tile awning */}
            <polygon
              points="-40,780 345,840 320,895 -40,850"
              fill="#9e4326"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {/* Dark green louvered wooden shutters */}
            {[
              { x: 45, y: 560, w: 92, h: 165 },
              { x: 185, y: 615, w: 82, h: 150 },
            ].map((win, i) => (
              <g key={i}>
                <rect
                  x={win.x}
                  y={win.y}
                  width={win.w}
                  height={win.h}
                  fill="#ffe394"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                <rect
                  x={win.x - 24}
                  y={win.y}
                  width={26}
                  height={win.h}
                  fill="#2f5c41"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
                <rect
                  x={win.x + win.w - 2}
                  y={win.y}
                  width={26}
                  height={win.h}
                  fill="#2f5c41"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              </g>
            ))}
          </g>

          {/* Right Ochre-Yellow Colonial Shophouses */}
          <g>
            <polygon
              points="1120,400 755,560 755,1220 1120,1260"
              fill="#cfa048"
              stroke={OUTLINE}
              strokeWidth={7}
              strokeLinejoin="round"
            />
            <polygon
              points="1120,780 730,840 755,895 1120,850"
              fill="#8f3a1f"
              stroke={OUTLINE}
              strokeWidth={7}
            />
            {[
              { x: 815, y: 605, w: 84, h: 150 },
              { x: 945, y: 550, w: 92, h: 165 },
            ].map((win, i) => (
              <g key={i}>
                <rect
                  x={win.x}
                  y={win.y}
                  width={win.w}
                  height={win.h}
                  fill="#ffd97d"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                <rect
                  x={win.x - 22}
                  y={win.y}
                  width={24}
                  height={win.h}
                  fill="#2a523b"
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
              </g>
            ))}
          </g>

          {/* Distant Hanoi Alley Buildings */}
          <rect x={355} y={760} width={175} height={430} fill="#b88946" stroke={OUTLINE} strokeWidth={6} />
          <rect x={530} y={790} width={190} height={400} fill="#a3763b" stroke={OUTLINE} strokeWidth={6} />

          {/* Glowing Swaying Street Lanterns Overhead */}
          <path d="M 0 495 Q 540 620, 1080 495" fill="none" stroke={OUTLINE} strokeWidth={5} />
          {[
            { x: 240, y: 555 },
            { x: 440, y: 582 },
            { x: 645, y: 582 },
            { x: 845, y: 555 },
          ].map((l, i) => {
            const swing = Math.sin(frame * 0.12 + i * 1.4) * 7;
            return (
              <g key={i} transform={`translate(${l.x}, ${l.y}) rotate(${swing})`}>
                <circle cx={0} cy={42} r={92} fill="url(#p3_lanternGlow)" />
                <line x1={0} y1={0} x2={0} y2={20} stroke={OUTLINE} strokeWidth={4} />
                <ellipse
                  cx={0}
                  cy={44}
                  rx={24}
                  ry={30}
                  fill={i % 2 === 0 ? "#ff8c24" : "#e84a27"}
                  stroke={OUTLINE}
                  strokeWidth={5}
                />
                <ellipse cx={0} cy={44} rx={11} ry={26} fill="#ffe484" opacity={0.75} />
              </g>
            );
          })}

          {/* Walking Locals in Traditional Áo Nâu & Nón Lá */}
          <g transform={`translate(${180 + frame * 1.1}, ${1140 + Math.abs(walkCycle) * -6}) scale(0.75)`}>
            <path d="M -35 20 L 35 20 L 45 145 L -45 145 Z" fill="#4f3320" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={-16} r={28} fill="#d69c6e" stroke={OUTLINE} strokeWidth={6} />
            <NonLaHat x={0} y={-44} scale={0.58} />
          </g>
          <g transform={`translate(${895 - frame * 0.9}, ${1145 + Math.abs(walkCycle) * -5}) scale(0.72)`}>
            <path d="M -34 20 L 34 20 L 42 145 L -42 145 Z" fill="#2c3e5e" stroke={OUTLINE} strokeWidth={6} />
            <circle cx={0} cy={-16} r={28} fill="#d69c6e" stroke={OUTLINE} strokeWidth={6} />
            <NonLaHat x={0} y={-44} scale={0.58} />
          </g>

          {/* CENTRAL FOCAL POINT: Mobile Shoulder-Pole Noodle Stall (Gánh Phở) */}
          <g transform="translate(540, 1140)">
            {/* Vendor standing behind gánh phở */}
            <g transform={`translate(0, ${Math.sin(frame * 0.15) * 3})`}>
              <path
                d="M -62 -105 C -58 -150, 58 -150, 62 -105 L 74 45 L -74 45 Z"
                fill="#4a3020"
                stroke={OUTLINE}
                strokeWidth={7}
              />
              <circle cx={0} cy={-168} r={44} fill="#d69c6e" stroke={OUTLINE} strokeWidth={7} />
              <NonLaHat x={0} y={-208} scale={0.86} />
            </g>

            {/* Bamboo Shoulder Pole (Đòn Gánh) */}
            <path
              d="M -225 -95 Q 0 -132, 225 -95"
              fill="none"
              stroke="#c49445"
              strokeWidth={18}
              strokeLinecap="round"
            />
            <path
              d="M -225 -95 Q 0 -132, 225 -95"
              fill="none"
              stroke={OUTLINE}
              strokeWidth={5}
            />

            {/* Hanging Ropes */}
            <line x1={-168} y1={-105} x2={-198} y2={48} stroke={OUTLINE} strokeWidth={5} />
            <line x1={-168} y1={-105} x2={-115} y2={48} stroke={OUTLINE} strokeWidth={5} />
            <line x1={168} y1={-105} x2={115} y2={58} stroke={OUTLINE} strokeWidth={5} />
            <line x1={168} y1={-105} x2={208} y2={58} stroke={OUTLINE} strokeWidth={5} />

            {/* Left End: Traditional Wooden Noodle & Bowl Cabinet */}
            <g transform="translate(-156, 115)">
              <rect x={-78} y={-68} width={156} height={152} rx={8} fill="#7d4a26" stroke={OUTLINE} strokeWidth={7} />
              <rect x={-62} y={-48} width={124} height={46} fill="#3d2210" stroke={OUTLINE} strokeWidth={5} />
              {/* Stacked ceramic bowls inside cabinet */}
              <ellipse cx={-22} cy={-14} rx={22} ry={10} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={4} />
              <ellipse cx={-22} cy={-24} rx={22} ry={10} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={4} />
              <ellipse cx={28} cy={-14} rx={22} ry={10} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={4} />
            </g>

            {/* Right End: Charcoal Brazier & Simmering Golden Broth Pot */}
            <g transform="translate(162, 112)">
              {/* Charcoal stove base */}
              <rect x={-64} y={24} width={128} height={64} rx={10} fill="#52372c" stroke={OUTLINE} strokeWidth={7} />
              <WoodEmberFire frame={frame} cx={0} cy={46} scale={0.34} />
              {/* Metal simmering broth pot */}
              <rect x={-68} y={-52} width={136} height={82} rx={14} fill="#8c9ba8" stroke={OUTLINE} strokeWidth={7} />
              <ellipse cx={0} cy={-52} rx={68} ry={22} fill="#eab342" stroke={OUTLINE} strokeWidth={6} />
            </g>
          </g>

          {/* Rising White Steam from the Gánh Phở Pot */}
          <SteamCurls frame={frame} cx={702} baseY={1080} spread={60} rise={310} opacityMult={0.9} />

          {/* Geographically Accurate Vietnam Map Inset Showing Nam Định & Hanoi Together */}
          <VietnamMapCard
            mode="north"
            frame={frame}
            fps={fps}
            x={540}
            y={540}
            scale={0.94}
          />

          <LowerSubtitleBand id="p3_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 04 (358–518): "Back then, Vietnamese farmers used cattle to plow fields, not fill bowls."
// Slow Pastoral Pull: Sunlit rice paddy, farmer in áo nâu + nón lá, animated striding
// water buffalo pulling wooden plow + comic red X over empty bowl on "not fill bowls."
// ============================================================================

export const Scene04RicePaddy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, SCENES.s04.duration], [1.1, 1.02], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const driftY = interpolate(frame, [0, SCENES.s04.duration], [20, -10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated walking stride for buffalo & farmer
  const stride = Math.sin(frame * 0.24);
  const strideOpp = Math.cos(frame * 0.24);
  const travelX = interpolate(frame, [0, SCENES.s04.duration], [-36, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Animated "NOT FILL BOWLS" visual: food dropping into bowl while red X draws over it (local f112+)
  const nopeAge = frame - 112;
  const nopeSpring =
    nopeAge >= 0
      ? spring({
          frame: nopeAge,
          fps,
          config: { damping: 12, stiffness: 220, mass: 0.6 },
        })
      : 0;
  const nopeScale = nopeAge >= 0 ? interpolate(nopeSpring, [0, 1], [0.55, 1.0]) : 0;
  // Food pieces falling into the bowl across local f112–f136
  const foodDrop = interpolate(nopeAge, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  // Bold red X drawing stroke-by-stroke right over the bowl as food drops in
  const xStroke1 = interpolate(nopeAge, [8, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const xStroke2 = interpolate(nopeAge, [16, 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const xLineLen = 315;

  return (
    <AbsoluteFill style={{ backgroundColor: "#89b86c", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${driftY}px) scale(${scale})`,
          transformOrigin: "50% 54%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p4_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#94d2e6" />
              <stop offset="55%" stopColor="#f5e6b3" />
              <stop offset="100%" stopColor="#fae09e" />
            </linearGradient>
            <linearGradient id="p4_water" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#b5d6c7" />
              <stop offset="50%" stopColor="#8bb8a8" />
              <stop offset="100%" stopColor="#4c7a6b" />
            </linearGradient>
          </defs>

          {/* Golden Daylight Rural Sky */}
          <rect x={0} y={0} width={1080} height={920} fill="url(#p4_sky)" />
          <circle cx={850} cy={360} r={78} fill="#fff9d6" opacity={0.9} />

          {/* Lush Green Terraced Rice Fields & Distant Bamboo */}
          <path
            d="M -20 790 Q 280 710, 560 765 T 1120 735 L 1120 980 L -20 980 Z"
            fill="#6ca349"
            stroke={OUTLINE}
            strokeWidth={6}
          />
          <path
            d="M -20 885 Q 340 830, 680 875 T 1120 855 L 1120 1060 L -20 1060 Z"
            fill="#83bd55"
            stroke={OUTLINE}
            strokeWidth={6}
          />

          {/* Shimmering Flooded Rice Paddy Foreground */}
          <rect x={0} y={960} width={1080} height={960} fill="url(#p4_water)" stroke={OUTLINE} strokeWidth={6} />

          {/* Swaying Young Green Rice Shoot Tufts */}
          {[
            { x: 110, y: 1030 },
            { x: 260, y: 1015 },
            { x: 430, y: 1035 },
            { x: 790, y: 1020 },
            { x: 940, y: 1040 },
            { x: 160, y: 1360 },
            { x: 880, y: 1350 },
          ].map((tuft, i) => {
            const sway = Math.sin(frame * 0.1 + i) * 7;
            return (
              <g key={i} transform={`translate(${tuft.x}, ${tuft.y})`}>
                <path d={`M 0 0 Q ${-14 + sway} -36, ${-24 + sway} -58`} fill="none" stroke="#458a2d" strokeWidth={6} strokeLinecap="round" />
                <path d={`M 0 0 Q ${sway} -44, ${sway} -68`} fill="none" stroke="#5aa83b" strokeWidth={6} strokeLinecap="round" />
                <path d={`M 0 0 Q ${16 + sway} -34, ${26 + sway} -54`} fill="none" stroke="#3c7a26" strokeWidth={6} strokeLinecap="round" />
              </g>
            );
          })}

          {/* ANIMATED FARMER + WOODEN PLOW + WATER BUFFALO GROUP */}
          <g transform={`translate(${travelX}, 0)`}>
            {/* Wooden Plow Dragging Through Shallow Water */}
            <g transform="translate(425, 1185)">
              <path
                d="M -110 -55 L 135 -42 L 75 56 L -75 56 Z"
                fill="none"
                stroke="#6b401f"
                strokeWidth={16}
                strokeLinejoin="round"
              />
              <path
                d="M -110 -55 L 135 -42 L 75 56 L -75 56 Z"
                fill="none"
                stroke={OUTLINE}
                strokeWidth={5}
              />
              {/* Plow handle */}
              <line x1={-110} y1={-55} x2={-165} y2={-148} stroke="#6b401f" strokeWidth={15} strokeLinecap="round" />
              {/* Animated water splash behind plow blade */}
              <path
                d={`M -75 55 Q ${-95 - stride * 12} ${18 + stride * 8}, -130 48 Q -85 68, -40 55 Z`}
                fill="#eef9f5"
                stroke={OUTLINE}
                strokeWidth={4}
              />
            </g>

            {/* Vietnamese Farmer in Dark Brown Áo Nâu & Nón Lá (Left) */}
            <g transform={`translate(230, ${1040 + Math.abs(stride) * -7})`}>
              {/* Striding legs in rolled dark trousers */}
              <line
                x1={-14}
                y1={105}
                x2={-28 + stride * 24}
                y2={215}
                stroke="#3d2415"
                strokeWidth={24}
                strokeLinecap="round"
              />
              <line
                x1={18}
                y1={105}
                x2={26 - stride * 24}
                y2={215}
                stroke="#2e1b0f"
                strokeWidth={24}
                strokeLinecap="round"
              />
              {/* Loose brown áo nâu tunic */}
              <path
                d="M -56 -12 C -54 -56, 54 -56, 56 -12 L 66 118 L -66 118 Z"
                fill="#5c3822"
                stroke={OUTLINE}
                strokeWidth={7}
              />
              {/* Arm gripping plow handle */}
              <path
                d="M 42 8 L 118 32"
                stroke="#5c3822"
                strokeWidth={22}
                strokeLinecap="round"
              />
              <circle cx={120} cy={34} r={14} fill="#c98b5b" stroke={OUTLINE} strokeWidth={5} />
              {/* Head & Nón Lá */}
              <circle cx={4} cy={-78} r={38} fill="#c98b5b" stroke={OUTLINE} strokeWidth={7} />
              <NonLaHat x={4} y={-114} scale={0.78} rot={-5} />
            </g>

            {/* Strong Gray Water Buffalo (Trâu) Striding Right */}
            <g transform={`translate(665, ${1095 + Math.abs(strideOpp) * -6})`}>
              {/* Water reflection shadow */}
              <ellipse cx={0} cy={175} rx={195} ry={34} fill="#2e594d" opacity={0.45} />

              {/* Animated Legs */}
              <line x1={-110} y1={55} x2={-115 - stride * 28} y2={168} stroke="#4e5861" strokeWidth={30} strokeLinecap="round" />
              <line x1={-60} y1={58} x2={-52 + stride * 26} y2={168} stroke="#636e78" strokeWidth={30} strokeLinecap="round" />
              <line x1={65} y1={58} x2={72 - stride * 26} y2={168} stroke="#4e5861" strokeWidth={30} strokeLinecap="round" />
              <line x1={115} y1={52} x2={122 + stride * 28} y2={168} stroke="#636e78" strokeWidth={30} strokeLinecap="round" />

              {/* Swishing Tail */}
              <path
                d={`M -168 -18 Q ${-205 + stride * 12} 28, ${-192 + stride * 18} 76`}
                fill="none"
                stroke={OUTLINE}
                strokeWidth={9}
                strokeLinecap="round"
              />

              {/* Muscular Gray Water Buffalo Body */}
              <path
                d="M -175 -20 C -175 -112, 115 -118, 165 -35 C 192 22, 168 92, 85 95 L -110 92 C -168 88, -182 36, -175 -20 Z"
                fill="#697580"
                stroke={OUTLINE}
                strokeWidth={8}
              />
              {/* Cel shadow belly */}
              <path
                d="M -158 38 C -80 86, 85 88, 152 38 C 145 86, 72 95, -105 92 C -148 88, -162 66, -158 38 Z"
                fill="#4a545e"
              />

              {/* Wooden Yoke Collar connected to plow */}
              <path
                d="M 92 -82 L 128 52"
                stroke="#855128"
                strokeWidth={22}
                strokeLinecap="round"
              />
              <line x1={96} y1={-4} x2={-110} y2={48} stroke="#6b401f" strokeWidth={10} />

              {/* Buffalo Head & Iconic Curved Crescent Horns */}
              <g transform={`translate(185, -36) rotate(${stride * 3})`}>
                {/* Wide swept-back dark crescent horns */}
                <path
                  d="M -12 -32 C -58 -108, -145 -88, -125 -22 C -98 -64, -48 -62, -16 -18 Z"
                  fill="#2f3338"
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <path
                  d="M 18 -34 C 72 -106, 138 -74, 110 -12 C 92 -56, 48 -56, 14 -18 Z"
                  fill="#2f3338"
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                {/* Head & broad muzzle */}
                <path
                  d="M -42 -42 C -12 -64, 52 -54, 72 -6 C 88 28, 64 68, 22 68 C -24 68, -56 26, -42 -42 Z"
                  fill="#697580"
                  stroke={OUTLINE}
                  strokeWidth={7}
                />
                <ellipse cx={36} cy={42} rx={30} ry={20} fill="#4a545e" stroke={OUTLINE} strokeWidth={5} />
                <circle cx={14} cy={-8} r={8} fill={OUTLINE} />
                <circle cx={17} cy={-11} r={2.5} fill="#ffffff" />
              </g>

              {/* Water ripple rings around hooves */}
              <ellipse cx={-85} cy={170} rx={58 + stride * 10} ry={12} fill="none" stroke="#e6faf2" strokeWidth={4} opacity={0.7} />
              <ellipse cx={95} cy={170} rx={58 - stride * 10} ry={12} fill="none" stroke="#e6faf2" strokeWidth={4} opacity={0.7} />
            </g>
          </g>

          {/* Large Animated "NOT FILL BOWLS": Food Dropping Into Bowl + Red X Drawing Over It */}
          {nopeScale > 0 && (
            <g
              transform={`translate(540, 515) scale(${nopeScale})`}
              opacity={Math.min(1, nopeSpring * 1.5)}
            >
              {/* Soft shadow & Large Circular Medallion */}
              <circle cx={8} cy={12} r={190} fill="#140904" opacity={0.4} />
              <circle
                cx={0}
                cy={0}
                r={190}
                fill="#24130a"
                fillOpacity={0.9}
                stroke="#ff4d4d"
                strokeWidth={10}
              />

              {/* Large Vietnamese Ceramic Soup Bowl (Lower Half of Medallion) */}
              <g transform="translate(0, 62)">
                {/* Bowl body */}
                <path
                  d="M -126 -14 C -118 58, -74 84, 0 88 C 74 84, 118 58, 126 -14 Z"
                  fill="#f7f2e4"
                  stroke={OUTLINE}
                  strokeWidth={7}
                  strokeLinejoin="round"
                />
                {/* Blue ceramic stripe */}
                <path
                  d="M -108 24 Q -52 46, 0 28 T 108 24"
                  fill="none"
                  stroke="#2f528f"
                  strokeWidth={7}
                  strokeLinecap="round"
                />
                {/* Bowl Rim & Rising Golden Broth */}
                <ellipse cx={0} cy={-14} rx={126} ry={40} fill="#f7f2e4" stroke={OUTLINE} strokeWidth={7} />
                <ellipse
                  cx={0}
                  cy={-10}
                  rx={108 * interpolate(foodDrop, [0, 1], [0.45, 1])}
                  ry={30 * interpolate(foodDrop, [0, 1], [0.45, 1])}
                  fill="#eab342"
                  stroke={OUTLINE}
                  strokeWidth={4}
                />
              </g>

              {/* Food Actively Falling Into the Bowl (Beef Slices, Noodles & Scallions) */}
              <g>
                {/* Falling Flat White Rice Noodles */}
                <path
                  d={`M -52 ${interpolate(foodDrop, [0, 1], [-128, 36])} Q 0 ${interpolate(foodDrop, [0, 1], [-148, 18])}, 56 ${interpolate(foodDrop, [0, 1], [-122, 40])}`}
                  fill="none"
                  stroke="#fffef5"
                  strokeWidth={13}
                  strokeLinecap="round"
                />
                <path
                  d={`M -38 ${interpolate(foodDrop, [0, 1], [-102, 48])} Q 8 ${interpolate(foodDrop, [0, 1], [-118, 32])}, 44 ${interpolate(foodDrop, [0, 1], [-98, 50])}`}
                  fill="none"
                  stroke="#fffef5"
                  strokeWidth={11}
                  strokeLinecap="round"
                />

                {/* Falling Beef Slices */}
                <g
                  transform={`translate(-44, ${interpolate(foodDrop, [0, 1], [-115, 34])}) rotate(${interpolate(foodDrop, [0, 1], [-28, -12])})`}
                >
                  <ellipse cx={0} cy={0} rx={42} ry={22} fill="#c94747" stroke={OUTLINE} strokeWidth={5} />
                  <path d="M -22 -4 Q 0 -10, 22 -2" fill="none" stroke="#ffe0d6" strokeWidth={4} strokeLinecap="round" />
                </g>
                <g
                  transform={`translate(46, ${interpolate(foodDrop, [0, 1], [-138, 28])}) rotate(${interpolate(foodDrop, [0, 1], [32, 14])})`}
                >
                  <ellipse cx={0} cy={0} rx={40} ry={21} fill="#a85c42" stroke={OUTLINE} strokeWidth={5} />
                  <path d="M -20 -3 Q 0 -9, 20 -2" fill="none" stroke="#f5cfc2" strokeWidth={4} strokeLinecap="round" />
                </g>
                <g
                  transform={`translate(2, ${interpolate(foodDrop, [0, 1], [-92, 46])}) rotate(${interpolate(foodDrop, [0, 1], [-12, 6])})`}
                >
                  <ellipse cx={0} cy={0} rx={38} ry={20} fill="#d95353" stroke={OUTLINE} strokeWidth={5} />
                </g>

                {/* Falling Green Scallion Rings */}
                {[
                  { x: -18, y0: -148, y1: 18 },
                  { x: 24, y0: -126, y1: 30 },
                  { x: -62, y0: -108, y1: 42 },
                ].map((sc, i) => (
                  <ellipse
                    key={i}
                    cx={sc.x}
                    cy={interpolate(foodDrop, [0, 1], [sc.y0, sc.y1])}
                    rx={10}
                    ry={6}
                    fill="#4ca83b"
                    stroke={OUTLINE}
                    strokeWidth={3}
                  />
                ))}
              </g>

              {/* Animated Bold Red X Dynamically Drawing Stroke-by-Stroke Over the Filling Bowl */}
              {xStroke1 > 0 && (
                <>
                  <line
                    x1={-110}
                    y1={-110}
                    x2={110}
                    y2={110}
                    stroke={OUTLINE}
                    strokeWidth={36}
                    strokeLinecap="round"
                    strokeDasharray={xLineLen}
                    strokeDashoffset={xLineLen * (1 - xStroke1)}
                  />
                  <line
                    x1={-110}
                    y1={-110}
                    x2={110}
                    y2={110}
                    stroke="#ff3b3b"
                    strokeWidth={24}
                    strokeLinecap="round"
                    strokeDasharray={xLineLen}
                    strokeDashoffset={xLineLen * (1 - xStroke1)}
                  />
                </>
              )}
              {xStroke2 > 0 && (
                <>
                  <line
                    x1={110}
                    y1={-110}
                    x2={-110}
                    y2={110}
                    stroke={OUTLINE}
                    strokeWidth={36}
                    strokeLinecap="round"
                    strokeDasharray={xLineLen}
                    strokeDashoffset={xLineLen * (1 - xStroke2)}
                  />
                  <line
                    x1={110}
                    y1={-110}
                    x2={-110}
                    y2={110}
                    stroke="#ff3b3b"
                    strokeWidth={24}
                    strokeLinecap="round"
                    strokeDasharray={xLineLen}
                    strokeDashoffset={xLineLen * (1 - xStroke2)}
                  />
                </>
              )}
            </g>
          )}

          <LowerSubtitleBand id="p4_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
