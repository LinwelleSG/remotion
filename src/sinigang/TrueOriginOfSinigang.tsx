import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BangusFishIcon,
  CaptionSegment,
  EditorialCaptions,
  EditorialGrain,
  FONT_SANS,
  FONT_SERIF,
  PalayokPot,
  PhilippineFlag,
  PorkBellyIcon,
  SINIGANG_PALETTE,
  Scene05SouringAgents,
  Scene06DoreenFernandez,
  Scene07SeamlessLoopFinale,
  SinigangBowl,
  useLoadSinigangFonts,
} from "./SinigangScenesPart2";

// ============================================================================
// LOOP TRIM & COMPOSITION CONFIGURATION
// ============================================================================
/**
 * CRITICAL SEAMLESS LOOP TRIM:
 * Sample-accurate inspection of public/sinigang_voiceover.mp3 (raw 65.65s):
 *   - "And that's why" completes cleanly by 64.75s–64.82s (frames 1942.5–1944.6)
 *   - Trailing "S" consonant of "Sinigang" starts at ~64.86s (frame 1945.8)
 */
export const LOOP_TRIM_FRAME = 1943;

export const SINIGANG_VIDEO_CONFIG = {
  id: "sinigang",
  width: 1080,
  height: 1920,
  fps: 30,
  durationInFrames: LOOP_TRIM_FRAME,
} as const;

export const SCENES = {
  s01: { from: 0, duration: 164 }, // 0.00s–5.47s
  s02: { from: 164, duration: 337 }, // 5.47s–16.70s
  s03: { from: 501, duration: 240 }, // 16.70s–24.70s
  s04: { from: 741, duration: 407 }, // 24.70s–38.27s
  s05: { from: 1148, duration: 375 }, // 38.27s–50.77s
  s06: { from: 1523, duration: 231 }, // 50.77s–58.47s
  s07: { from: 1754, duration: LOOP_TRIM_FRAME - 1754 }, // 58.47s–64.77s
} as const;

// ============================================================================
// SUBTLE EDITORIAL SFX CONFIGURATION (public/audio/sinigang-sfx/*.mp3)
// ============================================================================

export interface SfxCue {
  id: string;
  file: string;
  from: number;
  durationInFrames: number;
  volume: number;
}

const SFX_DIR = "audio/sinigang-sfx";

export const SFX_CONFIG: SfxCue[] = [
  // Scene 1: Viral World's #1 Soup Hook (0–164)
  { id: "s1-slot", file: `${SFX_DIR}/slot-tick.mp3`, from: 0, durationInFrames: 18, volume: 0.24 },
  { id: "s1-slam", file: `${SFX_DIR}/sub-bowl-clink.mp3`, from: 15, durationInFrames: 22, volume: 0.32 },
  { id: "s1-stamp", file: `${SFX_DIR}/stamp-thump.mp3`, from: 108, durationInFrames: 12, volume: 0.26 },

  // Scene 2: Linguistic Twist (164–501)
  { id: "s2-whoosh", file: `${SFX_DIR}/paper-whoosh.mp3`, from: 162, durationInFrames: 12, volume: 0.2 },
  { id: "s2-snap", file: `${SFX_DIR}/block-snap.mp3`, from: 262, durationInFrames: 10, volume: 0.28 },
  { id: "s2-ding", file: `${SFX_DIR}/flip-ding.mp3`, from: 458, durationInFrames: 24, volume: 0.24 },

  // Scene 3: Warm Island Nation & Palayok (501–741)
  { id: "s3-whoosh", file: `${SFX_DIR}/paper-whoosh.mp3`, from: 499, durationInFrames: 12, volume: 0.18 },
  { id: "s3-breeze", file: `${SFX_DIR}/breeze-simmer.mp3`, from: 516, durationInFrames: 148, volume: 0.16 },
  { id: "s3-transition", file: `${SFX_DIR}/paper-whoosh.mp3`, from: 728, durationInFrames: 14, volume: 0.2 },

  // Scene 4: Filipino Catching Fresh Fish & Broth Slash (741–1148)
  { id: "s4-slide", file: `${SFX_DIR}/slide-back.mp3`, from: 816, durationInFrames: 14, volume: 0.2 },
  { id: "s4-plop", file: `${SFX_DIR}/water-plop.mp3`, from: 838, durationInFrames: 12, volume: 0.26 },
  { id: "s4-slice", file: `${SFX_DIR}/broth-slice.mp3`, from: 1024, durationInFrames: 20, volume: 0.26 },

  // Scene 5: Regional Cooks & Backyard Souring Agents (1148–1523)
  { id: "s5-tap", file: `${SFX_DIR}/wood-tap.mp3`, from: 1160, durationInFrames: 10, volume: 0.22 },
  { id: "s5-marimba-1", file: `${SFX_DIR}/marimba-1.mp3`, from: 1436, durationInFrames: 16, volume: 0.26 },
  { id: "s5-marimba-2", file: `${SFX_DIR}/marimba-2.mp3`, from: 1462, durationInFrames: 16, volume: 0.26 },
  { id: "s5-marimba-3", file: `${SFX_DIR}/marimba-3.mp3`, from: 1485, durationInFrames: 16, volume: 0.26 },

  // Scene 6: Doreen Fernandez Editorial Tribute & Crown (1523–1754)
  { id: "s6-chord", file: `${SFX_DIR}/warm-chord.mp3`, from: 1525, durationInFrames: 72, volume: 0.2 },
  { id: "s6-crown", file: `${SFX_DIR}/flip-ding.mp3`, from: 1666, durationInFrames: 22, volume: 0.22 },
  { id: "s6-pen", file: `${SFX_DIR}/pen-underline.mp3`, from: 1691, durationInFrames: 18, volume: 0.18 },

  // Scene 7: Island Map Pins -> Seamless Loop (1754–1943)
  { id: "s7-pin-1", file: `${SFX_DIR}/wood-tap.mp3`, from: 1772, durationInFrames: 8, volume: 0.2 },
  { id: "s7-pin-2", file: `${SFX_DIR}/wood-tap.mp3`, from: 1796, durationInFrames: 8, volume: 0.2 },
  { id: "s7-pin-3", file: `${SFX_DIR}/wood-tap.mp3`, from: 1820, durationInFrames: 8, volume: 0.2 },
  { id: "s7-pin-4", file: `${SFX_DIR}/wood-tap.mp3`, from: 1844, durationInFrames: 8, volume: 0.2 },
  {
    id: "s7-riser",
    file: `${SFX_DIR}/loop-riser.mp3`,
    from: LOOP_TRIM_FRAME - 26,
    durationInFrames: 26,
    volume: 0.26,
  },
];

