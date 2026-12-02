import type { Component } from 'vue';
import { BookOpen, CodeXml, FlaskConical, Layers } from 'lucide-vue-next';

export interface ServiceDefinition {
  icon: Component;
  titleKey: string;
  textKey: string;
}

export const serviceDefinitions: ServiceDefinition[] = [
  {
    icon: BookOpen,
    titleKey: 'about.services.studying.title',
    textKey: 'about.services.studying.text'
  },
  {
    icon: CodeXml,
    titleKey: 'about.services.best-practices.title',
    textKey: 'about.services.best-practices.text'
  },
  {
    icon: Layers,
    titleKey: 'about.services.software-development.title',
    textKey: 'about.services.software-development.text'
  },
  {
    icon: FlaskConical,
    titleKey: 'about.services.keep-investigating.title',
    textKey: 'about.services.keep-investigating.text'
  }
];
