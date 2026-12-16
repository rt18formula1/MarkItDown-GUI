// Single source of truth for the site's languages.
// To add a language: add one entry here (code + native name), add its copy to
// translations.ts and site.ts, and add its route folder. The language
// switcher menu, browser-language detection, and hrefs all derive from this
// list, so nothing else needs updating for the switcher to include it.
export const LANGUAGES = [
  { code: 'ja', hrefLang: 'ja', nativeName: '日本語' },
  { code: 'en', hrefLang: 'en', nativeName: 'English' },
  { code: 'zh', hrefLang: 'zh-CN', nativeName: '简体中文' },
  { code: 'ko', hrefLang: 'ko', nativeName: '한국어' },
  { code: 'hi', hrefLang: 'hi', nativeName: 'हिन्दी' },
  { code: 'es', hrefLang: 'es', nativeName: 'Español' },
  { code: 'pt', hrefLang: 'pt', nativeName: 'Português' },
  { code: 'de', hrefLang: 'de', nativeName: 'Deutsch' },
  { code: 'fr', hrefLang: 'fr', nativeName: 'Français' },
  { code: 'it', hrefLang: 'it', nativeName: 'Italiano' },
  { code: 'nl', hrefLang: 'nl', nativeName: 'Nederlands' },
  { code: 'ru', hrefLang: 'ru', nativeName: 'Русский' },
  { code: 'ar', hrefLang: 'ar', nativeName: 'العربية' },
  { code: 'id', hrefLang: 'id', nativeName: 'Bahasa Indonesia' },
  { code: 'vi', hrefLang: 'vi', nativeName: 'Tiếng Việt' },
  { code: 'th', hrefLang: 'th', nativeName: 'ไทย' },
  { code: 'tr', hrefLang: 'tr', nativeName: 'Türkçe' },
  { code: 'pl', hrefLang: 'pl', nativeName: 'Polski' },
  { code: 'sv', hrefLang: 'sv', nativeName: 'Svenska' },
  { code: 'uk', hrefLang: 'uk', nativeName: 'Українська' },
  { code: 'cs', hrefLang: 'cs', nativeName: 'Čeština' },
  { code: 'da', hrefLang: 'da', nativeName: 'Dansk' },
  { code: 'fi', hrefLang: 'fi', nativeName: 'Suomi' },
  { code: 'no', hrefLang: 'no', nativeName: 'Norsk' },
  { code: 'hu', hrefLang: 'hu', nativeName: 'Magyar' },
  { code: 'ro', hrefLang: 'ro', nativeName: 'Română' },
  { code: 'sk', hrefLang: 'sk', nativeName: 'Slovenčina' },
  { code: 'bg', hrefLang: 'bg', nativeName: 'Български' },
  { code: 'hr', hrefLang: 'hr', nativeName: 'Hrvatski' },
  { code: 'sl', hrefLang: 'sl', nativeName: 'Slovenščina' },
  { code: 'lt', hrefLang: 'lt', nativeName: 'Lietuvių' },
  { code: 'lv', hrefLang: 'lv', nativeName: 'Latviešu' },
  { code: 'et', hrefLang: 'et', nativeName: 'Eesti' },
  { code: 'el', hrefLang: 'el', nativeName: 'Ελληνικά' },
  { code: 'he', hrefLang: 'he', nativeName: 'עברית' },
  { code: 'fa', hrefLang: 'fa', nativeName: 'فارسی' },
  { code: 'ur', hrefLang: 'ur', nativeName: 'اردو' },
  { code: 'bn', hrefLang: 'bn', nativeName: 'বাংলা' },
  { code: 'ta', hrefLang: 'ta', nativeName: 'தமிழ்' },
  { code: 'te', hrefLang: 'te', nativeName: 'తెలుగు' },
  { code: 'mr', hrefLang: 'mr', nativeName: 'मराठी' },
  { code: 'gu', hrefLang: 'gu', nativeName: 'ગુજરાતી' },
  { code: 'kn', hrefLang: 'kn', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', hrefLang: 'ml', nativeName: 'മലയാളം' },
  { code: 'pa', hrefLang: 'pa', nativeName: 'ਪੰਜਾਬੀ' },
  { code: 'sw', hrefLang: 'sw', nativeName: 'Kiswahili' },
  { code: 'fil', hrefLang: 'fil', nativeName: 'Filipino' },
  { code: 'ms', hrefLang: 'ms', nativeName: 'Bahasa Melayu' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];

export type Language = (typeof LANGUAGES)[number];

/** Top-page URL for a language. Japanese is the root; others live at /<lang>. */
export function languageHref(code: Lang): string {
  return code === 'ja' ? '/' : `/${code}`;
}

export function languageByCode(code: Lang): Language {
  return LANGUAGES.find((language) => language.code === code) ?? LANGUAGES[0];
}

/** localStorage key holding a manually chosen language. Its presence
 *  disables the first-visit browser-language redirect. */
export const LANGUAGE_PREFERENCE_KEY = 'markitdown-language';

// Browser tags that should resolve to a supported language whose code
// differs from the tag's primary subtag.
const BROWSER_LANGUAGE_ALIASES: Record<string, Lang> = {
  nb: 'no', // Norwegian Bokmål
  nn: 'no', // Norwegian Nynorsk
  tl: 'fil', // Tagalog browsers report tl for Filipino content
  in: 'id', // legacy code for Indonesian
  iw: 'he', // legacy code for Hebrew
};

/**
 * First supported language matching the browser's preferred languages
 * (e.g. navigator.languages), or undefined when none match. Matching uses
 * the primary subtag, so en-US, zh-TW, pt-BR, es-419, etc. all resolve.
 */
export function matchBrowserLanguage(
  candidates: readonly string[]
): Lang | undefined {
  const supported = new Set<string>(LANGUAGES.map((language) => language.code));
  for (const candidate of candidates) {
    const primary = candidate.toLowerCase().split('-')[0];
    if (supported.has(primary)) return primary as Lang;
    const alias = BROWSER_LANGUAGE_ALIASES[primary];
    if (alias) return alias;
  }
  return undefined;
}
