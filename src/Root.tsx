import {
  AbsoluteFill,
  Audio,
  Composition,
  Folder,
  Sequence,
  Still,
  staticFile,
} from "remotion";
import {
  BannerSet1,
  BannerSet2,
  BannerSet3,
  IconSet1,
  IconSet2,
  IconSet3,
} from "./branding/BeforeTheFirstBite";
import { Scene1Palayok } from "./adobo/Scene1Palayok";
import {
  TrueOriginOfAdobo,
  ADOBO_VIDEO_CONFIG,
} from "./adobo/TrueOriginOfAdobo";
import { TrueOriginOfPho, PHO_VIDEO_CONFIG } from "./pho/TrueOriginOfPho";
import {
  TrueOriginOfPhilly,
  PHILLY_VIDEO_CONFIG,
} from "./philly/TrueOriginOfPhilly";
import {
  TrueOriginOfPadThai,
  PADTHAI_VIDEO_CONFIG,
} from "./padthai/TrueOriginOfPadthai";
import {
  TrueOriginOfSinigang,
  SINIGANG_VIDEO_CONFIG,
} from "./sinigang/TrueOriginOfSinigang";

const AdoboShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("adobo_voiceover.mp3")} />
      <Sequence durationInFrames={90}>
        <Scene1Palayok />
      </Sequence>
    </AbsoluteFill>
  );
};

const AdoboTestShort: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <Audio src={staticFile("adobo_voiceover.mp3")} />
      <TrueOriginOfAdobo enableAudio={false} showCaptions={true} />
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Sinigang">
        <Composition
          id="sinigang"
          component={TrueOriginOfSinigang}
          durationInFrames={SINIGANG_VIDEO_CONFIG.durationInFrames}
          fps={SINIGANG_VIDEO_CONFIG.fps}
          width={SINIGANG_VIDEO_CONFIG.width}
          height={SINIGANG_VIDEO_CONFIG.height}
          defaultProps={{
            enableVoiceover: true,
            enableSfx: true,
            showCaptions: true,
          }}
        />
      </Folder>

      <Folder name="PadThai">
        <Composition
          id="padthai"
          component={TrueOriginOfPadThai}
          durationInFrames={PADTHAI_VIDEO_CONFIG.durationInFrames}
          fps={PADTHAI_VIDEO_CONFIG.fps}
          width={PADTHAI_VIDEO_CONFIG.width}
          height={PADTHAI_VIDEO_CONFIG.height}
          defaultProps={{
            enableVoiceover: true,
            enableSfx: true,
            showCaptions: true,
          }}
        />
      </Folder>

      <Folder name="Philly">
        <Composition
          id="philly"
          component={TrueOriginOfPhilly}
          durationInFrames={PHILLY_VIDEO_CONFIG.durationInFrames}
          fps={PHILLY_VIDEO_CONFIG.fps}
          width={PHILLY_VIDEO_CONFIG.width}
          height={PHILLY_VIDEO_CONFIG.height}
          defaultProps={{
            enableVoiceover: true,
            enableSfx: true,
            showCaptions: true,
          }}
        />
      </Folder>

      <Folder name="Pho">
        <Composition
          id="pho"
          component={TrueOriginOfPho}
          durationInFrames={PHO_VIDEO_CONFIG.durationInFrames}
          fps={PHO_VIDEO_CONFIG.fps}
          width={PHO_VIDEO_CONFIG.width}
          height={PHO_VIDEO_CONFIG.height}
          defaultProps={{
            enableVoiceover: true,
            enableSfx: true,
            showCaptions: true,
          }}
        />
      </Folder>

      <Folder name="Adobo">
        <Composition
          id="adobo"
          component={AdoboShort}
          durationInFrames={1500}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="adobo-test"
          component={AdoboTestShort}
          durationInFrames={ADOBO_VIDEO_CONFIG.durationInFrames}
          fps={ADOBO_VIDEO_CONFIG.fps}
          width={ADOBO_VIDEO_CONFIG.width}
          height={ADOBO_VIDEO_CONFIG.height}
        />
      </Folder>

      <Folder name="Branding">
        <Still
          id="btfb-banner-1"
          component={BannerSet1}
          width={2560}
          height={1440}
          defaultProps={{ showGuides: false }}
        />
        <Still
          id="btfb-icon-1"
          component={IconSet1}
          width={800}
          height={800}
          defaultProps={{ showGuides: false }}
        />
        <Still
          id="btfb-banner-2"
          component={BannerSet2}
          width={2560}
          height={1440}
          defaultProps={{ showGuides: false }}
        />
        <Still
          id="btfb-icon-2"
          component={IconSet2}
          width={800}
          height={800}
          defaultProps={{ showGuides: false }}
        />
        <Still
          id="btfb-banner-3"
          component={BannerSet3}
          width={2560}
          height={1440}
          defaultProps={{ showGuides: false }}
        />
        <Still
          id="btfb-icon-3"
          component={IconSet3}
          width={800}
          height={800}
          defaultProps={{ showGuides: false }}
        />
      </Folder>
    </>
  );
};
