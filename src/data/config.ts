export const CONFIG = {
  // ---------------------------------------------------------------------------
  // Site Settings
  // ---------------------------------------------------------------------------
  site: {
    url: "https://portfolio.abdoulayetall.workers.dev",
    locale: "fr_FR",
    twitterHandle: "",
  },

  // ---------------------------------------------------------------------------
  // SEO Settings
  // ---------------------------------------------------------------------------
  seo: {
    titleTemplate: "%s | %n", // %s = page title, %n = DATA.name
    twitterCard: "summary_large_image" as const,
    robots: "index, follow",
  },

  // ---------------------------------------------------------------------------
  // Typography
  // ---------------------------------------------------------------------------
  typography: {
    // Base font size as a percentage. 100 = browser default (16px).
    // 110 = 10% larger or 90 = 10% smaller, across all text, headings, and links simultaneously.
    baseFontSize: 115,
  },

  // ---------------------------------------------------------------------------
  // Blog Settings
  // ---------------------------------------------------------------------------
  blog: {
    postsPerPage: 10,
  },

  // ---------------------------------------------------------------------------
  // Font Settings
  // See https://fontsource.org/?variable=true for fonts that can be installed via package registry
  // To change fonts:
  // 1. pnpm install @fontsource-variable/<font-name> (for example 'pnpm add @fontsource-variable/inter'). Install BOTH the sans and mono fonts.
  // 2. Edit src/styles/global.css - swap the @import and --font-sans and --font-mono values
  // ---------------------------------------------------------------------------

  // ---------------------------------------------------------------------------
  // Design Settings
  // 1. Pick a theme at ui.shadcn.com/themes or generate one with a tool like tweakcn.com
  // 2. Copy the CSS variables block
  // 3. Paste into BELOW with the naming conversion already used
  // ---------------------------------------------------------------------------

  theme: {
    radius: "0.625rem",

    light: {
      background: "#f8f8f9",
      foreground: "#1e1c1d", // Carbon Black
      card: "#ffffff",
      cardForeground: "#1e1c1d", // Carbon Black
      popover: "#ffffff",
      popoverForeground: "#1e1c1d", // Carbon Black
      primary: "#8a1a30", // Dark Amaranth
      primaryForeground: "#ffffff",
      secondary: "#f0f0f1",
      secondaryForeground: "#1e1c1d", // Carbon Black
      muted: "#f0f0f1",
      mutedForeground: "#605d5e",
      accent: "#8a1a30", // Dark Amaranth
      accentForeground: "#ffffff",
      destructive: "oklch(0.577 0.245 27.325)",
      border: "#afafaf", // Silver
      input: "#afafaf", // Silver
      ring: "#8a1a30", // Dark Amaranth
    },

    dark: {
      background: "#132016", // Evergreen
      foreground: "#fff9b0", // Custard
      card: "#1b2d1f",
      cardForeground: "#fff9b0",
      popover: "#1b2d1f",
      popoverForeground: "#fff9b0",
      primary: "#accc47", // Yellow Green
      primaryForeground: "#132016", // Evergreen
      secondary: "#243b2a",
      secondaryForeground: "#fff9b0",
      muted: "#1e3223",
      mutedForeground: "#8fa892",
      accent: "#accc47", // Yellow Green
      accentForeground: "#132016",
      destructive: "oklch(0.704 0.191 22.216)",
      border: "#27422e",
      input: "#27422e",
      ring: "#accc47",
    },
  },

} as const;
