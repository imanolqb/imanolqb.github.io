import project1Image from '@/assets/images/blog-4.jpg';
import project2Image from '@/assets/images/blog-5.jpg';
import tfgImage from '@/assets/images/TFGimage.png';

export type PortfolioFilterValue = 'all' | 'web' | 'applications' | 'projects';

export interface PortfolioFilter {
  value: PortfolioFilterValue;
}

export interface PortfolioProject {
  id: 'fsi-search' | 'fsi-neural-network' | 'tfg-oceanographic-data';
  icon: string;
  url: string;
  category: Exclude<PortfolioFilterValue, 'all'>;
  period: string;
}

export const portfolioFilters: PortfolioFilter[] = [
  { value: 'all' },
  { value: 'web' },
  { value: 'applications' },
  { value: 'projects' }
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'fsi-search',
    icon: project1Image,
    url: 'https://github.com/imanolqb/Practica1_FSI_ImanolQB_CarlosAR',
    category: 'projects',
    period: '2023-2024'
  },
  {
    id: 'fsi-neural-network',
    icon: project2Image,
    url: 'https://github.com/imanolqb/Practica2_FSI_ImanolQB_CarlosAR',
    category: 'projects',
    period: '2023-2024'
  },
  {
    id: 'tfg-oceanographic-data',
    icon: tfgImage,
    url: 'https://github.com/imanolqb/TFG-Oceanographic-data-for-NPP-estimation',
    category: 'projects',
    period: '2024-2025'
  }
];

export function getProjectsByFilter(filter: PortfolioFilterValue): PortfolioProject[] {
  if (filter === 'all') {
    return portfolioProjects;
  }

  return portfolioProjects.filter((project) => project.category === filter);
}
