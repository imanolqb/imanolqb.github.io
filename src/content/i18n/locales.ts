export type AppLocale = 'en-US' | 'es-ES' | 'fr-FR';

export interface LanguageOption {
  code: AppLocale;
  name: string;
  short: string;
}

export const defaultLocale: AppLocale = 'en-US';

export const fallbackLocale: AppLocale = defaultLocale;

export const languageOptions: LanguageOption[] = [
  { code: 'en-US', name: 'English', short: 'EN' },
  { code: 'es-ES', name: 'Español', short: 'ES' },
  { code: 'fr-FR', name: 'Français', short: 'FR' }
];
