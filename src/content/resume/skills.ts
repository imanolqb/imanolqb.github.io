export interface SkillGroup {
  id: 'backend' | 'web' | 'data-ai' | 'databases' | 'tools' | 'other-languages';
  items: string[];
}

// Fuente: CV 2026 (sección "Technology stack" y "Scientific computing").
export const skillGroups: SkillGroup[] = [
  { id: 'backend', items: ['PHP', 'Symfony', 'C#', '.NET', 'ASP.NET Core', '.NET Framework'] },
  { id: 'web', items: ['Blazor', 'REST APIs', 'Vue', 'Angular', 'TypeScript'] },
  { id: 'data-ai', items: ['Python', 'PyTorch', 'NumPy', 'pandas', 'xarray', 'scikit-learn', 'NetCDF'] },
  { id: 'databases', items: ['PostgreSQL', 'SQL Server'] },
  { id: 'tools', items: ['Git', 'GitHub', 'Azure DevOps', 'Docker', 'Linux'] },
  { id: 'other-languages', items: ['Java', 'C', 'C++', 'Kotlin'] }
];

export interface SpokenLanguage {
  id: 'es' | 'en' | 'fr';
  level: string;
}

export const spokenLanguages: SpokenLanguage[] = [
  { id: 'es', level: 'native' },
  { id: 'en', level: 'B2 · Cambridge' },
  { id: 'fr', level: 'B2' }
];
