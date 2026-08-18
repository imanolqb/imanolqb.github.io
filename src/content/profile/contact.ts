export const contactEmail = 'imanolquinber26@gmail.com';

export const contactFormEndpoint = 'https://formspree.io/f/xojgybye';

export type SocialPlatform = 'linkedin' | 'x' | 'instagram';

export interface SocialLinkDefinition {
  platform: SocialPlatform;
  url: string;
}

export const socialLinks: SocialLinkDefinition[] = [
  {
    platform: 'linkedin',
    url: 'https://www.linkedin.com/in/imanolqb'
  },
  {
    platform: 'x',
    url: 'https://x.com/imanolqb'
  },
  {
    platform: 'instagram',
    url: 'https://www.instagram.com/imanolqb26'
  }
];
