import ukFlag from '@/assets/images/768unitedkingdom_100572.svg';
import spainFlag from '@/assets/images/766spain_100554.svg';
import franceFlag from '@/assets/images/767france_100417.svg';

export type AppLocale = 'en-US' | 'es-ES' | 'fr-FR';

export interface LanguageOption {
  code: AppLocale;
  name: string;
  flag: string;
}

export const defaultLocale: AppLocale = 'en-US';

export const fallbackLocale: AppLocale = defaultLocale;

export const languageOptions: LanguageOption[] = [
  { code: 'en-US', name: 'English', flag: ukFlag },
  { code: 'es-ES', name: 'Español', flag: spainFlag },
  { code: 'fr-FR', name: 'Français', flag: franceFlag }
];
