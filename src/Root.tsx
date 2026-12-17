import React from "react";
import { Composition } from "remotion";
import { GoFastBioAnalyticsReel } from "./GoFastBioAnalyticsReel";
import { GoFastBioMigrationReel } from "./GoFastBioMigrationReel";
import { GoFastBioPricingReel } from "./GoFastBioPricingReel";
import { GoFastBioReel } from "./GoFastBioReel";
import { GoFastBioSpeedReel } from "./GoFastBioSpeedReel";
import { ManifestoReel } from "./ManifestoReel";
import { McpEvolutionReel } from "./McpEvolutionReel";
import mcpWords from "./mcp_evolution_words.json";
import { NewsReelTemplate, NewsReelTemplateProps } from "./NewsReelTemplate";
import { OnePasswordHackReel } from "./OnePasswordHackReel";
import { NodeWebSocketMaskingNativoReel } from "./NodeWebSocketMaskingNativoReel";
import { LaravelRustReel } from "./LaravelRustReel";
import { TransicionPostCuanticaInfraestructuraReel } from "./TransicionPostCuanticaInfraestructuraReel";
import { CemocProposalVideo } from "./CemocProposalVideo";
import { SendrixSpofReel } from "./SendrixSpofReel";
import { SendrixArchitectureReel } from "./SendrixArchitectureReel";
import { SendrixSecurityReel } from "./SendrixSecurityReel";
import { SendrixPricingReel } from "./SendrixPricingReel";
import { AgentesBrainVsHandsReel } from "./AgentesBrainVsHandsReel";
import { AgentesSinPipelinesGigantesReel } from "./AgentesSinPipelinesGigantesReel";
import { CiberdefensaAgenticaYApiSecurityReel } from "./CiberdefensaAgenticaYApiSecurityReel";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ManifestoReel"
        component={ManifestoReel}
        durationInFrames={855}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoFastBioReel"
        component={GoFastBioReel}
        durationInFrames={825}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoFastBioSpeedReel"
        component={GoFastBioSpeedReel}
        durationInFrames={1086}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoFastBioPricingReel"
        component={GoFastBioPricingReel}
        durationInFrames={1225}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoFastBioMigrationReel"
        component={GoFastBioMigrationReel}
        durationInFrames={1095}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="GoFastBioAnalyticsReel"
        component={GoFastBioAnalyticsReel}
        durationInFrames={830}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="OnePasswordHackReel"
        component={OnePasswordHackReel}
        durationInFrames={2505}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NodeWebSocketMaskingNativoReel"
        component={NodeWebSocketMaskingNativoReel}
        durationInFrames={1991}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="LaravelRustReel"
        component={LaravelRustReel}
        durationInFrames={4342}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="TransicionPostCuanticaInfraestructuraReel"
        component={TransicionPostCuanticaInfraestructuraReel}
        durationInFrames={2593}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="McpEvolutionReel"
        component={McpEvolutionReel}
        durationInFrames={2876}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="NewsReelTemplate"
        component={NewsReelTemplate as unknown as React.FC<Record<string, unknown>>}
        durationInFrames={2876}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={
          {
            audioFile: "audio/McpEvolutionReel_voiceover.wav",
            captions: mcpWords,
            accentColor: "#38bdf8",
            highlightKeywords: ["MCP", "Skills", "Tasks", "Elicitation", "Agentic"],
            showSafeZones: false,
            durations: {
              hook: 290,
              conflict: 380,
              pillars: 1580,
              cta: 626,
            },
            hook: {
              badge: "2.º Aniversario MCP",
              headline: "MCP ya no es solo",
              highlight: "conectar herramientas",
              subheadline: "4 cambios que transforman cómo operan tus agentes",
            },
            conflict: {
              tag: "El cuello de botella",
              title: "Por qué el enfoque anterior fallaba",
              points: [
                {
                  label: "Contexto saturado",
                  detail: "Cargar decenas de definiciones llenaba la memoria del modelo.",
                },
                {
                  label: "Llamadas síncronas",
                  detail: "Cada ejecución bloqueaba la sesión esperando respuesta.",
                },
              ],
            },
            pillarsHeading: "Los 4 cambios clave en MCP",
            pillars: [
              {
                title: "Skills bajo demanda",
                detail: "Los servidores cargan sus guías solo cuando se necesitan.",
                metric: "-85% tokens",
              },
              {
                title: "Tasks asíncronas",
                detail: "Procesos largos con ID sin congelar el chat.",
              },
              {
                title: "Elicitation",
                detail: "Pausa el flujo para confirmación humana antes de producción.",
              },
              {
                title: "File Uploads",
                detail: "Envía PDFs o imágenes directo al servidor sin quemar tokens.",
              },
            ],
            cta: {
              ecosystem: ["Claude Code", "Cursor", "VS Code", "Agentic AI Foundation"],
              caveat: "Skills sigue en beta, File Uploads viene en camino y delegar tareas exige controlar permisos.",
              ctaQuestion: "¿Ya usas MCP en tus flujos o sigues conectando herramientas a mano?",
            },
          } satisfies NewsReelTemplateProps
        }
      />
      <Composition
        id="CemocProposalVideo"
        component={CemocProposalVideo}
        durationInFrames={1556}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          musicFile: "audio/cemoc_proposal_music.mp3",
          voiceoverFile: "audio/CemocProposalVideo_voiceover.wav",
          ctaText: 'Respóndeme "DEMO" y te paso el link para probarla en tu teléfono',
          closeDurationInFrames: 180,
        }}
      />
      <Composition
        id="CemocProposalVideoEmail"
        component={CemocProposalVideo}
        durationInFrames={1575}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          musicFile: "audio/cemoc_proposal_music.mp3",
          voiceoverFile: "audio/CemocProposalVideoEmail_voiceover.wav",
          ctaText: "Haz clic en el enlace de abajo o respóndeme este correo para probarla en tu teléfono",
          closeDurationInFrames: 199,
        }}
      />
      <Composition
        id="SendrixSpofReel"
        component={SendrixSpofReel}
        durationInFrames={2398}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SendrixArchitectureReel"
        component={SendrixArchitectureReel}
        durationInFrames={2211}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SendrixSecurityReel"
        component={SendrixSecurityReel}
        durationInFrames={2206}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="SendrixPricingReel"
        component={SendrixPricingReel}
        durationInFrames={2342}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AgentesBrainVsHandsReel"
        component={AgentesBrainVsHandsReel}
        durationInFrames={1795}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="AgentesSinPipelinesGigantesReel"
        component={AgentesSinPipelinesGigantesReel}
        durationInFrames={1871}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CiberdefensaAgenticaYApiSecurityReel"
        component={CiberdefensaAgenticaYApiSecurityReel}
        durationInFrames={1866}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
