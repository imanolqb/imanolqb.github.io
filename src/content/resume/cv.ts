import cv2026En from '../../../cvs/ibqb_cv_2026_en.pdf';

// CV vigente (2026). Solo existe en inglés: cuando haya versiones en español
// o francés, añádelas aquí y se servirán según el idioma activo.
const cvByLanguage: Record<string, string> = {
  en: cv2026En
};

export function getCvHref(locale: string): string {
  const shortLocale = locale.split('-')[0];
  return cvByLanguage[shortLocale] ?? cvByLanguage.en;
}
