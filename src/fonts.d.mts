export type FontLocale = "vi" | "ja" | "ko" | "zh-Hans" | "zh-Hant"
export type FontOption = "auto" | FontLocale
export const fontProfiles: Record<
  FontLocale,
  { name: string; sample: string; sans: string; serif: string; mono?: string; pack?: string }
>
export function fontPackages(locale: FontOption, source: string): string[]
export function fontRules(root: string, source?: string): string
export function addFontRules(source: string, id: string): string
export function selectFont(
  source: string,
  id: string,
  locale: FontOption,
  demoLang?: FontLocale | "en",
): string
