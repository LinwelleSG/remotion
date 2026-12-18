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
import { PHILLY_VIDEO_CONFIG, SCENES } from "./timings";
import { SfxLayer } from "./components/SfxLayer";
import { KineticCaptions, useLoadPhillyFont } from "./components/SteakSandwich";
import {
  Scene01CabHook,
  Scene02NoCheese,
  Scene03SouthPhilly1930,
  Scene04SickOfHotDogs,
  Scene05AccidentalInvention,
} from "./PhillyScenesPart1";
import {
  Scene06CabbieDemand,
  Scene07PatsKingOfSteaks,
  Scene08Provolone1940s,
  Scene09CheezWhiz1952,
  Scene10OutroCallback,
} from "./PhillyScenesPart2";

export { PHILLY_VIDEO_CONFIG };

export interface TrueOriginOfPhillyProps {
  /** Play locked voiceover (/public/cheesesteak_voiceover.mp3) at volume 1.0. */
  enableVoiceover?: boolean;
  /** Play all scene-synced foley & transition SFX (/public/audio/philly-sfx/*.mp3). */
  enableSfx?: boolean;
  /** Toggle word-by-word kinetic captions. */
  showCaptions?: boolean;
}

// ============================================================================
// SMOOTH DIRECTOR-CRAFTED SCENE TRANSITIONS (ZERO BLACK FRAMES)
// ============================================================================

type TransitionKind =
  | "hardCut"
  | "dissolve"
  | "slideLeft"
  | "wipeRight"
  | "diveZoom"
  | "goldenBloom";

