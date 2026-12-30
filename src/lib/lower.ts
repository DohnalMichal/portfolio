/**
 * "I", the languages C and C#, and abbreviations: two or more capitals or
 * digits with at least one capital (AI, MCP, 3D), also in the plural (APIs).
 * Not the first half of a hyphenated name (TP-Link).
 */
const KEEP = /\b(?:I|C|(?=\d*[A-Z])[A-Z\d]{2,}s?)\b(?!-[A-Z][a-z])/g;

/** The site's voice: lowercase, except "I", C, C# and abbreviations. */
export function lower(text: string): string {
  let result = "";
  let end = 0;
  for (const match of text.matchAll(KEEP)) {
    result += text.slice(end, match.index).toLowerCase() + match[0];
    end = match.index + match[0].length;
  }
  return result + text.slice(end).toLowerCase();
}
