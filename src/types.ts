export interface CaptionWord {
  text: string;
  startMs: number;
  endMs: number;
}

export interface GoFastBioReelProps {
  brand: {
    creatorName: string;
    role: string;
    avatarUrl: string;
    logoUrl: string;
    handle: string;
  };
  audio: {
    voiceoverUrl: string;
  };
  captions: CaptionWord[];
}

export const defaultProps: GoFastBioReelProps = {
  brand: {
    creatorName: "Alejandro Cabeza",
    role: "Fullstack Architect",
    avatarUrl: "me.webp",
    logoUrl: "gofastbio_logo.svg",
    handle: "gofastbio.link",
  },
  audio: {
    voiceoverUrl: "audio/gofastbio_voiceover.wav",
  },
  captions: [
    { text: "Si", startMs: 0, endMs: 220 },
    { text: "todavía", startMs: 220, endMs: 500 },
    { text: "usas", startMs: 500, endMs: 780 },
    { text: "un", startMs: 780, endMs: 950 },
    { text: "Linktree", startMs: 950, endMs: 1450 },
    { text: "genérico", startMs: 1450, endMs: 1950 },
    { text: "con", startMs: 1950, endMs: 2150 },
    { text: "diez", startMs: 2150, endMs: 2450 },
    { text: "botones,", startMs: 2450, endMs: 3100 },
    { text: "estás", startMs: 3100, endMs: 3450 },
    { text: "perdiendo", startMs: 3450, endMs: 3950 },
    { text: "el", startMs: 3950, endMs: 4100 },
    { text: "50%", startMs: 4100, endMs: 4700 },
    { text: "de", startMs: 4700, endMs: 4850 },
    { text: "tus", startMs: 4850, endMs: 5100 },
    { text: "conversiones.", startMs: 5100, endMs: 5900 },
    { text: "La", startMs: 6000, endMs: 6150 },
    { text: "gente", startMs: 6150, endMs: 6450 },
    { text: "entra", startMs: 6450, endMs: 6800 },
    { text: "desde", startMs: 6800, endMs: 7100 },
    { text: "Instagram,", startMs: 7100, endMs: 7850 },
    { text: "se", startMs: 7850, endMs: 8050 },
    { text: "satura", startMs: 8050, endMs: 8550 },
    { text: "con", startMs: 8550, endMs: 8750 },
    { text: "tantas", startMs: 8750, endMs: 9150 },
    { text: "opciones", startMs: 9150, endMs: 9750 },
    { text: "y", startMs: 9750, endMs: 9950 },
    { text: "se", startMs: 9950, endMs: 10150 },
    { text: "va.", startMs: 10150, endMs: 10800 },
    { text: "Por", startMs: 11000, endMs: 11200 },
    { text: "eso", startMs: 11200, endMs: 11450 },
    { text: "creé", startMs: 11450, endMs: 11800 },
    { text: "GoFastBio:", startMs: 11800, endMs: 12600 },
    { text: "en", startMs: 12600, endMs: 12800 },
    { text: "vez", startMs: 12800, endMs: 13050 },
    { text: "de", startMs: 13050, endMs: 13200 },
    { text: "un", startMs: 13200, endMs: 13350 },
    { text: "cementerio", startMs: 13350, endMs: 13950 },
    { text: "de", startMs: 13950, endMs: 14100 },
    { text: "links,", startMs: 14100, endMs: 14600 },
    { text: "usas", startMs: 14600, endMs: 14950 },
    { text: "micro-encuestas", startMs: 14950, endMs: 15850 },
    { text: "interactivas.", startMs: 15850, endMs: 16750 },
    { text: "El", startMs: 16900, endMs: 17100 },
    { text: "visitante", startMs: 17100, endMs: 17650 },
    { text: "elige", startMs: 17650, endMs: 18050 },
    { text: "en", startMs: 18050, endMs: 18200 },
    { text: "1", startMs: 18200, endMs: 18550 },
    { text: "segundo", startMs: 18550, endMs: 19100 },
    { text: "y", startMs: 19100, endMs: 19300 },
    { text: "ve", startMs: 19300, endMs: 19550 },
    { text: "exactamente", startMs: 19550, endMs: 20250 },
    { text: "el", startMs: 20250, endMs: 20450 },
    { text: "enlace", startMs: 20450, endMs: 20900 },
    { text: "que", startMs: 20900, endMs: 21100 },
    { text: "necesita.", startMs: 21100, endMs: 21850 },
    { text: "Comenta", startMs: 22000, endMs: 22500 },
    { text: "BIO", startMs: 22500, endMs: 23100 },
    { text: "y", startMs: 23100, endMs: 23300 },
    { text: "te", startMs: 23300, endMs: 23500 },
    { text: "mando", startMs: 23500, endMs: 23850 },
    { text: "tu", startMs: 23850, endMs: 24100 },
    { text: "acceso", startMs: 24100, endMs: 24650 },
    { text: "gratis.", startMs: 24650, endMs: 25400 }
  ]
};
