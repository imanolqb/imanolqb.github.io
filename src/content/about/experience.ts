import aidaLogo from '@/assets/images/aida_logo.svg';
import dagLogo from '@/assets/images/dag_logo.svg';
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
    icon: dagLogo,
    alt: 'DAG logo',
    url: 'https://www.dag.ulpgc.es/'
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