const SfxLayer: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;
  return (
    <>
      {SFX_CONFIG.map((cue) => (
        <Sequence
          key={cue.id}
          from={cue.from}
          durationInFrames={cue.durationInFrames}
          name={`SFX - ${cue.id}`}
        >
          <Audio src={staticFile(cue.file)} volume={cue.volume} />
        </Sequence>
      ))}
    </>
  );
};

// ============================================================================
// WORD-BY-WORD CAPTIONS MATCHED TO public/sinigang_voiceover.mp3
// ============================================================================

export const SINIGANG_CAPTIONS: CaptionSegment[] = [
  {
    startSec: 0.0,
    endSec: 5.2,
    words: ["SINIGANG", "BEAT", "EVERY", "SOUP", "ON", "EARTH", "TO", "RANK", "#1", "IN", "THE", "WORLD", "IN", "2021."],
  },
  {
    startSec: 5.72,
    endSec: 6.88,
    words: ["HERE'S", "THE", "WILD", "PART:"],
  },
  {
    startSec: 7.3,
    endSec: 10.25,
    words: ["SINIGANG", "IS", "ACTUALLY", "A", "PAST-TENSE", "VERB."],
  },
  {
    startSec: 10.52,
    endSec: 13.4,
    words: ["IT", "COMES", "FROM", "SIGANG,", "MEANING", "\"TO", "STEW\"—"],
  },
  {
    startSec: 13.76,
    endSec: 16.42,
    words: ["SO", "THE", "DISH", "IS", "LITERALLY", "CALLED", "\"STEWED.\""],
  },
  {
    startSec: 17.0,
    endSec: 21.52,
    words: ["A", "STEAMING", "BOWL", "OF", "SOUR", "SOUP", "MIGHT", "SOUND", "STRANGE", "FOR", "A", "WARM", "ISLAND", "NATION—"],
  },
  {
    startSec: 21.94,
    endSec: 24.45,
    words: ["UNTIL", "YOU", "SEE", "WHAT", "IT", "ACTUALLY", "DOES."],
  },
  {
    startSec: 24.96,
    endSec: 27.18,
    words: ["BEFORE", "PORK", "BECAME", "THE", "MODERN", "DEFAULT,"],
  },
  {
    startSec: 27.38,
    endSec: 30.22,
    words: ["EVERYDAY", "SINIGANG", "WAS", "BUILT", "AROUND", "FRESH", "FISH."],
  },
  {
    startSec: 30.64,
    endSec: 33.88,
    words: ["THAT", "SHARP,", "TANGY", "BROTH", "WAS", "A", "NATURAL", "FLAVOR", "HACK—"],
  },
  {
    startSec: 34.16,
    endSec: 37.98,
    words: ["CUTTING", "RIGHT", "THROUGH", "ANY", "FISHINESS", "WHILE", "KEEPING", "THE", "MEAL", "LIGHT", "AND", "REFRESHING."],
  },
  {
    startSec: 38.6,
    endSec: 41.38,
    words: ["TODAY,", "TAMARIND", "IS", "THE", "GO-TO", "SOURING", "AGENT."],
  },
  {
    startSec: 41.78,
    endSec: 45.05,
    words: ["BUT", "FOR", "CENTURIES,", "COOKS", "DIDN'T", "FOLLOW", "ONE", "STRICT", "RECIPE—"],
  },
  {
    startSec: 45.42,
    endSec: 47.4,
    words: ["THEY", "USED", "WHATEVER", "GREW", "IN", "THEIR", "BACKYARD,"],
  },
  {
    startSec: 47.66,
    endSec: 50.56,
    words: ["LIKE", "KAMIAS,", "BATUAN,", "OR", "UNRIPE", "MANGO."],
  },
  {
    startSec: 51.05,
    endSec: 55.4,
    words: ["THAT", "ENDLESS", "ADAPTABILITY", "IS", "WHY", "LEGENDARY", "FOOD", "HISTORIAN", "DOREEN", "FERNANDEZ"],
  },
  {
    startSec: 55.42,
    endSec: 58.32,
    words: ["CROWNED", "IT", "THE", "TRUEST", "DISH", "OF", "THE", "PHILIPPINES."],
  },
  {
    startSec: 58.66,
    endSec: 60.36,
    words: ["BECAUSE", "IT", "ISN'T", "JUST", "ONE", "RECIPE—"],
  },
  {
    startSec: 60.7,
    endSec: 63.2,
    words: ["IT'S", "THE", "TASTE", "OF", "WHATEVER", "THE", "ISLANDS", "GIVE", "YOU."],
  },
  {
    startSec: 63.72,
    endSec: 64.76,
    words: ["AND", "THAT'S", "WHY—"],
  },
];

