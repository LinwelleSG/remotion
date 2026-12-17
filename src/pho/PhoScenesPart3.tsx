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
  LowerSubtitleBand,
  NonLaHat,
  PhoCeramicBowl,
  RadialActionBurst,
  SteamCurls,
  VietnamMapCard,
  WavingFlag,
} from "./PhoShared";
import { Scene01ColonialHook } from "./PhoScenesPart1";

// ============================================================================
// SCENE 09 (912–986): "Even the name Phở sparks debate—"
// Dramatic Tilt/Split: Steaming strict Northern Phở Bắc bowl under two rocking
// theatrical golden spotlight cones + animated floating "?" mystery marks
// ============================================================================

export const Scene09NameDebate: React.FC = () => {
  const frame = useCurrentFrame();

  const rock = Math.sin((frame / SCENES.s09.duration) * Math.PI * 2.5 - Math.PI / 2);
  const rotateDeg = interpolate(rock, [-1, 1], [-1.1, 1.1]);

  const leftBeamAngle = 14 + Math.sin(frame * 0.14) * 5;
  const rightBeamAngle = -14 - Math.sin(frame * 0.14) * 5;
  const leftBeamOn = frame >= 3 ? 1 : 0;
  const rightBeamOn = frame >= 15 ? 1 : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#140b06", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(1.08) rotate(${rotateDeg}deg)`,
          transformOrigin: "50% 54%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p9_bg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#140c09" />
              <stop offset="60%" stopColor="#2b1910" />
              <stop offset="100%" stopColor="#120905" />
            </linearGradient>
            <linearGradient id="p9_beam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffe587" stopOpacity="0.62" />
              <stop offset="65%" stopColor="#f7b733" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f7b733" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="p9_table" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#70401e" />
              <stop offset="55%" stopColor="#4a2811" />
              <stop offset="100%" stopColor="#211006" />
            </linearGradient>
          </defs>

          {/* Theatrical Dark Stage Backdrop */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p9_bg)" />

          {/* Rustic Wooden Table */}
          <rect x={0} y={1020} width={1080} height={900} fill="url(#p9_table)" stroke={OUTLINE} strokeWidth={7} />
          {[1120, 1255, 1390].map((ty, i) => (
            <line key={i} x1={0} y1={ty} x2={1080} y2={ty} stroke="#2b1408" strokeWidth={4} opacity={0.6} />
          ))}

          {/* Left Theatrical Golden Spotlight Beam */}
          {leftBeamOn > 0 && (
            <g transform={`translate(80, 40) rotate(${leftBeamAngle - 30})`}>
              <polygon points="-24,0 24,0 280,1450 -140,1450" fill="url(#p9_beam)" />
            </g>
          )}

          {/* Right Theatrical Golden Spotlight Beam */}
          {rightBeamOn > 0 && (
            <g transform={`translate(1000, 40) rotate(${rightBeamAngle + 30})`}>
              <polygon points="-24,0 24,0 140,1450 -280,1450" fill="url(#p9_beam)" />
            </g>
          )}

          {/* Warm Pool of Light on Table under Bowl */}
          <ellipse cx={540} cy={1175} rx={380} ry={95} fill="#ffd966" opacity={0.28} />

          {/* CENTER HERO: Strict Northern Phở Bắc Ceramic Bowl (NO sprouts, NO basil, NO lime) */}
          <PhoCeramicBowl
            frame={frame}
            idPrefix="p9"
            cx={540}
            cy={1025}
            scale={1.06}
            showSouthernHerbs={false}
          />

          {/* Rising Expressive Steam Curls */}
          <SteamCurls frame={frame} cx={540} baseY={875} spread={160} rise={380} opacityMult={0.95} />

          {/* Playful Animated Floating Golden "?" Mystery Debate Marks */}
          {[
            { x: 255, y: 635, delay: 4, size: 112, rot: -14 },
            { x: 825, y: 620, delay: 14, size: 116, rot: 14 },
            { x: 540, y: 470, delay: 22, size: 132, rot: 0 },
          ].map((q, i) => {
            const floatY = Math.sin(frame * 0.16 + i * 1.8) * 16;
            const op = interpolate(frame - q.delay, [0, 10], [0, 0.95], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g
                key={i}
                transform={`translate(${q.x}, ${q.y + floatY}) rotate(${q.rot + Math.sin(frame * 0.12 + i) * 5})`}
                opacity={op}
              >
                <text
                  x={0}
                  y={0}
                  textAnchor="middle"
                  fill="#fbbf24"
                  stroke={OUTLINE}
                  strokeWidth={12}
                  paintOrder="stroke fill"
                  fontFamily="'Montserrat', 'Arial Black', sans-serif"
                  fontWeight={900}
                  fontSize={q.size}
                >
                  ?
                </text>
              </g>
            );
          })}

          <LowerSubtitleBand id="p9_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 10 (986–1088): "borrowed from Cantonese noodles or French pot-au-feu."
// Dual-Focus Pan: Crisp vertical ink split screen — Left Cantonese beef noodle bowl
// -> smooth pan glide -> Right heavy cast-iron French pot-au-feu cocotte
// ============================================================================

export const Scene10OriginSplit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Hold focus left on Cantonese bowl (0-46), then glide right on "or French pot-au-feu" (46-74)
  const panX = interpolate(frame, [46, 74], [48, -48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Animated vertical ink slash drawing top-to-bottom on scene entry
  const slashHeight = interpolate(frame, [0, 12], [0, 1920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Cantonese flag pops in on the LEFT right when "CANTONESE" is spoken (local f22 = global 1008)
  const cantoneseFlagPop =
    frame >= 22
      ? spring({
          frame: frame - 22,
          fps,
          config: { damping: 12, stiffness: 220, mass: 0.55 },
        })
      : 0;

  // French Tricolore flag pops in on the RIGHT right when "FRENCH" is spoken (local f60 = global 1046)
  const franceFlagPop =
    frame >= 60
      ? spring({
          frame: frame - 60,
          fps,
          config: { damping: 12, stiffness: 220, mass: 0.55 },
        })
      : 0;

  const leftActive = frame < 56;
  const rightActive = frame >= 56;
  const bob = Math.sin(frame * 0.2) * 3;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1a110b", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateX(${panX}px) scale(1.12)`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p10_leftWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5e6c4" />
              <stop offset="55%" stopColor="#d9c293" />
              <stop offset="100%" stopColor="#856942" />
            </linearGradient>
            <linearGradient id="p10_rightWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8b882" />
              <stop offset="55%" stopColor="#b87742" />
              <stop offset="100%" stopColor="#5e3618" />
            </linearGradient>
            <linearGradient id="p10_woodTable" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#a36c39" />
              <stop offset="100%" stopColor="#4f2d14" />
            </linearGradient>
          </defs>

          {/* ================= LEFT HALF: CANTONESE NOODLES ================= */}
          <g>
            <rect x={0} y={0} width={540} height={1920} fill="url(#p10_leftWall)" />
            <rect x={0} y={960} width={540} height={960} fill="url(#p10_woodTable)" stroke={OUTLINE} strokeWidth={6} />

            {/* Subtle soft focus dim when right side takes spotlight */}
            <rect x={0} y={0} width={540} height={1920} fill="#120905" opacity={leftActive ? 0 : 0.28} />

            {/* Cantonese Blue-and-White Porcelain Bowl */}
            <g transform={`translate(268, 1020) scale(${leftActive ? 1.03 : 0.98})`}>
              <ellipse cx={0} cy={145} rx={180} ry={34} fill="#211006" opacity={0.4} />
              <path
                d="M -215 -20 C -205 95, -135 148, 0 152 C 135 148, 205 95, 215 -20 Z"
                fill="#f8f5ec"
                stroke={OUTLINE}
                strokeWidth={7}
              />
              {/* Traditional Cantonese floral indigo motifs */}
              <path
                d="M -185 38 Q -120 75, -55 44 T 75 48 T 185 38"
                fill="none"
                stroke="#23488a"
                strokeWidth={9}
                strokeLinecap="round"
              />
              <ellipse cx={0} cy={-20} rx={215} ry={78} fill="#f8f5ec" stroke={OUTLINE} strokeWidth={7} />
              <ellipse cx={0} cy={-14} rx={192} ry={62} fill="#e6ae3c" stroke={OUTLINE} strokeWidth={5} />
              {/* Flat Cantonese Rice Noodles (Fěn / Ho Fun) & Beef */}
              <g transform={`translate(0, ${bob})`}>
                <path d="M -145 -8 Q -65 -38, 15 -8 T 145 -10" fill="none" stroke="#fffef7" strokeWidth={13} strokeLinecap="round" />
                <path d="M -130 12 Q -45 -16, 45 14 T 135 10" fill="none" stroke="#fffef7" strokeWidth={13} strokeLinecap="round" />
                <ellipse cx={-58} cy={-16} rx={48} ry={24} fill="#9e5a3c" stroke={OUTLINE} strokeWidth={5} />
                <ellipse cx={46} cy={-20} rx={46} ry={22} fill="#8c4e32" stroke={OUTLINE} strokeWidth={5} />
                {/* Scallions */}
                <ellipse cx={0} cy={-6} rx={12} ry={7} fill="#4ca83b" stroke={OUTLINE} strokeWidth={3} />
                <ellipse cx={-26} cy={4} rx={11} ry={6} fill="#4ca83b" stroke={OUTLINE} strokeWidth={3} />
                <ellipse cx={28} cy={6} rx={11} ry={6} fill="#4ca83b" stroke={OUTLINE} strokeWidth={3} />
              </g>
            </g>

            {/* Wooden Chopsticks Resting Below Left Bowl */}
            <g transform="translate(260, 1235) rotate(12)">
              <polygon points="-170,-12 165,-4 165,4 -170,4" fill="#6b3e1d" stroke={OUTLINE} strokeWidth={5} />
              <polygon points="-165,12 170,18 170,26 -165,28" fill="#593216" stroke={OUTLINE} strokeWidth={5} />
            </g>

            <SteamCurls frame={frame} cx={268} baseY={900} spread={85} rise={280} opacityMult={0.85} />

            {/* Cantonese Flag (Left) popping in when "CANTONESE" is mentioned */}
            {cantoneseFlagPop > 0.01 && (
              <WavingFlag
                country="cantonese"
                frame={frame}
                idPrefix="p10"
                x={270}
                y={395}
                scale={interpolate(cantoneseFlagPop, [0, 1], [0.35, leftActive ? 1.02 : 0.92])}
                opacity={Math.min(1, cantoneseFlagPop * 1.6) * (leftActive ? 1 : 0.72)}
              />
            )}

            {/* Clean Label Pill: CANTONESE */}
            <g transform={`translate(270, 520) scale(${leftActive ? 1.06 : 0.95})`}>
              <rect
                x={-172}
                y={-42}
                width={344}
                height={84}
                rx={20}
                fill="#1d1109"
                fillOpacity={0.88}
                stroke={leftActive ? "#fbbf24" : "#8c7a66"}
                strokeWidth={6}
              />
              <text
                x={0}
                y={16}
                textAnchor="middle"
                fill={leftActive ? "#fbbf24" : "#e8dfd1"}
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={42}
              >
                CANTONESE
              </text>
            </g>
          </g>

          {/* ================= RIGHT HALF: FRENCH POT-AU-FEU ================= */}
          <g>
            <rect x={540} y={0} width={540} height={1920} fill="url(#p10_rightWall)" />
            <rect x={540} y={960} width={540} height={960} fill="url(#p10_woodTable)" stroke={OUTLINE} strokeWidth={6} />

            {/* Subtle dim until right side activates */}
            <rect x={540} y={0} width={540} height={1920} fill="#120905" opacity={rightActive ? 0 : 0.28} />

            {/* Heavy Cast-Iron French Pot-au-Feu Cocotte */}
            <g transform={`translate(812, 1020) scale(${rightActive ? 1.04 : 0.98})`}>
              <ellipse cx={0} cy={152} rx={192} ry={34} fill="#211006" opacity={0.45} />
              {/* Cast iron side handles */}
              <path d="M -205 0 C -250 -10, -250 56, -198 48" fill="none" stroke="#2c2d30" strokeWidth={18} strokeLinecap="round" />
              <path d="M 205 0 C 250 -10, 250 56, 198 48" fill="none" stroke="#2c2d30" strokeWidth={18} strokeLinecap="round" />
              {/* Heavy black cast-iron pot body */}
              <path
                d="M -208 -22 L -194 118 C -185 156, 185 156, 194 118 L 208 -22 Z"
                fill="#36383d"
                stroke={OUTLINE}
                strokeWidth={8}
              />
              <ellipse cx={0} cy={-22} rx={208} ry={76} fill="#4c4f57" stroke={OUTLINE} strokeWidth={8} />
              {/* Clear golden-amber French beef broth */}
              <ellipse cx={0} cy={-16} rx={184} ry={60} fill="#e6aa38" stroke={OUTLINE} strokeWidth={5} />

              {/* Simmered Beef Chunks, Orange Carrot Rounds & Leek */}
              <g transform={`translate(0, ${-bob})`}>
                {/* Beef chunks */}
                <rect x={-110} y={-44} width={88} height={52} rx={18} fill="#7d442b" stroke={OUTLINE} strokeWidth={5} />
                <rect x={16} y={-48} width={92} height={54} rx={18} fill="#6e3a24" stroke={OUTLINE} strokeWidth={5} />
                <rect x={-42} y={-14} width={84} height={48} rx={16} fill="#8a4d32" stroke={OUTLINE} strokeWidth={5} />
                {/* Bright orange carrot rounds */}
                <ellipse cx={-94} cy={14} rx={26} ry={16} fill="#f27922" stroke={OUTLINE} strokeWidth={4} />
                <ellipse cx={88} cy={10} rx={28} ry={17} fill="#f27922" stroke={OUTLINE} strokeWidth={4} />
                <ellipse cx={16} cy={-44} rx={22} ry={13} fill="#ff8f36" stroke={OUTLINE} strokeWidth={4} />
                {/* Pale leek/turnip rounds */}
                <ellipse cx={-28} cy={-46} rx={24} ry={14} fill="#f2ecd5" stroke={OUTLINE} strokeWidth={4} />
              </g>
            </g>

            {/* Rustic Wooden Soup Ladle Resting Below Right Pot */}
            <g transform="translate(825, 1235) rotate(-14)">
              <rect x={-140} y={-8} width={220} height={18} rx={8} fill="#8a5429" stroke={OUTLINE} strokeWidth={5} />
              <ellipse cx={105} cy={2} rx={48} ry={28} fill="#754520" stroke={OUTLINE} strokeWidth={6} />
            </g>

            <SteamCurls frame={frame} cx={812} baseY={900} spread={85} rise={280} opacityMult={0.85} />

            {/* French Tricolore Flag (Right) popping in when "FRENCH" is mentioned */}
            {franceFlagPop > 0.01 && (
              <WavingFlag
                country="france"
                frame={frame}
                idPrefix="p10"
                x={810}
                y={395}
                scale={interpolate(franceFlagPop, [0, 1], [0.35, rightActive ? 1.02 : 0.92])}
                opacity={Math.min(1, franceFlagPop * 1.6)}
              />
            )}

            {/* Clean Label Pill: POT-AU-FEU */}
            <g transform={`translate(810, 520) scale(${rightActive ? 1.06 : 0.95})`}>
              <rect
                x={-172}
                y={-42}
                width={344}
                height={84}
                rx={20}
                fill="#1d1109"
                fillOpacity={0.88}
                stroke={rightActive ? "#fbbf24" : "#8c7a66"}
                strokeWidth={6}
              />
              <text
                x={0}
                y={16}
                textAnchor="middle"
                fill={rightActive ? "#fbbf24" : "#e8dfd1"}
                fontFamily="'Montserrat', 'Arial Black', sans-serif"
                fontWeight={900}
                fontSize={42}
              >
                POT-AU-FEU
              </text>
            </g>
          </g>

          {/* Crisp Animated Vertical Ink Split Line */}
          <line
            x1={540}
            y1={0}
            x2={540}
            y2={slashHeight}
            stroke={OUTLINE}
            strokeWidth={14}
          />
          <line
            x1={540}
            y1={0}
            x2={540}
            y2={slashHeight}
            stroke="#fff7d6"
            strokeWidth={3}
            opacity={0.7}
          />

          <LowerSubtitleBand id="p10_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 11 (1088–1208): "In 1954, migration carried it south to Saigon,"
// Journey Zoom-Out: Rich amber-coral sunset over palm-lined southern road,
// animated travelers carrying gánh phở toward glowing mid-century Saigon skyline
// ============================================================================

export const Scene11MigrationSouth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, SCENES.s11.duration], [1.12, 1.03], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const panY = interpolate(frame, [0, SCENES.s11.duration], [-24, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  // Walking animation toward glowing Saigon
  const walkStep = Math.sin(frame * 0.28);
  const progressSouth = interpolate(frame, [0, SCENES.s11.duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const travelerScale = interpolate(progressSouth, [0, 1], [1.05, 0.9]);
  const travelerY = interpolate(progressSouth, [0, 1], [1235, 1140]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#542228", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translateY(${panY}px) scale(${scale})`,
          transformOrigin: "50% 52%",
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="p11_sunsetSky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8c354c" />
              <stop offset="36%" stopColor="#e86f51" />
              <stop offset="68%" stopColor="#f7b267" />
              <stop offset="100%" stopColor="#ffe599" />
            </linearGradient>
            <radialGradient id="p11_sun" cx="50%" cy="54%" r="38%">
              <stop offset="0%" stopColor="#fffce0" stopOpacity="0.96" />
              <stop offset="45%" stopColor="#ffd166" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#e86f51" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p11_road" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e0a96d" />
              <stop offset="100%" stopColor="#7a4c2a" />
            </linearGradient>
          </defs>

          {/* Rich Amber & Coral 1954 Sunset Sky */}
          <rect x={0} y={0} width={1080} height={1060} fill="url(#p11_sunsetSky)" />
          <ellipse cx={540} cy={920} rx={560} ry={420} fill="url(#p11_sun)" />
          <circle cx={540} cy={880} r={118} fill="#fff7cc" opacity={0.92} />

          {/* Glowing Mid-Century Saigon Horizon Skyline (Twin Spires of Notre-Dame Cathedral!) */}
          <g fill="#6b3438" stroke={OUTLINE} strokeWidth={4} opacity={0.85}>
            <rect x={280} y={910} width={65} height={70} />
            <rect x={355} y={885} width={85} height={95} />
            {/* Iconic Saigon Notre-Dame Twin Spires */}
            <rect x={475} y={850} width={28} height={130} />
            <polygon points="475,850 489,785 503,850" />
            <rect x={545} y={850} width={28} height={130} />
            <polygon points="545,850 559,785 573,850" />
            <rect x={498} y={890} width={52} height={90} />
            {/* Mid-century Saigon buildings & Ben Thanh dome */}
            <rect x={605} y={895} width={92} height={85} />
            <rect x={715} y={912} width={75} height={68} />
          </g>

          {/* Lush Southern Delta Fields */}
          <rect x={0} y={975} width={1080} height={945} fill="#788c46" stroke={OUTLINE} strokeWidth={6} />

          {/* Perspective Southern Road Leading Into Saigon Glow */}
          <polygon
            points="440,975 640,975 1040,1920 40,1920"
            fill="url(#p11_road)"
            stroke={OUTLINE}
            strokeWidth={6}
          />

          {/* Swaying Southern Coconut Palms Lining the Road */}
          {[
            { x: 120, y: 1120, s: 1.05, flip: 1 },
            { x: 265, y: 1020, s: 0.72, flip: 1 },
            { x: 965, y: 1120, s: 1.05, flip: -1 },
            { x: 815, y: 1020, s: 0.72, flip: -1 },
          ].map((palm, i) => {
            const sway = Math.sin(frame * 0.08 + i) * 5;
            return (
              <g
                key={i}
                transform={`translate(${palm.x}, ${palm.y}) scale(${palm.s * palm.flip}, ${palm.s})`}
              >
                <path
                  d={`M 0 120 Q ${42 + sway} -140, ${88 + sway * 1.4} -390`}
                  fill="none"
                  stroke="#5c3922"
                  strokeWidth={26}
                  strokeLinecap="round"
                />
                <path
                  d={`M 0 120 Q ${42 + sway} -140, ${88 + sway * 1.4} -390`}
                  fill="none"
                  stroke={OUTLINE}
                  strokeWidth={6}
                />
                {/* Palm fronds */}
                <g transform={`translate(${88 + sway * 1.4}, -390)`}>
                  {[-140, -85, -30, 25, 80, 135].map((ang, f) => (
                    <path
                      key={f}
                      d="M 0 0 Q 75 -38, 155 12 Q 72 -6, 0 0 Z"
                      fill="#2e592d"
                      stroke={OUTLINE}
                      strokeWidth={4}
                      transform={`rotate(${ang + sway})`}
                    />
                  ))}
                </g>
              </g>
            );
          })}

          {/* ANIMATED 1954 TRAVELERS CARRYING GÁNH PHỞ SOUTHWARD */}
          <g transform={`translate(540, ${travelerY}) scale(${travelerScale})`}>
            {/* Long sunset shadows stretching backward */}
            <ellipse cx={0} cy={165} rx={240} ry={28} fill="#3d1e12" opacity={0.45} />

            {/* Companion traveler (left) */}
            <g transform={`translate(-165, ${-28 + Math.abs(walkStep) * -6}) scale(0.76)`}>
              <path d="M -42 20 L 42 20 L 52 165 L -52 165 Z" fill="#4f3320" stroke={OUTLINE} strokeWidth={7} />
              <NonLaHat x={0} y={-22} scale={0.82} />
            </g>

            {/* Companion traveler (right) */}
            <g transform={`translate(170, ${-24 + Math.abs(walkStep) * -5}) scale(0.74)`}>
              <path d="M -40 20 L 40 20 L 50 165 L -50 165 Z" fill="#5e3e29" stroke={OUTLINE} strokeWidth={7} />
              <NonLaHat x={0} y={-22} scale={0.8} />
            </g>

            {/* Central Hero Traveler Carrying Swinging Gánh Phở Pole */}
            <g transform={`translate(0, ${Math.abs(walkStep) * -8})`}>
              {/* Striding legs */}
              <line x1={-22} y1={90} x2={-30 + walkStep * 16} y2={175} stroke="#2b1b12" strokeWidth={24} strokeLinecap="round" />
              <line x1={22} y1={90} x2={30 - walkStep * 16} y2={175} stroke="#1f130c" strokeWidth={24} strokeLinecap="round" />

              {/* Indigo Áo Bà Ba tunic */}
              <path d="M -56 -12 L 56 -12 L 68 105 L -68 105 Z" fill="#2c3e5e" stroke={OUTLINE} strokeWidth={7} />

              {/* Swinging Shoulder Pole (Gánh Phở) */}
              <g transform={`rotate(${walkStep * 3.5})`}>
                <path d="M -210 -8 Q 0 -36, 210 -8" fill="none" stroke="#c99747" strokeWidth={18} strokeLinecap="round" />
                <path d="M -210 -8 Q 0 -36, 210 -8" fill="none" stroke={OUTLINE} strokeWidth={5} />
                {/* Left noodle box */}
                <line x1={-165} y1={-12} x2={-185} y2={95} stroke={OUTLINE} strokeWidth={5} />
                <line x1={-165} y1={-12} x2={-120} y2={95} stroke={OUTLINE} strokeWidth={5} />
                <rect x={-196} y={92} width={88} height={95} rx={6} fill="#7a4824" stroke={OUTLINE} strokeWidth={6} />
                {/* Right simmering basket & bowls */}
                <line x1={165} y1={-12} x2={125} y2={95} stroke={OUTLINE} strokeWidth={5} />
                <line x1={165} y1={-12} x2={192} y2={95} stroke={OUTLINE} strokeWidth={5} />
                <path d="M 118 92 L 200 92 L 186 180 L 132 180 Z" fill="#b58340" stroke={OUTLINE} strokeWidth={6} />
              </g>

              {/* Conical Nón Lá seen from rear 3/4 view */}
              <NonLaHat x={0} y={-56} scale={0.96} />
            </g>
          </g>

          {/* Geographically Accurate Vietnam Migration Map (1954 North -> South to Saigon!) */}
          <VietnamMapCard
            mode="migration"
            frame={frame}
            fps={fps}
            x={540}
            y={525}
            scale={0.9}
          />

          <LowerSubtitleBand id="p11_sub" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 12 (1208–1350): "adding fresh herbs—creating Vietnam's national icon."
// Hero Finale Pull-Back: Radiant golden-hour Southern Phở Nam hero bowl with
// dynamically falling Thai basil leaves, crisp bean sprouts, bright lime wedges,
// red chili slices, golden sparkles & seamless 15-frame loop into Scene 01!
// ============================================================================

export const Scene12SaigonFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, SCENES.s12.duration - 15], [1.14, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Vietnam Flag #2 springs in proudly right on "VIETNAM'S NATIONAL ICON." (local f70 = global 1278)
  const vnFinaleFlagPop =
    frame >= 70
      ? spring({
          frame: frame - 70,
          fps,
          config: { damping: 11, stiffness: 200, mass: 0.6 },
        })
      : 0;

  // Seamless 15-frame loop cross-dissolve back into Scene 01
  const loopCrossfade = interpolate(
    frame,
    [SCENES.s12.duration - 15, SCENES.s12.duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  // Dynamic herb cascade progress (0 -> 1 over first 55 frames, then gently floating)
  const cascade = interpolate(frame, [0, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const floatWave = Math.sin(frame * 0.12);

  return (
    <AbsoluteFill style={{ backgroundColor: "#2e180a", overflow: "hidden" }}>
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
            <linearGradient id="p12_goldenBg" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6e3a16" />
              <stop offset="48%" stopColor="#b86b24" />
              <stop offset="100%" stopColor="#3b1d0b" />
            </linearGradient>
            <radialGradient id="p12_heroSun" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="#fff8cc" stopOpacity="0.82" />
              <stop offset="48%" stopColor="#ffd166" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#3b1d0b" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="p12_table" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9c5e2c" />
              <stop offset="52%" stopColor="#6e3d19" />
              <stop offset="100%" stopColor="#2e1708" />
            </linearGradient>
          </defs>

          {/* Warm Golden-Hour Sunlit Backdrop */}
          <rect x={0} y={0} width={1080} height={1920} fill="url(#p12_goldenBg)" />

          {/* Radiant Spinning Anime Hero Rays */}
          <RadialActionBurst
            frame={frame}
            cx={540}
            cy={930}
            color="#ffe587"
            opacity={0.32}
            rays={22}
            speed={0.28}
          />
          <ellipse cx={540} cy={920} rx={540} ry={480} fill="url(#p12_heroSun)" />

          {/* Sunlit Rustic Wooden Table */}
          <rect x={0} y={980} width={1080} height={940} fill="url(#p12_table)" stroke={OUTLINE} strokeWidth={7} />
          {[1090, 1225, 1365].map((ty, i) => (
            <line key={i} x1={0} y1={ty} x2={1080} y2={ty} stroke="#42210b" strokeWidth={4} opacity={0.55} />
          ))}

          {/* Wooden Chopsticks & Ceramic Spoon Resting beside Hero Bowl */}
          <g transform="translate(860, 1230) rotate(-32)">
            <rect x={-165} y={-10} width={330} height={14} rx={6} fill="#5e3418" stroke={OUTLINE} strokeWidth={5} />
            <rect x={-160} y={14} width={330} height={14} rx={6} fill="#4d2912" stroke={OUTLINE} strokeWidth={5} />
          </g>

          {/* HERO SOUTHERN PHỞ NAM CERAMIC BOWL (With Herbs, Sprouts & Chili!) */}
          <PhoCeramicBowl
            frame={frame}
            idPrefix="p12"
            cx={540}
            cy={1010}
            scale={1.15}
            showSouthernHerbs={true}
          />

          {/* DYNAMICALLY FALLING & SPINNING SAIGON HERBS, SPROUTS, LIMES & CHILIES */}
          {/* Fresh Green Thai Basil Leaves (Húng Quế) */}
          {[
            { x: 250, y0: 360, y1: 710, rot: -26, s: 1.25 },
            { x: 350, y0: 320, y1: 630, rot: 18, s: 1.05 },
            { x: 810, y0: 350, y1: 690, rot: 32, s: 1.2 },
            { x: 185, y0: 520, y1: 1185, rot: -42, s: 1.1 },
          ].map((leaf, i) => {
            const y = interpolate(cascade, [0, 1], [leaf.y0, leaf.y1]) + floatWave * (i % 2 === 0 ? 10 : -8);
            const rot = leaf.rot + Math.sin(frame * 0.1 + i) * 8;
            return (
              <g key={`b${i}`} transform={`translate(${leaf.x}, ${y}) rotate(${rot}) scale(${leaf.s})`}>
                <path
                  d="M 0 42 C -40 12, -36 -38, 0 -64 C 36 -38, 40 12, 0 42 Z"
                  fill="#2f9e44"
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <line x1={0} y1={34} x2={0} y2={-48} stroke="#8ce99a" strokeWidth={5} strokeLinecap="round" />
                <line x1={0} y1={4} x2={-18} y2={-14} stroke="#8ce99a" strokeWidth={4} strokeLinecap="round" />
                <line x1={0} y1={-6} x2={18} y2={-24} stroke="#8ce99a" strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          })}

          {/* Bright Fresh Lime Wedges (Chanh) */}
          {[
            { x: 765, y0: 310, y1: 615, rot: -22, s: 1.15 },
            { x: 885, y0: 450, y1: 810, rot: 28, s: 1.05 },
            { x: 190, y0: 660, y1: 1095, rot: 36, s: 1.0 },
          ].map((lime, i) => {
            const y = interpolate(cascade, [0, 1], [lime.y0, lime.y1]) - floatWave * 8;
            return (
              <g key={`l${i}`} transform={`translate(${lime.x}, ${y}) rotate(${lime.rot + frame * 0.25}) scale(${lime.s})`}>
                <path
                  d="M -62 0 A 62 62 0 0 0 62 0 Z"
                  fill="#40c057"
                  stroke={OUTLINE}
                  strokeWidth={6}
                  strokeLinejoin="round"
                />
                <path d="M -48 2 A 48 48 0 0 0 48 2 Z" fill="#d8f5a2" stroke="#2f9e44" strokeWidth={4} />
                <line x1={0} y1={2} x2={-24} y2={36} stroke="#ffffff" strokeWidth={4} />
                <line x1={0} y1={2} x2={0} y2={44} stroke="#ffffff" strokeWidth={4} />
                <line x1={0} y1={2} x2={24} y2={36} stroke="#ffffff" strokeWidth={4} />
              </g>
            );
          })}

          {/* Crisp White Bean Sprouts (Giá Đỗ) Tumbling Around Rim */}
          {[
            { x: 315, y0: 430, y1: 785, rot: -34 },
            { x: 725, y0: 410, y1: 775, rot: 42 },
            { x: 465, y0: 320, y1: 665, rot: -18 },
            { x: 635, y0: 340, y1: 690, rot: 24 },
          ].map((sp, i) => {
            const y = interpolate(cascade, [0, 1], [sp.y0, sp.y1]) + floatWave * 9;
            return (
              <g key={`sp${i}`} transform={`translate(${sp.x}, ${y}) rotate(${sp.rot + frame * 0.3})`}>
                <path
                  d="M -44 12 Q 0 -24, 42 8"
                  fill="none"
                  stroke="#fffef4"
                  strokeWidth={13}
                  strokeLinecap="round"
                />
                <path
                  d="M -44 12 Q 0 -24, 42 8"
                  fill="none"
                  stroke={OUTLINE}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <ellipse cx={44} cy={9} rx={12} ry={9} fill="#f0d975" stroke={OUTLINE} strokeWidth={4} />
              </g>
            );
          })}

          {/* Vibrant Red Chili Slices (Ớt) */}
          {[
            { x: 420, y0: 360, y1: 735, rot: 14 },
            { x: 685, y0: 380, y1: 740, rot: -22 },
            { x: 840, y0: 620, y1: 1120, rot: 18 },
          ].map((ch, i) => {
            const y = interpolate(cascade, [0, 1], [ch.y0, ch.y1]) - floatWave * 7;
            return (
              <g key={`ch${i}`} transform={`translate(${ch.x}, ${y}) rotate(${ch.rot})`}>
                <ellipse cx={0} cy={0} rx={24} ry={15} fill="#e03131" stroke={OUTLINE} strokeWidth={5} />
                <ellipse cx={0} cy={0} rx={12} ry={7} fill="#ff8787" />
                <circle cx={-5} cy={0} r={3} fill="#fff3bf" />
                <circle cx={5} cy={2} r={3} fill="#fff3bf" />
              </g>
            );
          })}

          {/* Rising Golden Bokeh Sparkles & Lush White Steam Curls */}
          {Array.from({ length: 12 }).map((_, i) => (
            <circle
              key={i}
              cx={145 + ((i * 86) % 790)}
              cy={340 + ((i * 115 - frame * 1.6 + 960) % 860)}
              r={5 + (i % 3) * 3}
              fill="#fff7c2"
              opacity={0.68}
            />
          ))}
          <SteamCurls frame={frame} cx={540} baseY={855} spread={185} rise={410} opacityMult={0.95} />

          {/* Vietnam Flag #2 popping in proudly above the hero bowl on "VIETNAM'S NATIONAL ICON." */}
          {vnFinaleFlagPop > 0.01 && (
            <WavingFlag
              country="vietnam"
              frame={frame}
              idPrefix="p12"
              x={540}
              y={415}
              scale={interpolate(vnFinaleFlagPop, [0, 1], [0.3, 1.18])}
              opacity={Math.min(1, vnFinaleFlagPop * 1.6)}
            />
          )}

          <LowerSubtitleBand id="p12_sub" />
        </svg>
      </div>

      {/* Seamless 15-frame loop cross-dissolve back into Scene 01 */}
      {loopCrossfade > 0 && (
        <AbsoluteFill style={{ opacity: loopCrossfade }}>
          <Scene01ColonialHook overrideFrame={0} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
