import { createI18n } from 'vue-i18n';
import { defaultLocale, fallbackLocale, type AppLocale } from '@/content/i18n/locales';
import enUS from '@/assets/locales/en-US.json';
import esES from '@/assets/locales/es-ES.json';
import frFR from '@/assets/locales/fr-FR.json';

type MessageSchema = typeof enUS;

const savedLocale = localStorage.getItem('user-lang') as AppLocale | null;

const i18n = createI18n<[MessageSchema], AppLocale>({
  legacy: false,
  locale: savedLocale ?? defaultLocale,
  fallbackLocale,
  messages: {
    'en-US': enUS,
    'es-ES': esES,
    'fr-FR': frFR
  },
  globalInjection: true
});

export default i18n;
