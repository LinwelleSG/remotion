import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { PHILLY_SFX_CUES } from "../sfxConfig";

export interface SfxLayerProps {
  enabled?: boolean;
}

export const SfxLayer: React.FC<SfxLayerProps> = ({ enabled = true }) => {
  if (!enabled) return null;

  return (
    <>
      {PHILLY_SFX_CUES.map((cue) => (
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
