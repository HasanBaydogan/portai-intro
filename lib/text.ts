/** Older copy ends link labels with a literal arrow; the UI now draws its own. */
export const trimArrow = (s: string) => s.replace(/\s*→\s*$/, '');

/** Upper-cases the first letter with the right locale (Turkish dotted İ). */
export const capFirst = (s: string, language: string) =>
  s ? s.charAt(0).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en-US') + s.slice(1) : s;
