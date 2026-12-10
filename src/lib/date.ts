const MONTH = new Intl.DateTimeFormat("en-US", {
  month: "long",
  timeZone: "UTC",
});
const ORDINAL = new Intl.PluralRules("en-US", { type: "ordinal" });
const SUFFIX: Record<Intl.LDMLPluralRule, string> = {
  zero: "th",
  one: "st",
  two: "nd",
  few: "rd",
  many: "th",
  other: "th",
};

/**
 * "December 10th 2026". Read in UTC, so the time zone of the machine that
 * builds the site can't move an article to the day before or after.
 */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  const day = date.getUTCDate();
  return `${MONTH.format(date)} ${day}${SUFFIX[ORDINAL.select(day)]} ${date.getUTCFullYear()}`;
}
