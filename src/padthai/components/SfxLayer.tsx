import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { PADTHAI_SFX_CUES } from "../sfxConfig";

export const SfxLayer: React.FC<{ enabled?: boolean }> = ({ enabled = true }) => {
  if (!enabled) return null;

  return (
    <>
      {PADTHAI_SFX_CUES.map((cue) => (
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