// ============================================================================
// SCENE 1 (0–164): THE VIRAL HOOK
// Slot-machine leaderboard blur -> #1 SINIGANG + PHILIPPINE FLAG #1 +
// AUTHENTIC HAZY-GOLD SINIGANG BOWL + WORLD'S #1 SOUP • 2021 stamp!
// ============================================================================

const OTHER_SOUPS = [
  { rank: "#2", name: "RAMEN", origin: "JAPAN" },
  { rank: "#3", name: "PHỞ", origin: "VIETNAM" },
  { rank: "#4", name: "TOM YUM", origin: "THAILAND" },
  { rank: "#5", name: "BOUILLABAISSE", origin: "FRANCE" },
];

const Scene01ViralHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slotScroll = interpolate(frame, [0, 16], [0, 680], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const cardSlam = spring({
    frame: Math.max(0, frame - 13),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.65 },
  });
  const shakeDecay = frame >= 15 && frame <= 23 ? 1 - (frame - 15) / 8 : 0;
  const shakeX = Math.sin(frame * 3.1) * 18 * shakeDecay;
  const shakeY = Math.cos(frame * 3.7) * 14 * shakeDecay;

  const bowlPop = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.78 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 106),
    fps,
    config: { damping: 12, stiffness: 240, mass: 0.55 },
  });

  const flagPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 13, stiffness: 195, mass: 0.65 },
  });

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.charcoal, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeX}px, ${shakeY}px)`,
        }}
      >
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <radialGradient id="sg1_bg" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="#2E2219" />
              <stop offset="68%" stopColor={SINIGANG_PALETTE.charcoal} />
              <stop offset="100%" stopColor="#0F0B09" />
            </radialGradient>
          </defs>

          <rect x={0} y={0} width={1080} height={1920} fill="url(#sg1_bg)" />

          {/* Rapid Slot-Machine Leaderboard Blur */}
          <g
            transform={`translate(540, ${440 + slotScroll})`}
            opacity={interpolate(frame, [0, 14, 24], [0.95, 0.48, 0.14], { extrapolateRight: "clamp" })}
          >
            {OTHER_SOUPS.map((s, idx) => (
              <g key={s.name} transform={`translate(0, ${idx * 170 - 120})`}>
                <rect x={-370} y={-64} width={740} height={128} rx={22} fill="#2A221C" stroke="#57473C" strokeWidth={4} />
                <text x={-315} y={16} fill={SINIGANG_PALETTE.muted} fontFamily={FONT_SANS} fontWeight={900} fontSize={44}>
                  {s.rank}
                </text>
                <text x={-215} y={16} fill="#C9BEB1" fontFamily={FONT_SANS} fontWeight={900} fontSize={44}>
                  {s.name}
                </text>
                <text x={320} y={12} textAnchor="end" fill="#8B7D70" fontFamily={FONT_SANS} fontWeight={700} fontSize={24} letterSpacing="2">
                  {s.origin}
                </text>
              </g>
            ))}
          </g>

          {frame < 20 &&
            [140, 290, 790, 940].map((lx, i) => (
              <line key={i} x1={lx} y1={0} x2={lx} y2={1920} stroke={SINIGANG_PALETTE.amber} strokeWidth={3} strokeDasharray="110 90" strokeDashoffset={-frame * 58} opacity={0.45} />
            ))}

          {/* Authentic Top-Down Sinigang Bowl — Exact Scene 7 Loop Scale (1.06) */}
          <SinigangBowl
            idPrefix="sg1_bowl"
            frame={frame}
            cx={540}
            cy={980}
            scale={frame < 14 ? 1.06 : interpolate(bowlPop, [0, 1], [1.06, 1.09])}
            showSteam={true}
          />

          {/* Glowing #1 SINIGANG Leaderboard Card */}
          <g transform={`translate(540, ${interpolate(cardSlam, [0, 1], [-180, 405])}) scale(${interpolate(cardSlam, [0, 1], [1.22, 1.0])})`}>
            <rect x={-430} y={-92} width={860} height={184} rx={30} fill={SINIGANG_PALETTE.amber} opacity={0.22} />
            <rect x={-415} y={-78} width={830} height={156} rx={26} fill={SINIGANG_PALETTE.cream} stroke={SINIGANG_PALETTE.amber} strokeWidth={8} />
            <rect x={-388} y={-54} width={136} height={108} rx={20} fill={SINIGANG_PALETTE.amber} />
            <text x={-320} y={24} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontWeight={900} fontSize={72}>
              #1
            </text>
            <text x={-218} y={14} fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={74} letterSpacing="1">
              SINIGANG
            </text>
            <text x={-215} y={54} fill={SINIGANG_PALETTE.amberDeep} fontFamily={FONT_SANS} fontWeight={800} fontSize={19} letterSpacing="1.6">
              PHILIPPINES • #1 SOUP ON EARTH
            </text>
          </g>

          {/* PHILIPPINE FLAG #1 — Subtly Waving Beside the #1 SINIGANG Card! */}
          {frame >= 20 && (
            <PhilippineFlag
              frame={frame}
              idPrefix="sg1_phflag"
              x={866}
              y={310}
              scale={interpolate(flagPop, [0, 1], [0.25, 0.68])}
            />
          )}

          {/* Editorial Stamp Badge: WORLD'S #1 SOUP • 2021 */}
          {frame >= 106 && (
            <g transform={`translate(765, 650) rotate(10) scale(${interpolate(badgePop, [0, 1], [2.1, 1])})`}>
              <rect x={-205} y={-56} width={410} height={112} rx={18} fill={SINIGANG_PALETTE.charcoal} stroke={SINIGANG_PALETTE.gold} strokeWidth={6} />
              <rect x={-193} y={-44} width={386} height={88} rx={12} fill="none" stroke={SINIGANG_PALETTE.gold} strokeWidth={2.5} strokeDasharray="10 6" />
              <text x={0} y={-8} textAnchor="middle" fill={SINIGANG_PALETTE.gold} fontFamily={FONT_SANS} fontWeight={900} fontSize={25} letterSpacing="2">
                WORLD&apos;S #1 SOUP
              </text>
              <text x={0} y={32} textAnchor="middle" fill={SINIGANG_PALETTE.cream} fontFamily={FONT_SANS} fontWeight={900} fontSize={36} letterSpacing="4">
                • 2021 •
              </text>
            </g>
          )}
        </svg>
        <EditorialGrain id="sg1_grain" opacity={0.055} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 2 (164–501): THE LINGUISTIC TWIST
// Fixed! ZERO horizontal black line across "to stew" or "STEWED."!
// ============================================================================

const Scene02LinguisticTwist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 175, mass: 0.75 },
  });
  const splitP = spring({
    frame: Math.max(0, frame - 82),
    fps,
    config: { damping: 13, stiffness: 185, mass: 0.7 },
  });
  const infixDrop = spring({
    frame: Math.max(0, frame - 96),
    fps,
    config: { damping: 11, stiffness: 220, mass: 0.6 },
  });

  const flipP = interpolate(frame, [286, 304], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const isStewed = flipP >= 0.5;
  const flipScaleY = Math.max(0.06, Math.abs(Math.cos(flipP * Math.PI)));

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.cream, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="sg2_bg" cx="50%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#FFFDF8" />
            <stop offset="100%" stopColor="#EFE5D2" />
          </radialGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#sg2_bg)" />
        <line x1={88} y1={240} x2={992} y2={240} stroke={SINIGANG_PALETTE.ink} strokeWidth={3} opacity={0.18} />
        <text x={540} y={288} textAnchor="middle" fill={SINIGANG_PALETTE.amber} fontFamily={FONT_SANS} fontWeight={800} fontSize={26} letterSpacing="5">
          ETYMOLOGY • TAGALOG
        </text>

        <g transform={`translate(540, 815) scale(${interpolate(cardPop, [0, 1], [0.9, 1])})`}>
          <rect x={-438} y={-348} width={876} height={696} rx={30} fill={SINIGANG_PALETTE.ink} opacity={0.12} transform="translate(14, 18)" />
          <rect x={-438} y={-348} width={876} height={696} rx={30} fill="#FFFFFF" stroke={SINIGANG_PALETTE.ink} strokeWidth={7} />
          <rect x={-438} y={-348} width={876} height={18} rx={9} fill={SINIGANG_PALETTE.amber} />

          <text x={0} y={-258} textAnchor="middle" fill={SINIGANG_PALETTE.muted} fontFamily={FONT_SERIF} fontStyle="italic" fontSize={36}>
            {frame >= 98 ? "/si·ni·ˈɡaŋ/" : "/si·ˈɡaŋ/"}
          </text>

          <g transform="translate(18, -82)">
            <text x={interpolate(splitP, [0, 1], [-196, -296])} y={26} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={122}>
              S
            </text>
            {frame >= 94 && (
              <g transform={`translate(-162, ${interpolate(infixDrop, [0, 1], [-240, 0])}) scale(${interpolate(infixDrop, [0, 1], [1.28, 1])})`}>
                <rect x={-88} y={-76} width={176} height={126} rx={22} fill={SINIGANG_PALETTE.chiliRed} stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
                <text x={0} y={14} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SANS} fontWeight={900} fontSize={94}>
                  IN
                </text>
                <text x={0} y={-92} textAnchor="middle" fill={SINIGANG_PALETTE.chiliRed} fontFamily={FONT_SANS} fontWeight={800} fontSize={22} letterSpacing="2">
                  PAST-TENSE INFIX
                </text>
              </g>
            )}
            <text x={interpolate(splitP, [0, 1], [58, 158])} y={26} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={122}>
              IGANG
            </text>
          </g>

          <line x1={-340} y1={28} x2={340} y2={28} stroke="#DFD5C3" strokeWidth={4} />

          {/* Clean Definition Plaque — Hinge Line Placed CLEANLY BETWEEN Label & Word (Zero Letter Overlap!) */}
          <g transform="translate(0, 178)">
            <rect x={-310} y={-88} width={620} height={176} rx={22} fill={SINIGANG_PALETTE.charcoal} stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
            <g transform={`scale(1, ${flipScaleY})`}>
              {!isStewed ? (
                <>
                  <text x={0} y={-36} textAnchor="middle" fill={SINIGANG_PALETTE.amberBright} fontFamily={FONT_SANS} fontWeight={800} fontSize={23} letterSpacing="3">
                    (VERB • ROOT WORD)
                  </text>
                  <line x1={-250} y1={-16} x2={250} y2={-16} stroke="#3B3028" strokeWidth={3} />
                  <text x={0} y={54} textAnchor="middle" fill={SINIGANG_PALETTE.cream} fontFamily={FONT_SERIF} fontStyle="italic" fontWeight={600} fontSize={78}>
                    to stew
                  </text>
                </>
              ) : (
                <>
                  <text x={0} y={-36} textAnchor="middle" fill={SINIGANG_PALETTE.gold} fontFamily={FONT_SANS} fontWeight={800} fontSize={23} letterSpacing="3">
                    LITERALLY MEANS
                  </text>
                  <line x1={-250} y1={-16} x2={250} y2={-16} stroke="#3B3028" strokeWidth={3} />
                  <text x={0} y={56} textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_SERIF} fontWeight={700} fontSize={84} letterSpacing="3">
                    “STEWED.”
                  </text>
                </>
              )}
            </g>
          </g>
        </g>
      </svg>
      <EditorialGrain id="sg2_grain" opacity={0.045} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 3 (501–741): WARM ISLAND NATION + TERRACOTTA PALAYOK!
// Rich tropical Philippine island coast (volcanic islands, ocean waves, swaying
// palms, nipa bahay kubo hut, PHILIPPINE FLAG #2!) + steaming Palayok clay pot
// + SILKY seamless push-in transition straight into Scene 4 (NO "COOLING-REFRESHING"!)
// ============================================================================

const Scene03TropicalParadox: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const palayokPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.85 },
  });
  const sway = Math.sin(frame * 0.08) * 6;

  // Seamless gentle push-in transition into Scene 4 on the final 28 frames
  const pushIn = interpolate(frame, [208, 240], [1.0, 1.14], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#F9D698", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${pushIn})`, transformOrigin: "50% 62%" }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <defs>
            <linearGradient id="sg3_sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E67E33" />
              <stop offset="48%" stopColor="#F8C26A" />
              <stop offset="100%" stopColor="#FCE7B2" />
            </linearGradient>
            <linearGradient id="sg3_sea" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1D98A6" />
              <stop offset="100%" stopColor="#0E5A68" />
            </linearGradient>
            <linearGradient id="sg3_sand" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#EBC687" />
              <stop offset="100%" stopColor="#C99654" />
            </linearGradient>
          </defs>

          {/* Warm Tropical Golden Sky */}
          <rect x={0} y={0} width={1080} height={900} fill="url(#sg3_sky)" />

          {/* Glowing Low Tropical Sun & Soft Rays */}
          <g transform="translate(540, 560)">
            <circle cx={0} cy={0} r={220} fill="#FFFBEB" opacity={0.18} />
            <circle cx={0} cy={0} r={145} fill="#FDE68A" opacity={0.42} />
            <circle cx={0} cy={0} r={96} fill="#FFF3C4" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} opacity={0.92} />
          </g>

          {/* Distant Layered Tropical Philippine Volcanic Islands */}
          <path d="M -20 790 Q 130 610, 290 730 Q 430 635, 595 790 Z" fill="#477A57" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} opacity={0.78} />
          <path d="M 520 790 Q 720 585, 895 715 Q 995 660, 1110 790 Z" fill="#3D6B4C" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} opacity={0.85} />

          {/* Sparkling Turquoise Archipelago Ocean */}
          <rect x={0} y={780} width={1080} height={240} fill="url(#sg3_sea)" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
          {/* Gentle shimmering wave lines */}
          {[0, 1, 2, 3].map((wi) => (
            <path
              key={wi}
              d={`M ${80 + wi * 240 + Math.sin(frame * 0.1 + wi) * 14} ${820 + (wi % 2) * 44} Q ${160 + wi * 240} ${808 + (wi % 2) * 44}, ${240 + wi * 240 + Math.sin(frame * 0.1 + wi) * 14} ${820 + (wi % 2) * 44}`}
              fill="none"
              stroke="#C9F2F5"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.62}
            />
          ))}

          {/* Sandy Warm Island Shoreline */}
          <path d="M -20 970 Q 320 915, 620 975 T 1100 945 L 1100 1200 L -20 1200 Z" fill="url(#sg3_sand)" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />

          {/* Traditional Bamboo & Nipa Palm Hut (Bahay Kubo) on Right Shore */}
          <g transform="translate(835, 875)">
            {/* Bamboo stilts */}
            <rect x={-56} y={42} width={12} height={58} fill="#7B522E" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
            <rect x={44} y={42} width={12} height={58} fill="#7B522E" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
            {/* Woven bamboo body */}
            <rect x={-64} y={-8} width={128} height={60} rx={5} fill="#E6C78F" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
            <rect x={-20} y={8} width={40} height={32} rx={4} fill="#5C3D24" stroke={SINIGANG_PALETTE.ink} strokeWidth={4} />
            {/* Steep thatched nipa gable roof */}
            <polygon points="-92,-4 0,-82 92,-4" fill="#A67438" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} strokeLinejoin="round" />
            <line x1={-62} y1={-30} x2={62} y2={-30} stroke="#784E21" strokeWidth={4} opacity={0.6} />
          </g>

          {/* PHILIPPINE FLAG #2 — Waving Gently on the Island Shore! */}
          <PhilippineFlag
            frame={frame}
            idPrefix="sg3_phflag"
            x={290}
            y={745}
            scale={0.78}
            showPole={true}
            poleHeight={270}
          />

          {/* Swaying Coconut Palm Trees Framing Left & Right */}
          {[
            { bx: 88, by: 1020, dir: 1 },
            { bx: 1015, by: 1010, dir: -1 },
          ].map((palm, idx) => (
            <g key={idx} transform={`translate(${palm.bx}, ${palm.by})`}>
              <path
                d={`M 0 0 Q ${palm.dir * 62} -210, ${palm.dir * (92 + sway * 0.5)} -420`}
                fill="none"
                stroke={SINIGANG_PALETTE.ink}
                strokeWidth={34}
                strokeLinecap="round"
              />
              <path
                d={`M 0 0 Q ${palm.dir * 62} -210, ${palm.dir * (92 + sway * 0.5)} -420`}
                fill="none"
                stroke="#8D6137"
                strokeWidth={22}
                strokeLinecap="round"
              />
              {/* Fronds */}
              <g transform={`translate(${palm.dir * (92 + sway * 0.5)}, -420) rotate(${sway * 0.6})`}>
                {[-130, -80, -30, 28, 78].map((deg, fi) => (
                  <path
                    key={fi}
                    d="M 0 0 Q 65 -42, 138 18 Q 68 2, 0 0 Z"
                    fill={fi % 2 === 0 ? "#467E28" : "#5A8F3D"}
                    stroke={SINIGANG_PALETTE.ink}
                    strokeWidth={4}
                    transform={`rotate(${deg})`}
                  />
                ))}
                <circle cx={-10} cy={12} r={14} fill="#5C3D24" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} />
                <circle cx={12} cy={14} r={14} fill="#4D331E" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} />
              </g>
            </g>
          ))}

          {/* Editorial Top Label */}
          <text x={540} y={295} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={900} fontSize={28} letterSpacing="4">
            A WARM ISLAND NATION
          </text>

          {/* Rustic Foreground Wooden Table Surface */}
          <rect x={0} y={1155} width={1080} height={765} fill="#5A3921" stroke={SINIGANG_PALETTE.ink} strokeWidth={8} />
          <line x1={0} y1={1225} x2={1080} y2={1225} stroke="#3B2313" strokeWidth={6} opacity={0.55} />

          {/* AUTHENTIC TERRACOTTA PALAYOK (CLAY POT) FULL OF STEAMING SINIGANG! */}
          <g transform={`translate(0, ${interpolate(palayokPop, [0, 1], [120, 0])})`}>
            <PalayokPot idPrefix="sg3_pot" frame={frame} x={540} y={1085} scale={1.12} />
          </g>
        </svg>
        <EditorialGrain id="sg3_grain" opacity={0.04} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================================================
