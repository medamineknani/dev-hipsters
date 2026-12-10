import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#07080A",
          950: "#050608",
          900: "#0A0C0F",
          800: "#0F1216",
          700: "#15191E",
          600: "#1C2128",
          500: "#262C35",
        },
        bone: {
          DEFAULT: "#F4F2EC",
          dim: "#C9C7C0",
        },
        muted: "#8A8F98",
        lime: {
          DEFAULT: "#C9FA45",
          soft: "#DFFF8F",
          deep: "#9FE000",
          dark: "#6E9B0A",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
      fontSize: {
        "display-xl": ["clamp(2.4rem, 8.2vw, 8rem)", { lineHeight: "0.92", letterSpacing: "-0.045em" }],
        "display-lg": ["clamp(2.25rem, 6vw, 5.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-md": ["clamp(1.9rem, 4.2vw, 3.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-sm": ["clamp(1.6rem, 3vw, 2.4rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        eyebrow: ["0.6875rem", { lineHeight: "1", letterSpacing: "0.22em" }],
      },
      spacing: {
        // Section rhythm. Two stacked sections share this breathing space on
        // each side (~144px total at desktop); the previous value stacked to
        // ~290px of empty band between blocks.
        section: "clamp(3.25rem, 5.4vw, 4.5rem)",
        gutter: "clamp(1.25rem, 4vw, 4rem)",
      },
      maxWidth: {
        shell: "88rem",
        prose: "44rem",
      },
      borderRadius: {
        xs: "2px",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
        snap: "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translate3d(0,0,0)" },
          to: { transform: "translate3d(-50%,0,0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translate3d(0, 1.5rem, 0)" },
          to: { opacity: "1", transform: "translate3d(0, 0, 0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%, -3%, 0) scale(1.06)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.8)" },
        },
        scan: {
          from: { transform: "translateY(-100%)" },
          to: { transform: "translateY(100%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        "fade-up": "fade-up 0.8s cubic-bezier(0.22,1,0.36,1) both",
        drift: "drift 22s ease-in-out infinite",
        "pulse-dot": "pulse-dot 2.4s ease-in-out infinite",
        scan: "scan 6s linear infinite",
      },
      backgroundImage: {
        "grid-fine":
          "linear-gradient(to right, rgba(244,242,236,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,242,236,0.045) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-fine": "72px 72px",
      },
    },
  },
  plugins: [],
};

export default config;
