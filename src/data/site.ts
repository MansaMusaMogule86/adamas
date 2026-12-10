// Single source of truth for brand facts, route architecture and homepage content.
// Nothing here may be invented: unknown facts stay empty and the UI hides them.

export const brand = {
  name: 'ADAMAS Talent & Media',
  legalName: 'ADAMAS Talent & Media LLC',
  short: 'ADAMAS',
  tagline: 'Beyond Influence.',
  description:
    'A next-generation talent and media company building creators, brands and the technology that powers the new entertainment economy.',
  divafansUrl: 'https://divafans.io',
} as const;

/** active = published · coming-soon = honest placeholder, noindex · private = not built */
export type PublicationState = 'active' | 'coming-soon' | 'private';

export interface RouteDef {
  path: string;
  title: string;
  objective: string;
  state: PublicationState;
}

// The 22-route architecture. Only the homepage is active until it is approved.
export const routes: RouteDef[] = [
  { path: '/', title: 'Home', objective: 'Cinematic flagship', state: 'active' },
  { path: '/about', title: 'About', objective: 'Architectural editorial narrative', state: 'coming-soon' },
  { path: '/businesses', title: 'Our Businesses', objective: 'Interactive ecosystem', state: 'coming-soon' },
  { path: '/businesses/talent', title: 'ADAMAS Talent', objective: 'Luxury editorial portfolio', state: 'coming-soon' },
  { path: '/businesses/media', title: 'ADAMAS Media', objective: 'Cinematic production showcase', state: 'coming-soon' },
  { path: '/businesses/labs', title: 'ADAMAS Labs', objective: 'Technology storytelling', state: 'coming-soon' },
  { path: '/businesses/divafans', title: 'DivaFans', objective: 'Independent product identity', state: 'coming-soon' },
  { path: '/businesses/ventures', title: 'ADAMAS Ventures', objective: 'Brand incubation storytelling', state: 'coming-soon' },
  { path: '/businesses/intelligence', title: 'ADAMAS Intelligence', objective: 'Refined data visualization', state: 'coming-soon' },
  { path: '/talent', title: 'Talent Network', objective: 'Approved talent grid and filtering', state: 'coming-soon' },
  { path: '/creators', title: 'For Creators', objective: 'Recruitment benefits and conversion', state: 'coming-soon' },
  { path: '/brands', title: 'For Brands', objective: 'Commercial capabilities and campaigns', state: 'coming-soon' },
  { path: '/apply', title: 'Creator Application', objective: 'Accessible creator application', state: 'coming-soon' },
  { path: '/brand-brief', title: 'Brand Brief', objective: 'Accessible commercial inquiry', state: 'coming-soon' },
  { path: '/partnerships', title: 'Partnerships', objective: 'Executive collaboration', state: 'coming-soon' },
  { path: '/insights', title: 'Insights', objective: 'Editorial magazine', state: 'coming-soon' },
  { path: '/careers', title: 'Careers', objective: 'Real vacancies only', state: 'private' },
  { path: '/contact', title: 'Contact', objective: 'Minimal inquiry experience', state: 'coming-soon' },
  { path: '/legal', title: 'Legal', objective: 'Legal center', state: 'coming-soon' },
  { path: '/legal/privacy', title: 'Privacy Policy', objective: 'Approved privacy policy', state: 'coming-soon' },
  { path: '/legal/terms', title: 'Terms', objective: 'Approved terms', state: 'coming-soon' },
  { path: '/legal/cookies', title: 'Cookie Policy', objective: 'Approved cookie policy', state: 'coming-soon' },
];

export const capabilities = [
  { icon: 'talent', label: 'Talent Management' },
  { icon: 'media', label: 'Media Production' },
  { icon: 'tech', label: 'Technology & AI' },
  { icon: 'brand', label: 'Brand Ventures' },
  { icon: 'creator', label: 'Creator Ecosystem' },
] as const;

// Descriptions state each business's focus; they make no performance or scale claims.
export const businesses = [
  { slug: 'talent', name: 'ADAMAS Talent', focus: 'Talent management', body: 'Representation and long-term career development for digital talent.' },
  { slug: 'media', name: 'ADAMAS Media', focus: 'Media production', body: 'Production, user-generated content and campaign creative for brands and creators.' },
  { slug: 'labs', name: 'ADAMAS Labs', focus: 'Technology & AI', body: 'The technology and AI tooling that sits behind the group’s work.' },
  { slug: 'divafans', name: 'DivaFans', focus: 'Flagship platform', body: 'Our flagship platform. It operates under its own independent brand.' },
  { slug: 'ventures', name: 'ADAMAS Ventures', focus: 'Brand development', body: 'Developing and incubating brands alongside the talent who lead them.' },
  { slug: 'intelligence', name: 'ADAMAS Intelligence', focus: 'Data & insight', body: 'Data and insight that inform creative and commercial decisions.' },
] as const;

export const talentPillars = [
  { title: 'Representation', body: 'A dedicated relationship that looks after a creator’s interests first.' },
  { title: 'Development', body: 'Shaping a voice, a direction and a body of work that can last.' },
  { title: 'Partnerships', body: 'Brand collaborations chosen for fit, not just for reach.' },
  { title: 'Monetization', body: 'Sustainable revenue built around what a creator already does well.' },
] as const;

export const mediaDisciplines = [
  { title: 'Production', body: 'Concept, direction and delivery of original content.' },
  { title: 'UGC', body: 'Creator-made content produced for brand channels.' },
  { title: 'Campaigns', body: 'Creative and talent brought together around a commercial objective.' },
] as const;

export const techThemes = [
  { title: 'Applied AI', body: 'Tooling that supports the people doing the creative work.' },
  { title: 'Platform engineering', body: 'The products our businesses and creators run on.' },
  { title: 'Insight', body: 'Clear signals for better creative and commercial decisions.' },
] as const;

// DivaFans: features and screenshots are shown ONLY when verified material is supplied.
export const divafans = {
  features: [] as { title: string; body: string }[],
  screenshots: [] as { src: string; alt: string; width: number; height: number }[],
};

// Insights: section renders only when approved editorial content exists.
export const insights = [] as { title: string; href: string; category: string; date: string }[];

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Our Businesses', href: '/businesses', mega: true },
  { label: 'Talent Network', href: '/talent' },
  { label: 'For Creators', href: '/creators' },
  { label: 'For Brands', href: '/brands' },
  { label: 'Insights', href: '/insights' },
] as const;