// SCENE 4 (741–1148): FILIPINO CATCHING FRESH FISH + TANGY BROTH SLASH!
// Pork recedes -> Filipino fisher in woven salakot hat lifts a gleaming
// splashing fresh bangus out of island waters -> wavy fishy odor lines ->
// sharp golden-green tangy broth slash clears them into sparkling bubbles!
// ============================================================================

const Scene04FishFlavorHack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Beat 1: Pork belly recedes & dims (local f72+)
  const fishEnter = spring({
    frame: Math.max(0, frame - 72),
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.8 },
  });

  // Fishing pull animation hoisting the fresh bangus cleanly upward out of sparkling water! (local f86–f165)
  const liftP = spring({
    frame: Math.max(0, frame - 88),
    fps,
    config: { damping: 12, stiffness: 140, mass: 0.85 },
  });
  // Smooth transition focusing tightly onto the caught fish for the broth slash (local f175+)
  const slashFocus = spring({
    frame: Math.max(0, frame - 178),
    fps,
    config: { damping: 14, stiffness: 155, mass: 0.8 },
  });

  // Tangy golden-green broth slash cuts horizontally at local f282–f304!
  const slashP = interpolate(frame, [282, 304], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const odorCut = frame >= 292;

  const fishX = interpolate(slashFocus, [0, 1], [665, 540]);
  const fishY = interpolate(liftP, [0, 1], [1165, 895]);

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.cream, overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <linearGradient id="sg4_bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF5EB" />
            <stop offset="56%" stopColor="#E9F1EE" />
            <stop offset="100%" stopColor="#B8DCE0" />
          </linearGradient>
          <linearGradient id="sg4_slash" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8B949" stopOpacity="0" />
            <stop offset="45%" stopColor="#93C26E" />
            <stop offset="80%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#5A8F3D" />
          </linearGradient>
        </defs>

        <rect x={0} y={0} width={1080} height={1920} fill="url(#sg4_bg)" />

        {/* Dynamic Top Editorial Headline */}
        <text x={540} y={290} textAnchor="middle" fill={SINIGANG_PALETTE.kamiasDark} fontFamily={FONT_SANS} fontWeight={800} fontSize={28} letterSpacing="4">
          {odorCut ? "CLEAN • LIGHT • REFRESHING" : fishEnter > 0.3 ? "THE ORIGINAL DEFAULT" : "MODERN DEFAULT"}
        </text>
        <text x={540} y={362} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SERIF} fontWeight={700} fontSize={62}>
          {odorCut ? "Tangy Flavor Hack" : fishEnter > 0.3 ? "Freshly Caught Fish" : "Pork Belly"}
        </text>

        {/* PORK BELLY: Starts center -> recedes & dims when fresh fish takes over */}
        <g
          transform={`translate(${interpolate(fishEnter, [0, 1], [540, 225])}, ${interpolate(fishEnter, [0, 1], [860, 520])}) scale(${interpolate(fishEnter, [0, 1], [1.28, 0.72])})`}
          opacity={interpolate(fishEnter, [0, 1], [1, 0.24]) * interpolate(slashFocus, [0, 1], [1, 0.45])}
        >
          <PorkBellyIcon scale={1} />
          <text x={0} y={122} textAnchor="middle" fill={SINIGANG_PALETTE.charcoal} fontFamily={FONT_SANS} fontWeight={800} fontSize={26} letterSpacing="2">
            MODERN PORK
          </text>
        </g>

        {/* Shimmering Shallow Shoreline Ocean Band */}
        <path d="M 0 1125 Q 270 1090, 540 1125 T 1080 1125 L 1080 1920 L 0 1920 Z" fill="#1D98A6" opacity={0.28 + fishEnter * 0.48} />

        {/* CHARMING FILIPINO FISHER IN SALAKOT HAT CATCHING THE FRESH BANGUS! */}
        {frame >= 72 && (
          <g
            transform={`translate(${interpolate(fishEnter, [0, 1], [-180, 265])}, 940)`}
            opacity={interpolate(slashFocus, [0, 1], [1, 0.22])}
          >
            {/* Simple Wading Legs */}
            <rect x={-32} y={125} width={22} height={78} rx={10} fill="#334155" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
            <rect x={10} y={125} width={22} height={78} rx={10} fill="#334155" stroke={SINIGANG_PALETTE.ink} strokeWidth={5} />
            {/* White Fisherman's Camisa */}
            <path d="M -52 10 L 52 10 L 64 132 L -64 132 Z" fill="#FAF5EB" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
            {/* Head & Happy Grin */}
            <circle cx={0} cy={-38} r={42} fill="#DDAA86" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} />
            <circle cx={14} cy={-44} r={5} fill={SINIGANG_PALETTE.ink} />
            <path d="M 4 -24 Q 18 -12, 28 -24" fill="none" stroke={SINIGANG_PALETTE.ink} strokeWidth={4.5} strokeLinecap="round" />
            {/* Traditional Woven Conical Salakot Hat */}
            <path d="M -86 -56 Q 0 -132, 86 -56 Z" fill="#D9B36B" stroke={SINIGANG_PALETTE.ink} strokeWidth={6} strokeLinejoin="round" />
            <line x1={-56} y1={-68} x2={56} y2={-68} stroke="#8C6239" strokeWidth={4} />
            <circle cx={0} cy={-96} r={10} fill="#8C6239" stroke={SINIGANG_PALETTE.ink} strokeWidth={3.5} />
            {/* Arms Gripping Curved Bamboo Fishing Pole */}
            <path d="M 28 42 L 88 22" stroke={SINIGANG_PALETTE.ink} strokeWidth={24} strokeLinecap="round" />
            <path d="M 28 42 L 88 22" stroke="#FAF5EB" strokeWidth={14} strokeLinecap="round" />
            {/* Arched Bamboo Fishing Pole Bending Under the Big Fresh Bangus! */}
            <path
              d={`M 68 38 Q 225 ${interpolate(liftP, [0, 1], [-120, -240])}, 395 ${interpolate(liftP, [0, 1], [-65, -210])}`}
              fill="none"
              stroke={SINIGANG_PALETTE.ink}
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d={`M 68 38 Q 225 ${interpolate(liftP, [0, 1], [-120, -240])}, 395 ${interpolate(liftP, [0, 1], [-65, -210])}`}
              fill="none"
              stroke="#B5894B"
              strokeWidth={7}
              strokeLinecap="round"
            />
            {/* Taut Fishing Line Dropping Straight to Caught Fish */}
            <line
              x1={395}
              y1={interpolate(liftP, [0, 1], [-65, -210])}
              x2={395}
              y2={interpolate(liftP, [0, 1], [195, -52])}
              stroke="#FFFFFF"
              strokeWidth={3.5}
              opacity={0.9}
            />
          </g>
        )}

        {/* Water Splash Droplets Right Where the Fish Clears the Waves! */}
        {frame >= 88 && frame <= 145 && (
          <g opacity={interpolate(frame, [88, 145], [0.95, 0])}>
            {[
              [-75, -18],
              [-35, -54],
              [0, -72],
              [42, -48],
              [78, -22],
            ].map(([dx, dy], i) => {
              const p = (frame - 88) / 57;
              return (
                <circle
                  key={i}
                  cx={665 + dx * (0.7 + p * 0.9)}
                  cy={1125 + dy * (0.6 + p * 1.1)}
                  r={11 * (1 - p * 0.5)}
                  fill="#E0F7FA"
                  stroke="#0E5A68"
                  strokeWidth={3}
                />
              );
            })}
          </g>
        )}

        {/* GLEAMING CAUGHT FRESH BANGUS (MILKFISH) */}
        {frame >= 74 && (
          <g
            transform={`translate(${fishX}, ${fishY}) rotate(${interpolate(slashFocus, [0, 1], [-8, 0])}) scale(${interpolate(slashFocus, [0, 1], [0.98, 1.38])})`}
          >
            <BangusFishIcon idPrefix="sg4_fish" scale={1} />
          </g>
        )}

        {/* Wavy Grey "Fishiness" Odor Lines (Sliced Away Into Bubbles!) */}
        {frame >= 186 && !odorCut && (
          <g opacity={interpolate(frame, [186, 206], [0, 0.72], { extrapolateRight: "clamp" })}>
            {[-145, -45, 55, 145].map((dx, i) => {
              const drift = Math.sin(frame * 0.14 + i * 1.4) * 18;
              return (
                <path
                  key={i}
                  d={`M ${540 + dx} 760 C ${540 + dx + drift} 700, ${540 + dx - drift} 640, ${540 + dx + drift * 0.6} 570`}
                  fill="none"
                  stroke="#64748B"
                  strokeWidth={9}
                  strokeLinecap="round"
                  strokeDasharray="18 14"
                />
              );
            })}
            <text x={540} y={536} textAnchor="middle" fill="#64748B" fontFamily={FONT_SANS} fontWeight={800} fontSize={24} letterSpacing="3">
              FISHY AROMA
            </text>
          </g>
        )}

        {/* Glowing Golden-Green Broth Slash Cutting Horizontally Across! */}
        {slashP > 0 && slashP < 1 && (
          <g opacity={interpolate(slashP, [0, 0.25, 0.85, 1], [0, 1, 1, 0])}>
            <polygon
              points={`${interpolate(slashP, [0, 1], [-120, 40])},712 ${interpolate(slashP, [0, 1], [240, 1180])},682 ${interpolate(slashP, [0, 1], [240, 1180])},748 ${interpolate(slashP, [0, 1], [-120, 40])},734`}
              fill="url(#sg4_slash)"
            />
          </g>
        )}

        {/* Clean Sparkling Micro-Bubbles Floating Upward After Slash! */}
        {odorCut && (
          <g>
            {Array.from({ length: 16 }).map((_, i) => {
              const age = (frame - 292 + i * 9) % 72;
              const p = age / 72;
              const bx = 220 + ((i * 197) % 640) + Math.sin(p * Math.PI * 2 + i) * 18;
              const by = 820 - p * 340;
              const br = 8 + (i % 4) * 5;
              return (
                <circle
                  key={i}
                  cx={bx}
                  cy={by}
                  r={br}
                  fill={i % 2 === 0 ? "#E9F5DB" : "#FEF3C7"}
                  stroke={SINIGANG_PALETTE.kamiasGreen}
                  strokeWidth={3}
                  opacity={interpolate(p, [0, 0.18, 0.8, 1], [0, 0.9, 0.8, 0])}
                />
              );
            })}
          </g>
        )}
      </svg>
      <EditorialGrain id="sg4_grain" opacity={0.04} />
    </AbsoluteFill>
  );
};

