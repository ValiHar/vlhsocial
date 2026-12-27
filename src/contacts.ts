import { siteUrl } from './site';

export const cvHref: string = import.meta.env.VITE_CV_URL || siteUrl('/cv/');
export const contactLinks = [
  { label: 'LinkedIn', icon: 'linkedin', href: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/vlhsocial/', detail: 'Professional profile' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/ValiHar', detail: '@ValiHar' },
  { label: 'CV', icon: 'file', href: cvHref, detail: 'Curriculum vitae' },
] as const;
