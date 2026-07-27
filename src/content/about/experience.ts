import aidaLogo from '@/assets/images/logo-aida-color.png';
import ulpgcLogo from '@/assets/images/logo-ulpgc-color.png';

export interface ExperienceLink {
  icon: string;
  alt: string;
  url: string;
}

export const experienceLinks: ExperienceLink[] = [
  {
    icon: ulpgcLogo,
    alt: 'ULPGC logo',
    url: 'https://www.eii.ulpgc.es/es/formacion/Grado-en-Ingenieria-Informatica'
  },
  {
    icon: aidaLogo,
    alt: 'AIDA logo',
    url: 'https://www.aidacanarias.com/'
  }
];
