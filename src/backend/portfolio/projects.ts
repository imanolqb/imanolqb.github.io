import project1Image from '@/assets/images/blog-4.jpg';
import project2Image from '@/assets/images/blog-5.jpg';
import tfgImage from '@/assets/images/TFGimage.png';

export type PortfolioFilterValue = 'all' | 'web' | 'applications' | 'projects';

export interface PortfolioFilter {
  value: PortfolioFilterValue;
}

export interface PortfolioProject {
  icon: string;
  url: string;
  title: string;
  kind: 'Projects';
  period: string;
  description: string;
}

export const portfolioFilters: PortfolioFilter[] = [
  { value: 'all' },
  { value: 'web' },
  { value: 'applications' },
  { value: 'projects' }
];

export const portfolioProjects: PortfolioProject[] = [
  {
    icon: project1Image,
    url: 'https://github.com/imanolqb/Practica1_FSI_ImanolQB_CarlosAR',
    title: 'Project 1 FSI',
    kind: 'Projects',
    period: '2023-2024',
    description: 'Uninformed search algorithms for traversing or searching for weighted elements in a graph.'
  },
  {
    icon: project2Image,
    url: 'https://github.com/imanolqb/Practica2_FSI_ImanolQB_CarlosAR',
    title: 'Project 2 FSI',
    kind: 'Projects',
    period: '2023-2024',
    description: 'Development of an effective neural network for classifying image sets.'
  },
  {
    icon: tfgImage,
    url: 'https://github.com/imanolqb/TFG-Oceanographic-data-for-NPP-estimation',
    title: 'TFG Oceanographic Data',
    kind: 'Projects',
    period: '2024-2025',
    description: 'Development of a neural network for estimating the Net Primary Production (NPP) of the ocean using oceanographic data.'
  }
];

export function getProjectsByFilter(filter: string): PortfolioProject[] {
  if (filter === 'all') {
    return portfolioProjects;
  }

  return portfolioProjects.filter(
    (project) => project.kind.split(' ')[0].toLowerCase() === filter
  );
}
