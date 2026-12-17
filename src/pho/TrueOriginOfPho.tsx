import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { PHO_VIDEO_CONFIG, SCENES } from "./phoData";
import { KineticCaptions, useLoadCaptionFont } from "./PhoShared";
import {
  Scene01ColonialHook,
  Scene02NorthernVietnam,
  Scene03HanoiStreets,
  Scene04RicePaddy,
} from "./PhoScenesPart1";
import {
  Scene05FrenchKitchen,
  Scene06TossingBones,
  Scene07StreetVendors,
  Scene08CharringSpices,
} from "./PhoScenesPart2";
import {
  Scene09NameDebate,
  Scene10OriginSplit,
  Scene11MigrationSouth,
  Scene12SaigonFinale,
} from "./PhoScenesPart3";

export { PHO_VIDEO_CONFIG };

export interface TrueOriginOfPhoProps {
  /** Play the locked voiceover track (/public/pho_voiceover.mp3). */
  enableVoiceover?: boolean;
  /** Play all scene-synced foley & transition swish SFX (/public/audio/pho-sfx/*.mp3). */
  enableSfx?: boolean;
  /** Toggle kinetic word-by-word captions. */
  showCaptions?: boolean;
}

// ============================================================================
// DIRECTOR-CRAFTED SMOOTH SCENE TRANSITION WRAPPER (ZERO BLACK FRAMES)
// Each incoming scene overlaps the outgoing scene's final frames cleanly!
// ============================================================================

type TransitionKind =
  | "none"
  | "goldenDissolve"
  | "slideLeft"
  | "zoomDissolveOut"
  | "wipeRight"
  | "whipDown"
  | "warmDissolve"
  | "diveZoomIn"
  | "stageDissolve"
  | "centerSplit"
  | "journeySlide"
  | "goldenBloom";

