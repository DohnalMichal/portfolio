/**
 * @type {import("prettier").Config}
 */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  overrides: [
    {
      // Code in an article is content: some examples are deliberately
      // unformatted (one shows the bug Prettier would "fix").
      files: "*.md",
      options: { embeddedLanguageFormatting: "off" },
    },
  ],
};

export default config;
