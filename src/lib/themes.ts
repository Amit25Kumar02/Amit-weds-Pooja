import { ThemePresetId } from "@/config/wedding";

export interface ThemeTokens {
  id: ThemePresetId;
  name: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  accent: string;
  accentLight: string;
  secondary: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  inkMuted: string;
  border: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemeTokens> = {
  "maroon-gold": {
    id: "maroon-gold",
    name: "Royal Maroon & Gold",
    primary: "#800020",
    primaryDark: "#520014",
    primaryLight: "#A62643",
    accent: "#D4AF37",
    accentLight: "#F2D57E",
    secondary: "#1B5E3A",
    surface: "#FFF8E7",
    surfaceAlt: "#F9EED6",
    ink: "#2C1115",
    inkMuted: "#6A484D",
    border: "#D4AF37",
  },
  phulkari: {
    id: "phulkari",
    name: "Phulkari",
    primary: "#C2185B",
    primaryDark: "#880E4F",
    primaryLight: "#E91E63",
    accent: "#E09F1F",
    accentLight: "#FFD54F",
    secondary: "#388E3C",
    surface: "#FFF9F0",
    surfaceAlt: "#FCECD8",
    ink: "#2D1220",
    inkMuted: "#6D465A",
    border: "#E09F1F",
  },
  "sarson-field": {
    id: "sarson-field",
    name: "Sarson Field",
    primary: "#1B4D3E",
    primaryDark: "#0F3127",
    primaryLight: "#2D705B",
    accent: "#DAA520",
    accentLight: "#F5D061",
    secondary: "#8B5A2B",
    surface: "#FFFBEF",
    surfaceAlt: "#F7F0D4",
    ink: "#162A22",
    inkMuted: "#4A6158",
    border: "#DAA520",
  },
  "rajasthani-palace": {
    id: "rajasthani-palace",
    name: "Rajasthani Palace",
    primary: "#14452F",
    primaryDark: "#0A2A1C",
    primaryLight: "#216948",
    accent: "#C9A227",
    accentLight: "#EDD170",
    secondary: "#8B2635",
    surface: "#FCF8EE",
    surfaceAlt: "#F3EBD8",
    ink: "#15251D",
    inkMuted: "#495B51",
    border: "#C9A227",
  },
  "soft-peach": {
    id: "soft-peach",
    name: "Soft Peach",
    primary: "#B5485D",
    primaryDark: "#872E40",
    primaryLight: "#D66C80",
    accent: "#C89D54",
    accentLight: "#EBD09B",
    secondary: "#E08E6D",
    surface: "#FFF7F3",
    surfaceAlt: "#FDECE4",
    ink: "#361D22",
    inkMuted: "#735359",
    border: "#C89D54",
  },
};

export function getThemeCssVariables(presetId: ThemePresetId): Record<string, string> {
  const t = THEME_PRESETS[presetId] ?? THEME_PRESETS["maroon-gold"];
  return {
    "--theme-primary": t.primary,
    "--theme-primary-dark": t.primaryDark,
    "--theme-primary-light": t.primaryLight,
    "--theme-accent": t.accent,
    "--theme-accent-light": t.accentLight,
    "--theme-secondary": t.secondary,
    "--theme-surface": t.surface,
    "--theme-surface-alt": t.surfaceAlt,
    "--theme-ink": t.ink,
    "--theme-ink-muted": t.inkMuted,
    "--theme-border": t.border,
  };
}