const SceneTransition: React.FC<{
  kind: TransitionKind;
  durationInFrames?: number;
  children: React.ReactNode;
}> = ({ kind, durationInFrames = 10, children }) => {
  const frame = useCurrentFrame();

  if (kind === "none" || frame >= durationInFrames) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (kind === "goldenDissolve" || kind === "warmDissolve" || kind === "stageDissolve") {
    const scale =
      kind === "goldenDissolve"
        ? interpolate(p, [0, 1], [1.04, 1.0])
        : interpolate(p, [0, 1], [1.02, 1.0]);
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${scale})`,
          transformOrigin: "50% 50%",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "slideLeft") {
    const tx = interpolate(p, [0, 1], [1080, 0]);
    return (
      <AbsoluteFill
        style={{
          transform: `translate3d(${tx}px, 0, 0)`,
          boxShadow: "-24px 0 48px rgba(0,0,0,0.45)",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "zoomDissolveOut") {
    const scale = interpolate(p, [0, 1], [1.09, 1.0]);
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${scale})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "wipeRight") {
    const rightInset = interpolate(p, [0, 1], [100, 0]);
    return (
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${rightInset}% 0 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "whipDown") {
    const ty = interpolate(p, [0, 1], [-1920, 0]);
    return (
      <AbsoluteFill
        style={{
          transform: `translate3d(0, ${ty}px, 0)`,
          boxShadow: "0 24px 54px rgba(0,0,0,0.5)",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "diveZoomIn") {
    const scale = interpolate(p, [0, 1], [0.88, 1.0]);
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${scale})`,
          transformOrigin: "50% 52%",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "centerSplit") {
    const edge = interpolate(p, [0, 1], [50, 0]);
    return (
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${edge}% 0 ${edge}%)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "journeySlide") {
    const ty = interpolate(p, [0, 1], [160, 0]);
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `translate3d(0, ${ty}px, 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // goldenBloom
  const bloomOpacity = interpolate(p, [0, 0.45, 1], [0, 0.35, 0]);
  const scale = interpolate(p, [0, 1], [1.06, 1.0]);
  return (
    <AbsoluteFill style={{ opacity: p, transform: `scale(${scale})` }}>
      {children}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 48%, rgba(255, 240, 180, 0.9), rgba(255, 180, 60, 0))",
          opacity: bloomOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

// Transition overlap lengths (frames) & matched swish SFX cues
const TR = {
  t01: { len: 12, file: "audio/pho-sfx/tr-01-rewind.mp3", vol: 0.22 },
  t02: { len: 10, file: "audio/pho-sfx/tr-02-pan.mp3", vol: 0.24 },
  t03: { len: 10, file: "audio/pho-sfx/tr-03-breath.mp3", vol: 0.22 },
  t04: { len: 9, file: "audio/pho-sfx/tr-04-wipe.mp3", vol: 0.25 },
  t05: { len: 8, file: "audio/pho-sfx/tr-05-whip-down.mp3", vol: 0.26 },
  t06: { len: 10, file: "audio/pho-sfx/tr-06-warm-lift.mp3", vol: 0.22 },
  t07: { len: 10, file: "audio/pho-sfx/tr-07-dive-in.mp3", vol: 0.24 },
  t08: { len: 10, file: "audio/pho-sfx/tr-08-stage-brush.mp3", vol: 0.22 },
  t09: { len: 9, file: "audio/pho-sfx/tr-09-split-zip.mp3", vol: 0.24 },
  t10: { len: 12, file: "audio/pho-sfx/tr-10-journey.mp3", vol: 0.23 },
  t11: { len: 12, file: "audio/pho-sfx/tr-11-bloom.mp3", vol: 0.24 },
} as const;

// ============================================================================
// MASTER COMPOSITION: ALL 12 CODED ANIMATED SCENES (45.0s / 1,350f @ 30FPS)
// ============================================================================

export const TrueOriginOfPho: React.FC<TrueOriginOfPhoProps> = ({
  enableVoiceover = true,
  enableSfx = true,
  showCaptions = true,
}) => {
  useLoadCaptionFont();

  return (
    <AbsoluteFill style={{ backgroundColor: "#140b06" }}>
      {/* Scene 01 (0–133): Viral Hook — Colonial Kitchen Scraps */}
      <Sequence
        durationInFrames={SCENES.s01.duration + TR.t01.len}
        name="Scene 01 - Colonial Kitchen Scraps Hook"
      >
        <Scene01ColonialHook />
      </Sequence>

      {/* Scene 02 (133–298): Northern Vietnam ~1900 (Golden Dissolve) */}
      <Sequence
        from={SCENES.s02.from}
        durationInFrames={SCENES.s02.duration + TR.t02.len}
        name="Scene 02 - Northern Vietnam ~1900"
      >
        <SceneTransition kind="goldenDissolve" durationInFrames={TR.t01.len}>
          <Scene02NorthernVietnam />
        </SceneTransition>
      </Sequence>

      {/* Scene 03 (298–358): Nam Dinh & Hanoi Streets (Smooth Pan-Slide Left) */}
      <Sequence
        from={SCENES.s03.from}
        durationInFrames={SCENES.s03.duration + TR.t03.len}
        name="Scene 03 - Nam Dinh & Hanoi Streets"
      >
        <SceneTransition kind="slideLeft" durationInFrames={TR.t02.len}>
          <Scene03HanoiStreets />
        </SceneTransition>
      </Sequence>

      {/* Scene 04 (358–518): Cattle Plowing Rice Paddies (Zoom Dissolve Out) */}
      <Sequence
        from={SCENES.s04.from}
        durationInFrames={SCENES.s04.duration + TR.t04.len}
        name="Scene 04 - Cattle Plowing Fields"
      >
        <SceneTransition kind="zoomDissolveOut" durationInFrames={TR.t03.len}>
          <Scene04RicePaddy />
        </SceneTransition>
      </Sequence>

      {/* Scene 05 (518–633): French Colonial Kitchen (Crisp Curtain Wipe Right) */}
      <Sequence
        from={SCENES.s05.from}
        durationInFrames={SCENES.s05.duration + TR.t05.len}
        name="Scene 05 - French Colonial Kitchen Steaks"
      >
        <SceneTransition kind="wipeRight" durationInFrames={TR.t04.len}>
          <Scene05FrenchKitchen />
        </SceneTransition>
      </Sequence>

      {/* Scene 06 (633–685): Tossing the Bones (Fast Vertical Whip-Down) */}
      <Sequence
        from={SCENES.s06.from}
        durationInFrames={SCENES.s06.duration + TR.t06.len}
        name="Scene 06 - Tossing the Bones"
      >
        <SceneTransition kind="whipDown" durationInFrames={TR.t05.len}>
          <Scene06TossingBones />
        </SceneTransition>
      </Sequence>

      {/* Scene 07 (685–764): Street Vendors Rescue Scraps (Warm Amber Dissolve) */}
      <Sequence
        from={SCENES.s07.from}
        durationInFrames={SCENES.s07.duration + TR.t07.len}
        name="Scene 07 - Street Vendors Rescue Scraps"
      >
        <SceneTransition kind="warmDissolve" durationInFrames={TR.t06.len}>
          <Scene07StreetVendors />
        </SceneTransition>
      </Sequence>

      {/* Scene 08 (764–912): Charring Ginger, Onions & Star Anise (Dive-In Zoom) */}
      <Sequence
        from={SCENES.s08.from}
        durationInFrames={SCENES.s08.duration + TR.t08.len}
        name="Scene 08 - Charring Ginger, Onions & Star Anise"
      >
        <SceneTransition kind="diveZoomIn" durationInFrames={TR.t07.len}>
          <Scene08CharringSpices />
        </SceneTransition>
      </Sequence>

      {/* Scene 09 (912–986): Even the Name Phở Sparks Debate (Stage Dissolve) */}
      <Sequence
        from={SCENES.s09.from}
        durationInFrames={SCENES.s09.duration + TR.t09.len}
        name="Scene 09 - The Name Debate"
      >
        <SceneTransition kind="stageDissolve" durationInFrames={TR.t08.len}>
          <Scene09NameDebate />
        </SceneTransition>
      </Sequence>

      {/* Scene 10 (986–1088): Cantonese vs French Pot-au-Feu (Center-Out Split Reveal) */}
      <Sequence
        from={SCENES.s10.from}
        durationInFrames={SCENES.s10.duration + TR.t10.len}
        name="Scene 10 - Cantonese Noodles vs French Pot-au-Feu"
      >
        <SceneTransition kind="centerSplit" durationInFrames={TR.t09.len}>
          <Scene10OriginSplit />
        </SceneTransition>
      </Sequence>

      {/* Scene 11 (1088–1208): 1954 Migration South to Saigon (Sweeping Journey Slide) */}
      <Sequence
        from={SCENES.s11.from}
        durationInFrames={SCENES.s11.duration + TR.t11.len}
        name="Scene 11 - 1954 Migration South to Saigon"
      >
        <SceneTransition kind="journeySlide" durationInFrames={TR.t10.len}>
          <Scene11MigrationSouth />
        </SceneTransition>
      </Sequence>

      {/* Scene 12 (1208–1350): Saigon Fresh Herbs & Finale (Golden-Hour Bloom) */}
      <Sequence
        from={SCENES.s12.from}
        durationInFrames={SCENES.s12.duration}
        name="Scene 12 - Saigon Herbs & National Icon Finale"
      >
        <SceneTransition kind="goldenBloom" durationInFrames={TR.t11.len}>
          <Scene12SaigonFinale />
        </SceneTransition>
      </Sequence>

      {/* Subtle Cinematic Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(16,8,3,0.42) 100%)",
        }}
      />

      {/* Kinetic Word-by-Word Subtitles */}
      {showCaptions && <KineticCaptions />}

      {/* Locked Voiceover Track */}
      {enableVoiceover && (
        <Audio src={staticFile("pho_voiceover.mp3")} volume={1} />
      )}

      {/* Scene-Synced Foley & Smooth Transition Swish Audio Layer */}
      {enableSfx && (
        <>
          {/* Scene Foley Tracks */}
          <Sequence durationInFrames={SCENES.s01.duration} name="SFX 01 - Broth Pour & Scraps Accent">
            <Audio src={staticFile("audio/pho-sfx/sfx-01-pour-drop.mp3")} volume={0.26} />
          </Sequence>
          <Sequence from={SCENES.s02.from} durationInFrames={SCENES.s02.duration} name="SFX 02 - Northern Morning">
            <Audio src={staticFile("audio/pho-sfx/sfx-02-morning-river.mp3")} volume={0.2} />
          </Sequence>
          <Sequence from={SCENES.s03.from} durationInFrames={SCENES.s03.duration} name="SFX 03 - Hanoi Street Stall">
            <Audio src={staticFile("audio/pho-sfx/sfx-03-street-ambience.mp3")} volume={0.22} />
          </Sequence>
          <Sequence from={SCENES.s04.from} durationInFrames={SCENES.s04.duration} name="SFX 04 - Paddy Wading & Bowl X">
            <Audio src={staticFile("audio/pho-sfx/sfx-04-paddy-plow.mp3")} volume={0.22} />
          </Sequence>
          <Sequence from={SCENES.s05.from} durationInFrames={SCENES.s05.duration} name="SFX 05 - Butcher Block Knife Chops">
            <Audio src={staticFile("audio/pho-sfx/sfx-05-knife-chop.mp3")} volume={0.28} />
          </Sequence>
          <Sequence from={SCENES.s06.from} durationInFrames={SCENES.s06.duration} name="SFX 06 - Crate Thud & Bone Clatter">
            <Audio src={staticFile("audio/pho-sfx/sfx-06-bone-clatter.mp3")} volume={0.3} />
          </Sequence>
          <Sequence from={SCENES.s07.from} durationInFrames={SCENES.s07.duration} name="SFX 07 - Bone Water Drop Plop">
            <Audio src={staticFile("audio/pho-sfx/sfx-07-simmer-rescue.mp3")} volume={0.36} />
          </Sequence>
          <Sequence from={SCENES.s08.from} durationInFrames={SCENES.s08.duration} name="SFX 08 - Char Spice Drops">
            <Audio src={staticFile("audio/pho-sfx/sfx-08-char-spices.mp3")} volume={0.24} />
          </Sequence>
          <Sequence from={SCENES.s09.from} durationInFrames={SCENES.s09.duration} name="SFX 09 - Debate Spotlights">
            <Audio src={staticFile("audio/pho-sfx/sfx-09-debate-spotlight.mp3")} volume={0.22} />
          </Sequence>
          <Sequence from={SCENES.s10.from} durationInFrames={SCENES.s10.duration} name="SFX 10 - Ink Split & Pan Whoosh">
            <Audio src={staticFile("audio/pho-sfx/sfx-10-split-whoosh.mp3")} volume={0.26} />
          </Sequence>
          <Sequence from={SCENES.s11.from} durationInFrames={SCENES.s11.duration} name="SFX 11 - 1954 Sunset Journey">
            <Audio src={staticFile("audio/pho-sfx/sfx-11-sunset-journey.mp3")} volume={0.2} />
          </Sequence>
          <Sequence from={SCENES.s12.from} durationInFrames={SCENES.s12.duration} name="SFX 12 - Herb Cascade & Hero Chime">
            <Audio src={staticFile("audio/pho-sfx/sfx-12-herbs-finale.mp3")} volume={0.24} />
          </Sequence>

          {/* 11 Director-Tailored Smooth Scene Transition Swish SFX */}
          <Sequence from={SCENES.s02.from - 3} durationInFrames={16} name="Transition 01→02 Swish">
            <Audio src={staticFile(TR.t01.file)} volume={TR.t01.vol} />
          </Sequence>
          <Sequence from={SCENES.s03.from - 3} durationInFrames={14} name="Transition 02→03 Pan Swish">
            <Audio src={staticFile(TR.t02.file)} volume={TR.t02.vol} />
          </Sequence>
          <Sequence from={SCENES.s04.from - 3} durationInFrames={14} name="Transition 03→04 Soft Breath">
            <Audio src={staticFile(TR.t03.file)} volume={TR.t03.vol} />
          </Sequence>
          <Sequence from={SCENES.s05.from - 3} durationInFrames={12} name="Transition 04→05 Curtain Wipe">
            <Audio src={staticFile(TR.t04.file)} volume={TR.t04.vol} />
          </Sequence>
          <Sequence from={SCENES.s06.from - 2} durationInFrames={12} name="Transition 05→06 Whip Down">
            <Audio src={staticFile(TR.t05.file)} volume={TR.t05.vol} />
          </Sequence>
          <Sequence from={SCENES.s07.from - 3} durationInFrames={14} name="Transition 06→07 Warm Lift">
            <Audio src={staticFile(TR.t06.file)} volume={TR.t06.vol} />
          </Sequence>
          <Sequence from={SCENES.s08.from - 3} durationInFrames={14} name="Transition 07→08 Dive Whoosh">
            <Audio src={staticFile(TR.t07.file)} volume={TR.t07.vol} />
          </Sequence>
          <Sequence from={SCENES.s09.from - 3} durationInFrames={14} name="Transition 08→09 Stage Brush">
            <Audio src={staticFile(TR.t08.file)} volume={TR.t08.vol} />
          </Sequence>
          <Sequence from={SCENES.s10.from - 2} durationInFrames={12} name="Transition 09→10 Split Zip">
            <Audio src={staticFile(TR.t09.file)} volume={TR.t09.vol} />
          </Sequence>
          <Sequence from={SCENES.s11.from - 3} durationInFrames={16} name="Transition 10→11 Journey Swish">
            <Audio src={staticFile(TR.t10.file)} volume={TR.t10.vol} />
          </Sequence>
          <Sequence from={SCENES.s12.from - 3} durationInFrames={16} name="Transition 11→12 Golden Bloom">
            <Audio src={staticFile(TR.t11.file)} volume={TR.t11.vol} />
          </Sequence>
        </>
      )}
    </AbsoluteFill>
  );
};
