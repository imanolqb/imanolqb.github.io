import aidaLogo from '@/assets/images/aida_logo.svg';
import dagLogo from '@/assets/images/dag_logo.svg';
import ulpgcLogo from '@/assets/images/ulpgc_logo.svg';
import sianiLogo from '@/assets/images/siani_logo.svg';
import planimatikLogo from '@/assets/images/planimatik-logo-n.png';

export type ResumeOrganizationId = 'ulpgc' | 'siani' | 'aida' | 'dag' | 'planimatik';

export interface ResumeOrganization {
  id: ResumeOrganizationId;
  name: string;
  url: string;
  logo: string;
  logoAlt: string;
}

export interface JsonResumeProfile {
  network: string;
  username: string;
  url: string;
}

export interface JsonResumeBasics {
  name: string;
  label: string;
  email: string;
  location: {
    city: string;
    region: string;
    countryCode: string;
  };
  profiles: JsonResumeProfile[];
}

export interface JsonResumeWork {
  id: string;
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary: string;
  highlights: string[];
  organizationId: ResumeOrganizationId;
  i18nBase: string;
}

export interface JsonResumeEducation {
  id: string;
  institution: string;
  url?: string;
  area: string;
  studyType: string;
  startDate: string;
  endDate?: string;
  summary: string;
  organizationId: ResumeOrganizationId;
  i18nBase: string;
}

export interface JsonResume {
  basics: JsonResumeBasics;
  work: JsonResumeWork[];
  education: JsonResumeEducation[];
}

export const resumeOrganizations: Record<ResumeOrganizationId, ResumeOrganization> = {
  ulpgc: {
    id: 'ulpgc',
    name: 'University of Las Palmas de Gran Canaria',
    url: 'https://www.eii.ulpgc.es/',
    logo: ulpgcLogo,
    logoAlt: 'ULPGC logo'
  },
  siani: {
    id: 'siani',
    name: 'SIANI Institute',
    url: 'https://www.siani.ulpgc.es/',
    logo: sianiLogo,
    logoAlt: 'SIANI logo'
  },
  aida: {
    id: 'aida',
    name: 'Aplicaciones Informaticas Domingo Alonso',
    url: 'https://www.aidacanarias.com/',
    logo: aidaLogo,
    logoAlt: 'AIDA logo'
  },
  dag: {
    id: 'dag',
    name: 'Domingo Alonso Group',
    url: 'https://www.domingoalonsogroup.com/',
    logo: dagLogo,
    logoAlt: 'DAG logo'
  },
  planimatik: {
    id: 'planimatik',
    name: 'Planimatik',
    url: 'https://www.planimatik.com/',
    logo: planimatikLogo,
    logoAlt: 'Planimatik logo'
  }
};

export const resume: JsonResume = {
  basics: {
    name: 'Imanol Quintero Bermudez',
    label: 'Computer Engineer · PhD student in Computational Engineering',
    email: 'imanolquinber26@gmail.com',
    location: {
      city: 'Telde',
      region: 'Canary Islands',
      countryCode: 'ES'
    },
    profiles: [
      {
        network: 'LinkedIn',
        username: 'imanolqb',
        url: 'https://www.linkedin.com/in/imanolqb'
      },
      {
        network: 'GitHub',
        username: 'imanolqb',
        url: 'https://github.com/imanolqb'
      },
      {
        network: 'X',
        username: 'imanolqb',
        url: 'https://x.com/imanolqb'
      },
      {
        network: 'Instagram',
        username: 'imanolqb26',
        url: 'https://www.instagram.com/imanolqb26'
      }
    ]
  },
  work: [
    {
      id: 'planimatik',
      name: 'Planimatik',
      position: 'Backend Developer',
      url: resumeOrganizations.planimatik.url,
      startDate: '2026-09',
      summary: 'Backend API (Odin) connecting platform data with Myla, Planimatik\'s AI assistant.',
      highlights: ['PHP', 'Symfony', 'PostgreSQL', 'REST APIs', 'Docker', 'AI integration'],
      organizationId: 'planimatik',
      i18nBase: 'resume.experience.planimatik'
    },
    {
      id: 'aida',
      name: 'Aplicaciones Informaticas Domingo Alonso',
      position: 'Associate Software Engineer',
      url: resumeOrganizations.aida.url,
      startDate: '2025-08',
      endDate: '2026-08',
      summary: 'Enterprise applications within SIMA Suite and migration of legacy functionality to ASP.NET Core and Blazor.',
      highlights: ['C#', '.NET', 'Blazor', 'ASP.NET Core', 'SQL Server', 'Azure DevOps'],
      organizationId: 'aida',
      i18nBase: 'resume.experience.aida'
    },
    {
      id: 'internship',
      name: 'Aplicaciones Informaticas Domingo Alonso',
      position: 'Software Development Intern',
      url: resumeOrganizations.aida.url,
      startDate: '2024-10',
      endDate: '2024-12',
      summary: 'SIMA Suite development and maintenance, and migration of libraries between .NET versions.',
      highlights: ['C#', '.NET Framework', '.NET Core', 'SQL Server', 'Scrum'],
      organizationId: 'aida',
      i18nBase: 'resume.experience.internship'
    }
  ],
  education: [
    {
      id: 'phd',
      institution: resumeOrganizations.ulpgc.name,
      url: resumeOrganizations.ulpgc.url,
      area: 'Telecommunication Technologies and Computational Engineering (TTIC)',
      studyType: 'Doctoral programme',
      startDate: '2026-10',
      summary: 'Artificial intelligence for assessing climate change-related risks in the Canary eastern boundary upwelling system.',
      organizationId: 'ulpgc',
      i18nBase: 'resume.education.phd'
    },
    {
      id: 'master',
      institution: resumeOrganizations.ulpgc.name,
      url: resumeOrganizations.siani.url,
      area: 'Intelligent Systems and Numerical Applications in Engineering',
      studyType: "Official Master's Degree",
      startDate: '2025-09',
      endDate: '2026-09',
      summary: 'Advanced studies in artificial intelligence, data analysis, and numerical applications.',
      organizationId: 'siani',
      i18nBase: 'resume.education.master'
    },
    {
      id: 'university',
      institution: resumeOrganizations.ulpgc.name,
      url: resumeOrganizations.ulpgc.url,
      area: 'Computer Engineering',
      studyType: "Bachelor's Degree",
      startDate: '2021-09',
      endDate: '2025-07',
      summary: 'Software development, systems engineering, and emerging technologies.',
      organizationId: 'ulpgc',
      i18nBase: 'resume.education.university'
    },
    {
      id: 'highschool',
      institution: 'Jose Arencibia Gil High School',
      area: 'Science and Technology',
      studyType: 'Baccalaureate',
      startDate: '2019-09',
      endDate: '2021-06',
      summary: 'Science, mathematics, and technology subjects.',
      organizationId: 'ulpgc',
      i18nBase: 'resume.education.highschool'
    }
  ]
};

export const featuredResumeOrganizationIds: ResumeOrganizationId[] = [
  'ulpgc',
  'siani',
  'aida',
  'dag',
  'planimatik'
];
