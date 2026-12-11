import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  corePlugins: {
    preflight: true,
  },
  theme: {
    fontFamily: {
      mono: ["Menlo", "Consolas", "monospace"],
    },
    extend: {
      // Articles: 16/28 on phones, `md:prose-lg` (18/32) from 768 px, so a
      // line holds about 65-75 characters in the 608 px column.
      typography: (theme: (value: string) => void) => ({
        DEFAULT: {
          css: {
            color: theme("colors.gray.300"),
            // 30 px on phones, so a long title takes three lines, not six.
            h1: {
              color: theme("colors.gray.100"),
              fontSize: "1.875em",
              lineHeight: "1.15",
              fontWeight: "700",
              letterSpacing: "-0.02em",
            },
            // 56 px above: a new section reads as one, even after a 40 px figure.
            h2: {
              color: theme("colors.gray.100"),
              marginTop: "2.3333333em",
              letterSpacing: "-0.01em",
            },
            h3: {
              color: theme("colors.gray.100"),
            },
            a: {
              color: theme("colors.blue.500"),
              textDecoration: "none",
              "&:hover": {
                color: theme("colors.blue.400"),
              },
            },
            // A note, not a quotation: no added quote marks, body weight.
            blockquote: {
              color: theme("colors.gray.300"),
              fontStyle: "normal",
              fontWeight: "400",
              quotes: "none",
            },
            "blockquote p:first-of-type::before": { content: "none" },
            "blockquote p:last-of-type::after": { content: "none" },
            // Inline code on a quiet chip instead of bold text in backticks.
            code: {
              color: theme("colors.gray.100"),
              fontWeight: "400",
              backgroundColor: theme("colors.gray.800"),
              borderRadius: "0.25rem",
              padding: "0.125em 0.375em",
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
            },
            "code::before": { content: "none" },
            "code::after": { content: "none" },
            // In a link the chip would drop blue-500 under 4.5:1.
            "a code": {
              backgroundColor: "transparent",
              padding: "0",
            },
          },
        },
        // `md:prose-lg`: body 18/32, h3 24, h2 30 (56 px above), h1 44.
        lg: {
          css: {
            h1: {
              fontSize: "2.4444444em",
              lineHeight: "1.1",
            },
          },
        },
      }),
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      keyframes: {
        "fade-in": { from: { opacity: "0" } },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out",
      },
    },
  },
  plugins: [typography],
};

export default config;
