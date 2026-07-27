import studyingIcon from '@/assets/images/icon-design.svg';
import bestPracticesIcon from '@/assets/images/icon-dev.svg';
import softwareDevelopmentIcon from '@/assets/images/icon-development.svg';
import keepInvestigatingIcon from '@/assets/images/icon-search.svg';

export interface ServiceDefinition {
  icon: string;
  titleKey: string;
  textKey: string;
}

export const serviceDefinitions: ServiceDefinition[] = [
  {
    icon: studyingIcon,
    titleKey: 'about.services.studying.title',
    textKey: 'about.services.studying.text'
  },
  {
    icon: bestPracticesIcon,
    titleKey: 'about.services.best-practices.title',
    textKey: 'about.services.best-practices.text'
  },
  {
    icon: softwareDevelopmentIcon,
    titleKey: 'about.services.software-development.title',
    textKey: 'about.services.software-development.text'
  },
  {
    icon: keepInvestigatingIcon,
    titleKey: 'about.services.keep-investigating.title',
    textKey: 'about.services.keep-investigating.text'
  }
];
