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
import {
  PADTHAI_VIDEO_CONFIG,
  SCENES,
  VO_LOOP_CUT_FRAME,
} from "./timings";
import { SfxLayer } from "./components/SfxLayer";
import {
  KineticCaptions,
  useLoadPadThaiFont,
} from "./components/PadThaiShared";
import {
  Scene01ChefNopeHook,
  Scene02PropagandaTwist,
  Scene03SiamToThailand1939,
  Scene04RiceNoodleHack,
} from "./PadThaiPart1";
import {
  Scene05ThaiWokMakeover,
  Scene06StreetCartCampaign,
  Scene07KwayTeowSensation,
  Scene08SeamlessLoopOutro,
} from "./PadThaiPart2";

export { PADTHAI_VIDEO_CONFIG };

export interface TrueOriginOfPadThaiProps {
  /** Play locked voiceover (/public/padthai_voiceover.mp3) trimmed at VO_LOOP_CUT_FRAME for seamless looping. */
  enableVoiceover?: boolean;
  /** Play all scene-synced foley & transition SFX (/public/audio/padthai-sfx/*.mp3). */
  enableSfx?: boolean;
  /** Toggle word-by-word kinetic captions. */
  showCaptions?: boolean;
}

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
}> = ({ kind, durationInFrames = 9, children }) => {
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

export const TrueOriginOfPadThai: React.FC<TrueOriginOfPadThaiProps> = ({
  enableVoiceover = true,
  enableSfx = true,
  showCaptions = true,
}) => {
  useLoadPadThaiFont();

  return (
    <AbsoluteFill style={{ backgroundColor: "#140905" }}>
      {/* Scene 01 (0–82): Viral Chef-Nope Hook */}
      <Sequence durationInFrames={SCENES.s01.duration} name="Scene 01 - Chef Nope Hook">
        <Scene01ChefNopeHook />
      </Sequence>

      {/* Scene 02 (82–208): Hard Cut -> 1930s Propaganda Poster Twist */}
      <Sequence
        from={SCENES.s02.from}
        durationInFrames={SCENES.s02.duration + 10}
        name="Scene 02 - Government Propaganda Poster"
      >
        <SceneTransition kind="hardCut">
          <Scene02PropagandaTwist />
        </SceneTransition>
      </Sequence>

      {/* Scene 03 (208–582): 1939 Siam -> Thailand & Looming Rice Crisis */}
      <Sequence
        from={SCENES.s03.from}
        durationInFrames={SCENES.s03.duration + 9}
        name="Scene 03 - 1939 Siam to Thailand"
      >
        <SceneTransition kind="dissolve" durationInFrames={10}>
          <Scene03SiamToThailand1939 />
        </SceneTransition>
      </Sequence>

      {/* Scene 04 (582–936): 2X Broken Rice Hack & Thai Makeover Wave */}
      <Sequence
        from={SCENES.s04.from}
        durationInFrames={SCENES.s04.duration + 10}
        name="Scene 04 - 2X Rice Noodle Hack"
      >
        <SceneTransition kind="wipeRight" durationInFrames={9}>
          <Scene04RiceNoodleHack />
        </SceneTransition>
      </Sequence>

      {/* Scene 05 (936–1106): Top-Down Cast-Iron Wok (5 Exact Ingredients) */}
      <Sequence
        from={SCENES.s05.from}
        durationInFrames={SCENES.s05.duration + 9}
        name="Scene 05 - Wok Makeover Ingredients"
      >
        <SceneTransition kind="diveZoom" durationInFrames={10}>
          <Scene05ThaiWokMakeover />
        </SceneTransition>
      </Sequence>

      {/* Scene 06 (1106–1338): Government Recipe Scrolls, Street Carts & Megaphone */}
      <Sequence
        from={SCENES.s06.from}
        durationInFrames={SCENES.s06.duration + 10}
        name="Scene 06 - Street Cart Campaign"
      >
        <SceneTransition kind="slideLeft" durationInFrames={9}>
          <Scene06StreetCartCampaign />
        </SceneTransition>
      </Sequence>

      {/* Scene 07 (1338–1586): Kway Teow Phat Thai Night-Market Sensation */}
      <Sequence
        from={SCENES.s07.from}
        durationInFrames={SCENES.s07.duration + 10}
        name="Scene 07 - Kway Teow Phat Thai Sensation"
      >
        <SceneTransition kind="dissolve" durationInFrames={10}>
          <Scene07KwayTeowSensation />
        </SceneTransition>
      </Sequence>

      {/* Scene 08 (1586–VO_LOOP_CUT_FRAME): Seamless Chopstick Loop Back Into Frame 0 */}
      <Sequence
        from={SCENES.s08.from}
        durationInFrames={SCENES.s08.duration}
        name="Scene 08 - Seamless Loop Outro"
      >
        <SceneTransition kind="goldenBloom" durationInFrames={10}>
          <Scene08SeamlessLoopOutro />
        </SceneTransition>
      </Sequence>

      {/* Subtle Vintage Cinematic Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 46%, rgba(0,0,0,0) 58%, rgba(15,8,4,0.4) 100%)",
        }}
      />

      {/* Word-by-Word Kinetic Captions */}
      {showCaptions && <KineticCaptions />}

      {/* Locked Voiceover Track — Trimmed at VO_LOOP_CUT_FRAME with 2-frame fade-to-0 so ZERO "P" bleeds! */}
      {enableVoiceover && (
        <Audio
          src={staticFile("padthai_voiceover.mp3")}
          endAt={VO_LOOP_CUT_FRAME}
          volume={(f) =>
            interpolate(
              f,
              [VO_LOOP_CUT_FRAME - 3, VO_LOOP_CUT_FRAME - 1],
              [1.0, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />
      )}

      {/* Frame-Accurate Foley & Transition SFX Layer */}
      <SfxLayer enabled={enableSfx} />
    </AbsoluteFill>
  );
};
