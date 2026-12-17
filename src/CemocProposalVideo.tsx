import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CEMOC_COLORS } from "./cemoc/theme";
import { ExecutiveCoverScene } from "./cemoc/scenes/ExecutiveCoverScene";
import { DiagnosisProblemScene } from "./cemoc/scenes/DiagnosisProblemScene";
import { WebWalkthroughScene } from "./cemoc/scenes/WebWalkthroughScene";
import { ProposalCloseScene } from "./cemoc/scenes/ProposalCloseScene";

const ProposalMusic: React.FC<{
  readonly src: string;
  readonly duckForVoiceover: boolean;
}> = ({ src, duckForVoiceover }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  // 12% clean ambient music bed when human voiceover is active
  const targetLevel = duckForVoiceover ? 0.12 : 0.72;
  const volume = interpolate(
    frame,
    [0, Math.round(0.45 * fps), durationInFrames - Math.round(2.2 * fps), durationInFrames],
    [0, targetLevel, targetLevel, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return <Audio src={staticFile(src)} volume={volume} />;
};

/**
 * Subtle tactile UI sound effects synced to voiceover beats and scene transitions:
 *   Cover:       0..90
 *   Diagnosis:   75..665
 *   Walkthrough: 650..1290
 *     - Cardiología dropdown click @ 650+145 = 795
 *     - Availability confirm chime @ 650+210 = 860
 *     - Specialists scroll whoosh  @ 650+310 = 960, filter click @ 650+355 = 1005
 *     - Pricing scroll whoosh      @ 650+425 = 1075, row click   @ 650+460 = 1110
 *     - Emergencies/Maps whoosh    @ 650+515 = 1165
 *   Close:       1275..1455 (CTA chime @ 1275+22 = 1297)
 */
const ProposalSfxLayer: React.FC<{ readonly hasVoiceover: boolean }> = ({
  hasVoiceover,
}) => {
  const sfxScale = hasVoiceover ? 0.55 : 1.0;
  return (
    <>
      <Audio from={187} src={staticFile("audio/sfx_whoosh.wav")} volume={0.28 * sfxScale} />
      <Audio from={762} src={staticFile("audio/sfx_whoosh.wav")} volume={0.3 * sfxScale} />
      <Audio from={909} src={staticFile("audio/sfx_click.wav")} volume={0.42 * sfxScale} />
      <Audio from={974} src={staticFile("audio/sfx_chime.wav")} volume={0.34 * sfxScale} />
      <Audio from={1061} src={staticFile("audio/sfx_whoosh.wav")} volume={0.24 * sfxScale} />
      <Audio from={1106} src={staticFile("audio/sfx_click.wav")} volume={0.42 * sfxScale} />
      <Audio from={1176} src={staticFile("audio/sfx_whoosh.wav")} volume={0.24 * sfxScale} />
      <Audio from={1211} src={staticFile("audio/sfx_click.wav")} volume={0.35 * sfxScale} />
      <Audio from={1266} src={staticFile("audio/sfx_whoosh.wav")} volume={0.24 * sfxScale} />
      <Audio from={1374} src={staticFile("audio/sfx_whoosh.wav")} volume={0.28 * sfxScale} />
      <Audio from={1398} src={staticFile("audio/sfx_chime.wav")} volume={0.32 * sfxScale} />
    </>
  );
};

const TopProgressBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(frame, [0, durationInFrames], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 8,
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        zIndex: 50,
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${CEMOC_COLORS.tealPrimary}, ${CEMOC_COLORS.mintGlow})`,
        }}
      />
    </div>
  );
};

export type CemocProposalVideoProps = {
  readonly musicFile: string;
  readonly voiceoverFile: string;
  readonly ctaText: string;
  readonly closeDurationInFrames?: number;
};

/**
 * Voiceover-synced client proposal for CEMOC:
 *   1. Executive Cover (204f = 6.80s, voiced from 0:00)
 *   2. Voice-synced 4-problem Diagnosis (590f = 19.67s)
 *   3. Zoomed Live Web Walkthrough synced to each feature mention (627f = 20.90s, with 0:31-0:32 breath cut)
 *   4. Desktop + Mobile Close & WhatsApp/Email Micro-Commitment CTA (180f WA / 199f Email)
 * Total: 204 + 590 + 627 + 180 - 3*15 = 1556 frames (51.87s) WA | 1575 frames (52.50s) Email.
 */
export const CemocProposalVideo: React.FC<CemocProposalVideoProps> = ({
  musicFile = "audio/cemoc_proposal_music.mp3",
  voiceoverFile = "audio/CemocProposalVideo_voiceover.wav",
  ctaText = 'Respóndeme "DEMO" y te paso el link para probarla en tu teléfono',
  closeDurationInFrames = 180,
}) => {
  const hasVoiceover = voiceoverFile.trim().length > 0;

  return (
    <AbsoluteFill style={{ backgroundColor: CEMOC_COLORS.forestDeep }}>
      <ProposalMusic src={musicFile} duckForVoiceover={hasVoiceover} />
      {hasVoiceover ? <Audio src={staticFile(voiceoverFile)} volume={1} /> : null}
      <ProposalSfxLayer hasVoiceover={hasVoiceover} />

      <TransitionSeries>
        <TransitionSeries.Sequence
          name="Portada Ejecutiva · CEMOC"
          durationInFrames={204}
        >
          <ExecutiveCoverScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="01 · Diagnóstico sin web"
          durationInFrames={590}
        >
          <DiagnosisProblemScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="02 · Tu nueva web en vivo"
          durationInFrames={627}
        >
          <WebWalkthroughScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence
          name="03 · Impacto y Micro-Compromiso"
          durationInFrames={closeDurationInFrames}
        >
          <ProposalCloseScene ctaText={ctaText} />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <TopProgressBar />
    </AbsoluteFill>
  );
};
