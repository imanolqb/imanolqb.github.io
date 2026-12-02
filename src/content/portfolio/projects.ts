import type { Component } from 'vue';
import { BrainCircuit, CloudSun, FileSearch, ShoppingCart, Spade, Trophy, Workflow } from 'lucide-vue-next';
import project1Image from '@/assets/images/project-1-fsi.jpg';
import project2Image from '@/assets/images/project-2-fsi.jpg';
import tfgImage from '@/assets/images/TFGimage.png';
import tfmImage from '@/assets/images/ABM_schema.png';

export type PortfolioFilterValue = 'all' | 'data' | 'web' | 'apps';
export type PortfolioCategory = Exclude<PortfolioFilterValue, 'all'>;

export interface PortfolioFilter {
  value: PortfolioFilterValue;
}

export interface PortfolioProject {
  id: string;
  /** Captura del proyecto. Si no hay, se muestra un icono sobre degradado. */
  image?: string;
  placeholderIcon: Component;
  url: string;
  category: PortfolioCategory;
  /** Fechas del proyecto; se omite si no se conocen. */
  period?: string;
  stack: string[];
}

export const portfolioFilters: PortfolioFilter[] = [
  { value: 'all' },
  { value: 'data' },
  { value: 'web' },
  { value: 'apps' }
];

export const portfolioProjects: PortfolioProject[] = [
  {
    // Repositorio propio: https://github.com/imanolqb/deckly
    // Cuando esté desplegado, cambiar url por el dominio público.
    id: 'deckly',
    placeholderIcon: Spade,
    url: 'https://github.com/imanolqb/deckly',
    category: 'web',
    period: '2026',
    stack: ['Vue 3', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers']
  },
  {
    id: 'tfm-ocean-carbonate-abm',
    image: tfmImage,
    placeholderIcon: Workflow,
    url: 'https://github.com/imanolqb/ocean-carbonate-abm',
    category: 'data',
    period: '2026',
    stack: ['Python', 'PyTorch', '3D U-Net', 'xarray', 'PyCO2SYS']
  },
  {
    id: 'tfg-oceanographic-data',
    image: tfgImage,
    placeholderIcon: Workflow,
    url: 'https://github.com/imanolqb/TFG-Oceanographic-data-for-NPP-estimation',
    category: 'data',
    period: '2024-2025',
    stack: ['Python', 'Jupyter', 'Neural networks', 'NetCDF', 'Plotly']
  },
  {
    id: 'bag-of-words-cdi',
    placeholderIcon: FileSearch,
    url: 'https://github.com/imanolqb/bag-of-words-cdi',
    category: 'data',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'TF-IDF', 'SMOTE']
  },
  {
    id: 'ai-job-processor',
    placeholderIcon: BrainCircuit,
    url: 'https://github.com/imanolqb/ai-job-processor',
    category: 'web',
    stack: ['PHP', 'AI', 'Background jobs']
  },
  {
    id: 'courtlink',
    placeholderIcon: Trophy,
    url: 'https://github.com/imanolqb/PWM-CourtLink-Angular',
    category: 'web',
    stack: ['Angular', 'TypeScript', 'CSS']
  },
  {
    id: 'weathernow',
    placeholderIcon: CloudSun,
    url: 'https://github.com/imanolqb/WeatherNOW-Codelab',
    category: 'apps',
    stack: ['Kotlin', 'Android']
  },
  {
    id: 'shopping-cart-kata',
    placeholderIcon: ShoppingCart,
    url: 'https://github.com/imanolqb/ShoppingCartKataAIDA',
    category: 'apps',
    period: '2024',
    stack: ['C#', '.NET', 'Unit testing']
  },
  {
    id: 'fsi-neural-network',
    image: project2Image,
    placeholderIcon: BrainCircuit,
    url: 'https://github.com/imanolqb/Practica2_FSI_ImanolQB_CarlosAR',
    category: 'data',
    period: '2023-2024',
    stack: ['Python', 'Neural networks', 'Image classification']
  },
  {
    id: 'fsi-search',
    image: project1Image,
    placeholderIcon: Workflow,
    url: 'https://github.com/imanolqb/Practica1_FSI_ImanolQB_CarlosAR',
    category: 'data',
    period: '2023-2024',
    stack: ['Python', 'Search algorithms', 'Graphs']
  }
];

export function getProjectsByFilter(filter: PortfolioFilterValue): PortfolioProject[] {
  if (filter === 'all') {
    return portfolioProjects;
  }

  return portfolioProjects.filter((project) => project.category === filter);
}
