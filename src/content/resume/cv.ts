import frPdf from '../../../cvs/ibqb_cv_fr.pdf';
import esPdf from '../../../cvs/ibqb_cv_es.pdf';
import enPdf from '../../../cvs/ibqb_cv_en.pdf';

export function getCvHref(locale: string): string {
  const shortLocale = locale.split('-')[0];

  switch (shortLocale) {
    case 'es':
      return esPdf;
    case 'fr':
      return frPdf;
    case 'en':
    default:
      return enPdf;
  }
}
