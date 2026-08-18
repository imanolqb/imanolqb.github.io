import { resume } from '@/content/resume/jsonResume';

export const contactEmail = resume.basics.email;

export const contactFormEndpoint = 'https://formspree.io/f/xojgybye';

export type SocialPlatform = 'linkedin' | 'x' | 'instagram';

export interface SocialLinkDefinition {
  platform: SocialPlatform;
  url: string;
}

const socialPlatformByNetwork: Record<string, SocialPlatform> = {
  LinkedIn: 'linkedin',
  X: 'x',
  Instagram: 'instagram'
};

export const socialLinks: SocialLinkDefinition[] = resume.basics.profiles.map((profile) => ({
  platform: socialPlatformByNetwork[profile.network],
  url: profile.url
}));
