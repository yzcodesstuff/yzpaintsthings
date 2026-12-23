export const templates = {
  dark: {
    name: "Dark gallery",
    description: "Dramatic, minimal and photography-led.",
    background: "#171717", surface: "#232323", text: "#f3eee5",
    muted: "#aaa39a", accent: "#c6a66b", font: "Georgia, serif"
  },
  parchment: {
    name: "Fantasy archive",
    description: "Warm parchment tones with a classic archive feel.",
    background: "#e9dfca", surface: "#f5eedf", text: "#33291e",
    muted: "#796c5b", accent: "#946b3d", font: "Georgia, serif"
  },
  industrial: {
    name: "Industrial",
    description: "Muted green, steel and utilitarian structure.",
    background: "#202a27", surface: "#2c3934", text: "#edf0e9",
    muted: "#aab6ad", accent: "#c18a55", font: "Arial, sans-serif"
  }
} as const;

export type TemplateKey = keyof typeof templates;
