export interface SeoDefinition {
  titleKey: string;
  descriptionKey: string;
}

export const siteUrl = 'https://imanolqb.github.io/';

export const defaultSeo: SeoDefinition = {
  titleKey: 'seo.default.title',
  descriptionKey: 'seo.default.description'
};

export const routeSeo: Record<string, SeoDefinition> = {
  about: {
    titleKey: 'seo.about.title',
    descriptionKey: 'seo.about.description'
  },
  resume: {
    titleKey: 'seo.resume.title',
    descriptionKey: 'seo.resume.description'
  },
  portfolio: {
    titleKey: 'seo.portfolio.title',
    descriptionKey: 'seo.portfolio.description'
  },
  contact: {
    titleKey: 'seo.contact.title',
    descriptionKey: 'seo.contact.description'
  },
  'planning-poker': {
    titleKey: 'seo.planning_poker.title',
    descriptionKey: 'seo.planning_poker.description'
  },
  'planning-poker-room': {
    titleKey: 'seo.planning_poker.title',
    descriptionKey: 'seo.planning_poker.description'
  }
};
