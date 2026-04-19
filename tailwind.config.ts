import type { Config } from "tailwindcss";


const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      maxWidth: {
        shell: "var(--store-shell-max-width)",
        "card-classic-desc": "var(--store-card-classic-description-max-width)"
      },
      width: {
        "card-classic-cta": "var(--store-card-classic-cta-width)"
      },
      minHeight: {
        "card-classic-desc": "var(--store-card-classic-description-height)"
      },
      height: {
        "card-classic-cta": "var(--store-card-classic-cta-height)",
        "card-classic-image": "var(--store-card-classic-image-height)",
        "card-modern-image": "var(--store-card-modern-image-height)"
      },
      spacing: {
        "store-main": "var(--store-main-gap)",
        "store-grid": "var(--store-grid-gap)",
        "store-px": "var(--store-page-padding-x)",
        "store-px-sm": "var(--store-page-padding-x-sm)",
        "store-py": "var(--store-page-padding-y)",
        "store-py-sm": "var(--store-page-padding-y-sm)"
      },
      fontSize: {
        "store-display": [
          "var(--font-size-display)",
          {
            lineHeight: "var(--line-height-display)",
            letterSpacing: "var(--letter-spacing-display)"
          }
        ],
        "store-hero-modern": [
          "var(--font-size-4xl)",
          {
            lineHeight: "var(--line-height-modern-hero)",
            letterSpacing: "var(--letter-spacing-modern-hero)"
          }
        ],
        "store-classic-card-title": [
          "var(--font-size-2xl)",
          {
            lineHeight: "var(--line-height-title-classic)",
            letterSpacing: "var(--letter-spacing-title-classic)"
          }
        ],
        "store-classic-description": [
          "var(--font-size-sm)",
          { lineHeight: "var(--line-height-body-sm-classic)" }
        ],
        "store-classic-price": ["var(--font-size-3xl)", { lineHeight: "var(--line-height-price)" }],
        "store-modern-card-title": [
          "var(--font-size-sm)",
          {
            lineHeight: "var(--line-height-tight-5)",
            letterSpacing: "var(--letter-spacing-modern-card-title)"
          }
        ],
        "store-modern-card-meta": [
          "var(--font-size-13)",
          { lineHeight: "var(--line-height-meta-modern)" }
        ]
      },
      colors: {
        primary: "var(--primary-color)",
        secondary: "var(--secondary-color)",
        accent: "var(--accent-color)",
        background: "var(--background-color)",
        surface: "var(--surface-color)",
        foreground: "var(--text-color)",
        muted: "var(--muted-text-color)",
        border: "var(--border-color)",
        "button-text": "var(--button-text-color)",
        "header-bg": "var(--header-bg-color)",
        "card-image-bg": "var(--card-image-bg-color)",
        "card-image-overlay": "var(--card-image-overlay-color)",
        "card-bg": "var(--card-bg-color)"
      },
      boxShadow: {
        brutalist: "var(--shadow-brutalist)",
        "brutalist-button": "var(--shadow-brutalist-button)",
        "brutalist-button-hover": "var(--shadow-brutalist-button-hover)"
      },
      fontFamily: {
        urbanHeading: ["var(--font-display)", "system-ui", "sans-serif"],
        urbanBody: ["var(--font-body)", "system-ui", "sans-serif"],
        emerald: ["var(--font-body)", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