// ============================================================================
// SMOOTH WHIP-PAN / EDITORIAL SCENE TRANSITIONS
// ============================================================================

const SceneTransition: React.FC<{
  kind: "hardCut" | "whipLeft" | "dissolve" | "wipeUp";
  duration?: number;
  children: React.ReactNode;
}> = ({ kind, duration = 10, children }) => {
  const frame = useCurrentFrame();
  if (kind === "hardCut" || frame >= duration) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }
  const p = interpolate(frame, [0, duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (kind === "whipLeft") {
    return (
      <AbsoluteFill style={{ transform: `translate3d(${interpolate(p, [0, 1], [1080, 0])}px, 0, 0)`, boxShadow: "-20px 0 42px rgba(26,21,18,0.35)" }}>
        {children}
      </AbsoluteFill>
    );
  }
  if (kind === "wipeUp") {
    return (
      <AbsoluteFill style={{ clipPath: `inset(${interpolate(p, [0, 1], [100, 0])}% 0 0 0)` }}>
        {children}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [1.03, 1])})` }}>
      {children}
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER COMPOSITION: "THE TRUTH ABOUT SINIGANG"
// ============================================================================

export interface TrueOriginOfSinigangProps {
  enableVoiceover?: boolean;
  enableSfx?: boolean;
  showCaptions?: boolean;
}

export const TrueOriginOfSinigang: React.FC<TrueOriginOfSinigangProps> = ({
  enableVoiceover = true,
  enableSfx = true,
  showCaptions = true,
}) => {
  useLoadSinigangFonts();

  return (
    <AbsoluteFill style={{ backgroundColor: SINIGANG_PALETTE.charcoal }}>
      <Sequence durationInFrames={SCENES.s01.duration} name="Scene 1 - Viral Hook">
        <Scene01ViralHook />
      </Sequence>

      <Sequence from={SCENES.s02.from} durationInFrames={SCENES.s02.duration + 10} name="Scene 2 - Linguistic Twist">
        <SceneTransition kind="whipLeft" duration={9}>
          <Scene02LinguisticTwist />
        </SceneTransition>
      </Sequence>

      <Sequence from={SCENES.s03.from} durationInFrames={SCENES.s03.duration + 14} name="Scene 3 - Warm Island Nation & Palayok">
        <SceneTransition kind="dissolve" duration={10}>
          <Scene03TropicalParadox />
        </SceneTransition>
      </Sequence>

      {/* Silky seamless cross-dissolve from warm Palayok -> Filipino fishing shoreline! */}
      <Sequence from={SCENES.s04.from} durationInFrames={SCENES.s04.duration + 10} name="Scene 4 - Catching Fish & Flavor Hack">
        <SceneTransition kind="dissolve" duration={14}>
          <Scene04FishFlavorHack />
        </SceneTransition>
      </Sequence>

      <Sequence from={SCENES.s05.from} durationInFrames={SCENES.s05.duration + 10} name="Scene 5 - Regional Cooks & Souring Agents">
        <SceneTransition kind="dissolve" duration={10}>
          <Scene05SouringAgents />
        </SceneTransition>
      </Sequence>

      <Sequence from={SCENES.s06.from} durationInFrames={SCENES.s06.duration + 10} name="Scene 6 - Doreen Fernandez Tribute">
        <SceneTransition kind="dissolve" duration={10}>
          <Scene06DoreenFernandez />
        </SceneTransition>
      </Sequence>

      <Sequence from={SCENES.s07.from} durationInFrames={SCENES.s07.duration} name="Scene 7 - Island Map Pins & Seamless Loop">
        <SceneTransition kind="dissolve" duration={10}>
          <Scene07SeamlessLoopFinale totalDuration={SCENES.s07.duration} />
        </SceneTransition>
      </Sequence>

      {showCaptions && (
        <EditorialCaptions
          captions={SINIGANG_CAPTIONS}
          darkThemeAtSec={(sec) =>
            sec < 5.47 ||
            (sec >= 16.7 && sec < 24.7) || // Scene 3 rich wooden table dark backdrop
            sec >= 50.77
          }
        />
      )}

      {enableVoiceover && (
        <Audio
          src={staticFile("sinigang_voiceover.mp3")}
          endAt={LOOP_TRIM_FRAME}
          volume={(f) =>
            interpolate(
              f,
              [LOOP_TRIM_FRAME - 3, LOOP_TRIM_FRAME - 1],
              [1.0, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />
      )}

      <SfxLayer enabled={enableSfx} />
    </AbsoluteFill>
  );
};
