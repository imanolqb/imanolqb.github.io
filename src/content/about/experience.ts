import {
  featuredResumeOrganizationIds,
  resumeOrganizations
} from '@/content/resume/jsonResume';

export interface ExperienceLink {
  icon: string;
  alt: string;
  url: string;
}

export const experienceLinks: ExperienceLink[] = featuredResumeOrganizationIds.map((organizationId) => {
  const organization = resumeOrganizations[organizationId];

  return {
    icon: organization.logo,
    alt: organization.logoAlt,
    url: organization.url
  };
});
