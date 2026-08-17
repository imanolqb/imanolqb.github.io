import aidaLogo from '@/assets/images/logo-aida-color.png';
import ulpgcLogo from '@/assets/images/logo-ulpgc-color.png';
import sianiLogo from '@/assets/images/siani_rev_vc.png';
import planimatikLogo from '@/assets/images/planimatik-logo-n.png';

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
  },
  {
    icon: sianiLogo,
    alt: 'SIANI logo',
    url: 'https://www.siani.ulpgc.es/'
  },
  {
    icon: planimatikLogo,
    alt: 'Planimatik logo',
    url: 'https://www.planimatik.com/'
  }
];
