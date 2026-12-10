import { createHighlighterCore, type ThemeRegistration } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

/**
 * TextMate translation of Prism's "atomDark" (the theme the site used with
 * react-syntax-highlighter), so highlighting looks the same but is computed at
 * build time and ships zero JavaScript.
 */
const ATOM_DARK: ThemeRegistration = {
  name: "atom-dark-prism",
  type: "dark",
  colors: {
    "editor.foreground": "#c5c8c6",
    "editor.background": "#1d1f21",
  },
  tokenColors: [
    {
      scope: [
        "comment",
        "punctuation.definition.comment",
        "meta.tag.metadata.doctype",
        "meta.tag.sgml.doctype",
      ],
      settings: { foreground: "#7C7C7C" },
    },
    {
      scope: [
        "keyword",
        "storage",
        "entity.name.tag",
        "support.type.property-name",
        "meta.object-literal.key",
        "variable.other.property",
        "variable.other.object.property",
        "support.variable.property",
      ],
      settings: { foreground: "#96CBFE" },
    },
    {
      scope: ["keyword.operator", "storage.type.function.arrow"],
      settings: { foreground: "#EDEDED" },
    },
    {
      scope: ["entity.name.type", "entity.name.class", "support.class"],
      settings: { foreground: "#FFFFB6" },
    },
    {
      scope: ["constant.language"],
      settings: { foreground: "#99CC99" },
    },
    {
      scope: ["constant.numeric"],
      settings: { foreground: "#FF73FD" },
    },
    {
      scope: [
        "string",
        "entity.other.attribute-name",
        "support.function.builtin",
      ],
      settings: { foreground: "#A8FF60" },
    },
    {
      scope: [
        "meta.attribute string",
        "string.quoted.double.html",
        "string.quoted.single.html",
        "keyword.control.at-rule",
      ],
      settings: { foreground: "#F9EE98" },
    },
    {
      scope: ["entity.name.function", "support.function"],
      settings: { foreground: "#DAD085" },
    },
    { scope: ["string.regexp"], settings: { foreground: "#E9C062" } },
    {
      scope: ["keyword.other.important"],
      settings: { foreground: "#fd971f" },
    },
    {
      scope: [
        "punctuation",
        "meta.brace",
        "punctuation.definition.tag",
        "support.constant.property-value",
        "keyword.other.unit",
      ],
      settings: { foreground: "#c5c8c6" },
    },
    // Prism colors a whole CSS selector (".a:last-child") as one token.
    {
      scope: ["entity.other.attribute-name punctuation.definition.entity"],
      settings: { foreground: "#A8FF60" },
    },
    // Markdown (terminal blocks that print a brief), in the same palette.
    {
      scope: ["markup.heading", "entity.name.section"],
      settings: { foreground: "#96CBFE" },
    },
    { scope: ["markup.bold"], settings: { foreground: "#FFFFB6" } },
    {
      scope: ["markup.inline.raw", "markup.raw"],
      settings: { foreground: "#A8FF60" },
    },
    {
      scope: ["punctuation.definition.list.begin.markdown"],
      settings: { foreground: "#FF73FD" },
    },
    // Prism treats the whole doctype as a comment-colored "doctype" token.
    {
      scope: [
        "meta.tag.metadata.doctype entity.name.tag",
        "meta.tag.metadata.doctype entity.other.attribute-name",
      ],
      settings: { foreground: "#7C7C7C" },
    },
  ],
};

const highlighter = createHighlighterCore({
  themes: [ATOM_DARK],
  langs: [
    import("shiki/langs/tsx.mjs"),
    import("shiki/langs/jsx.mjs"),
    import("shiki/langs/typescript.mjs"),
    import("shiki/langs/javascript.mjs"),
    import("shiki/langs/css.mjs"),
    import("shiki/langs/html.mjs"),
    import("shiki/langs/json.mjs"),
    import("shiki/langs/bash.mjs"),
    import("shiki/langs/markdown.mjs"),
  ],
  engine: createJavaScriptRegexEngine(),
});

export type HighlightedLine = { content: string; color?: string }[];

export async function highlight(
  code: string,
  lang: string,
): Promise<HighlightedLine[]> {
  const h = await highlighter;
  const known = h.getLoadedLanguages().includes(lang);
  return h
    .codeToTokensBase(code, {
      lang: known ? lang : "text",
      theme: ATOM_DARK.name,
    })
    .map((line) =>
      line.map((token) => ({ content: token.content, color: token.color })),
    );
}