const SceneTransition: React.FC<{
  kind: TransitionKind;
  durationInFrames?: number;
  children: React.ReactNode;
}> = ({ kind, durationInFrames = 10, children }) => {
  const frame = useCurrentFrame();

  if (kind === "hardCut" || frame >= durationInFrames) {
    return <AbsoluteFill>{children}</AbsoluteFill>;
  }

  const p = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  if (kind === "dissolve") {
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${interpolate(p, [0, 1], [1.04, 1.0])})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "slideLeft") {
    return (
      <AbsoluteFill
        style={{
          transform: `translate3d(${interpolate(p, [0, 1], [1080, 0])}px, 0, 0)`,
          boxShadow: "-24px 0 48px rgba(0,0,0,0.45)",
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "wipeRight") {
    return (
      <AbsoluteFill
        style={{
          clipPath: `inset(0 ${interpolate(p, [0, 1], [100, 0])}% 0 0)`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  if (kind === "diveZoom") {
    return (
      <AbsoluteFill
        style={{
          opacity: p,
          transform: `scale(${interpolate(p, [0, 1], [0.9, 1.0])})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  // goldenBloom
  const bloom = interpolate(p, [0, 0.45, 1], [0, 0.35, 0]);
  return (
    <AbsoluteFill
      style={{
        opacity: p,
        transform: `scale(${interpolate(p, [0, 1], [1.06, 1.0])})`,
      }}
    >
      {children}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 50% 48%, rgba(254, 243, 199, 0.9), rgba(250, 204, 21, 0))",
          opacity: bloom,
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================================================
// MASTER COMPOSITION: ALL 10 CODED ANIMATED SCENES (64.0s / 1,920f @ 30FPS)
// ============================================================================

export const TrueOriginOfPhilly: React.FC<TrueOriginOfPhillyProps> = ({
  enableVoiceover = true,
  enableSfx = true,
  showCaptions = true,
}) => {
  useLoadPhillyFont();

  return (
    <AbsoluteFill style={{ backgroundColor: "#140905" }}>
      {/* Scene 01 (0–136): Viral Cab Hook */}
      <Sequence durationInFrames={SCENES.s01.duration} name="Scene 01 - Viral Cab Hook">
        <Scene01CabHook />
      </Sequence>

      {/* Scene 02 (136–212): Hard Cut -> Original Had NO CHEESE */}
      <Sequence
        from={SCENES.s02.from}
        durationInFrames={SCENES.s02.duration + 10}
        name="Scene 02 - Plot Twist No Cheese"
      >
        <SceneTransition kind="hardCut">
          <Scene02NoCheese />
        </SceneTransition>
      </Sequence>

      {/* Scene 03 (212–400): 1930 South Philly Hot Dog Stand */}
      <Sequence
        from={SCENES.s03.from}
        durationInFrames={SCENES.s03.duration + 10}
        name="Scene 03 - 1930 South Philly Stand"
      >
        <SceneTransition kind="dissolve" durationInFrames={10}>
          <Scene03SouthPhilly1930 />
        </SceneTransition>
      </Sequence>

      {/* Scene 04 (400–530): Sick of Hot Dogs */}
      <Sequence
        from={SCENES.s04.from}
        durationInFrames={SCENES.s04.duration + 9}
        name="Scene 04 - Sick of Hot Dogs"
      >
        <SceneTransition kind="diveZoom" durationInFrames={10}>
          <Scene04SickOfHotDogs />
        </SceneTransition>
      </Sequence>

      {/* Scene 05 (530–732): Accidental Invention on Griddle (No Cheese) */}
      <Sequence
        from={SCENES.s05.from}
        durationInFrames={SCENES.s05.duration + 10}
        name="Scene 05 - Accidental Griddle Invention"
      >
        <SceneTransition kind="wipeRight" durationInFrames={9}>
          <Scene05AccidentalInvention />
        </SceneTransition>
      </Sequence>

      {/* Scene 06 (732–980): Cabbie's Demand (No Cheese) */}
      <Sequence
        from={SCENES.s06.from}
        durationInFrames={SCENES.s06.duration + 9}
        name="Scene 06 - The Cabbie's Demand"
      >
        <SceneTransition kind="slideLeft" durationInFrames={10}>
          <Scene06CabbieDemand />
        </SceneTransition>
      </Sequence>

      {/* Scene 07 (980–1222): Pat's King of Steaks (No Cheese) */}
      <Sequence
        from={SCENES.s07.from}
        durationInFrames={SCENES.s07.duration + 10}
        name="Scene 07 - Pat's King of Steaks"
      >
        <SceneTransition kind="wipeRight" durationInFrames={9}>
          <Scene07PatsKingOfSteaks />
        </SceneTransition>
      </Sequence>

      {/* Scene 08 (1222–1430): 1940s White Round Provolone */}
      <Sequence
        from={SCENES.s08.from}
        durationInFrames={SCENES.s08.duration + 9}
        name="Scene 08 - 1940s Provolone Twist"
      >
        <SceneTransition kind="dissolve" durationInFrames={10}>
          <Scene08Provolone1940s />
        </SceneTransition>
      </Sequence>

      {/* Scene 09 (1430–1740): 1952 Kraft Cheez Whiz & Speed */}
      <Sequence
        from={SCENES.s09.from}
        durationInFrames={SCENES.s09.duration + 12}
        name="Scene 09 - 1952 Cheez Whiz & Speed"
      >
        <SceneTransition kind="slideLeft" durationInFrames={9}>
          <Scene09CheezWhiz1952 />
        </SceneTransition>
      </Sequence>

      {/* Scene 10 (1740–1920): Outro Call-Back & Hero Finished Cheesesteak */}
      <Sequence
        from={SCENES.s10.from}
        durationInFrames={SCENES.s10.duration}
        name="Scene 10 - Outro Hero Call-Back"
      >
        <SceneTransition kind="goldenBloom" durationInFrames={12}>
          <Scene10OutroCallback />
        </SceneTransition>
      </Sequence>

      {/* Subtle Retro Cinematic Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(16,8,3,0.42) 100%)",
        }}
      />

      {/* Kinetic Word-by-Word Captions */}
      {showCaptions && <KineticCaptions />}

      {/* Locked Voiceover Track */}
      {enableVoiceover && (
        <Audio src={staticFile("cheesesteak_voiceover.mp3")} volume={1.0} />
      )}

      {/* Frame-Accurate Scene Foley & Transition SFX Layer */}
      <SfxLayer enabled={enableSfx} />
    </AbsoluteFill>
  );
};
