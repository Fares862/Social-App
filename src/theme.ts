import { createTheme, type CSSVariablesResolver } from "@mantine/core";

// Glass theme — the locked design direction (Oct 24): full 3D / cinematic / glassy.
// Tokens come from the Glass Theme Spec. Mantine supplies components and the
// colour-scheme system; the translucency itself lives in src/styles/glass.css.
export const theme = createTheme({
  primaryColor: "brand",
  primaryShade: { light: 6, dark: 5 },
  colors: {
    brand: [
      "#e6fcf5",
      "#c3fae8",
      "#96f2d7",
      "#63e6be",
      "#38d9a9",
      "#20c997",
      "#12b886",
      "#0ca678",
      "#099268",
      "#087f5b",
    ],
  },
  fontFamily: '"Manrope", system-ui, sans-serif',
  headings: {
    fontFamily: '"Sora", system-ui, sans-serif',
    fontWeight: "700",
  },
  radius: { xs: "8px", sm: "12px", md: "16px", lg: "22px", xl: "28px" },
  defaultRadius: "md",
  shadows: {
    md: "var(--glass-shadow)",
    lg: "var(--glass-shadow)",
    xl: "var(--glass-shadow)",
  },
  cursorType: "pointer",
  components: {
    // The main bridge: every Card / Paper becomes a glass panel.
    Card: {
      defaultProps: { radius: "lg" },
      classNames: { root: "glass-card" },
    },
    Paper: {
      defaultProps: { radius: "lg" },
      classNames: { root: "glass-card" },
    },
    Avatar: {
      defaultProps: { radius: "xl" },
    },
    // Field recipe: field fill + glass border + md radius.
    // Focus border colour lives in glass.css (Mantine class selectors).
    TextInput: {
      styles: {
        input: {
          background: "var(--glass-field)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--mantine-radius-md)",
          color: "var(--mantine-color-text)",
        },
      },
    },
    Textarea: {
      styles: {
        input: {
          background: "var(--glass-field)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--mantine-radius-md)",
          color: "var(--mantine-color-text)",
        },
      },
    },
    PasswordInput: {
      styles: {
        input: {
          background: "var(--glass-field)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--mantine-radius-md)",
          color: "var(--mantine-color-text)",
        },
      },
    },
    FileInput: {
      styles: {
        input: {
          background: "var(--glass-field)",
          border: "1px solid var(--glass-border)",
          borderRadius: "var(--mantine-radius-md)",
          color: "var(--mantine-color-text)",
        },
      },
    },
  },
});

export const glassVariables: CSSVariablesResolver = () => ({
  variables: {
    "--accent-grad": "linear-gradient(120deg, #10b981 0%, #0ea5a4 45%, #fbbf24 120%)",
  },
  dark: {
    "--glass": "rgba(8, 30, 26, 0.52)",
    "--glass-strong": "rgba(10, 36, 31, 0.72)",
    "--glass-soft": "rgba(255, 255, 255, 0.055)",
    "--glass-border": "rgba(255, 255, 255, 0.13)",
    "--glass-edge": "rgba(255, 255, 255, 0.28)",
    "--glass-field": "rgba(255, 255, 255, 0.07)",
    "--glass-chip": "rgba(255, 255, 255, 0.08)",
    "--glass-bar": "rgba(4, 18, 14, 0.60)",
    "--glass-pop": "rgba(9, 33, 28, 0.94)",
    "--glass-hover": "rgba(255, 255, 255, 0.08)",
    "--glass-divider": "rgba(255, 255, 255, 0.09)",
    "--glass-shadow":
      "0 24px 48px -16px rgba(0,10,6,0.75), 0 4px 14px rgba(0,10,6,0.40)",
    "--bg-0": "#030d0a",
    "--bg-1": "#06201a",
    "--tag-color": "#fbbf24",
    "--orb-a": "0.55",
    "--orb-b": "0.40",
    "--orb-c": "0.28",
    "--vignette":
      "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(0, 10, 6, 0.38) 100%)",
  },
  light: {
    "--glass": "rgba(255, 255, 255, 0.50)",
    "--glass-strong": "rgba(255, 255, 255, 0.78)",
    "--glass-soft": "rgba(255, 255, 255, 0.45)",
    "--glass-border": "rgba(255, 255, 255, 0.75)",
    "--glass-edge": "rgba(255, 255, 255, 0.95)",
    "--glass-field": "rgba(255, 255, 255, 0.55)",
    "--glass-chip": "rgba(255, 255, 255, 0.55)",
    "--glass-bar": "rgba(249, 255, 252, 0.62)",
    "--glass-pop": "rgba(251, 255, 253, 0.95)",
    "--glass-hover": "rgba(16, 140, 100, 0.07)",
    "--glass-divider": "rgba(10, 100, 70, 0.10)",
    "--glass-shadow":
      "0 24px 44px -18px rgba(16,120,90,0.35), 0 4px 14px rgba(16,120,90,0.12)",
    "--bg-0": "#e6f7f1",
    "--bg-1": "#fdf6e6",
    "--tag-color": "#b45309",
    "--orb-a": "0.50",
    "--orb-b": "0.45",
    "--orb-c": "0.35",
    "--vignette":
      "radial-gradient(120% 90% at 50% 40%, transparent 60%, rgba(30, 140, 100, 0.14) 100%)",
  },
});
