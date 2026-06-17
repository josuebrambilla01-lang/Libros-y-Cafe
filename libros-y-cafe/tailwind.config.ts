import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#FAF7F2",
          dark: "#14110F",
        },
        ink: {
          DEFAULT: "#1C1A17",
          dark: "#ECE7DE",
        },
        accent: "#7A4B2B",
        muted: "#6B6357",
        line: {
          DEFAULT: "#E5DED2",
          dark: "#2C2824",
        },
      },
      fontFamily: {
        serif: ["Newsreader", "Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "reading": ["1.125rem", { lineHeight: "1.75", letterSpacing: "-0.01em" }],
        "reading-lg": ["1.25rem", { lineHeight: "1.75", letterSpacing: "-0.01em" }],
      },
      maxWidth: {
        "reading": "68ch",
        "prose": "72ch",
      },
      typography: {
        DEFAULT: {
          css: {
            "--tw-prose-body": "#1C1A17",
            "--tw-prose-headings": "#1C1A17",
            "--tw-prose-links": "#7A4B2B",
            "--tw-prose-bold": "#1C1A17",
            "--tw-prose-quotes": "#1C1A17",
            "--tw-prose-quote-borders": "#7A4B2B",
            maxWidth: "68ch",
            fontSize: "1.125rem",
            lineHeight: "1.75",
          },
        },
        invert: {
          css: {
            "--tw-prose-body": "#ECE7DE",
            "--tw-prose-headings": "#ECE7DE",
            "--tw-prose-links": "#C8896A",
            "--tw-prose-bold": "#ECE7DE",
            "--tw-prose-quotes": "#ECE7DE",
            "--tw-prose-quote-borders": "#C8896A",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
