// Single source of truth for brand facts, route architecture and homepage content.
// Nothing here may be invented: unknown facts stay empty and the UI hides them.

export const brand = {
  name: 'ADAMAS Talent & Media',
  legalName: 'ADAMAS Talent & Media LLC',
  short: 'ADAMAS',
  tagline: 'Beyond Influence.',
  /** Inbox for the contact / application / brief forms. Empty = forms are shown but switched off. */
  contactEmail: '' as string,
  description:
    'A next-generation talent and media company building creators, brands and the technology that powers the new entertainment economy.',
} as const;

/** active = published · coming-soon = honest placeholder, noindex · private = not built */
export type PublicationState = 'active' | 'coming-soon' | 'private';

export interface RouteDef {
  path: string;
  title: string;
  objective: string;
  state: PublicationState;
}

// The route architecture. Everything is built except Careers (private until there are real vacancies).
// Whether a built page is indexable is decided per page (see `noindex` in pages.ts).
export const routes: RouteDef[] = [
  { path: '/', title: 'Home', objective: 'Cinematic flagship', state: 'active' },
  { path: '/about', title: 'About', objective: 'Architectural editorial narrative', state: 'active' },
  { path: '/businesses', title: 'Our Businesses', objective: 'Interactive ecosystem', state: 'active' },
  { path: '/businesses/talent', title: 'ADAMAS Talent', objective: 'Luxury editorial portfolio', state: 'active' },
  { path: '/businesses/media', title: 'ADAMAS Media', objective: 'Cinematic production showcase', state: 'active' },
  { path: '/businesses/labs', title: 'ADAMAS Labs', objective: 'Technology storytelling', state: 'active' },
  { path: '/businesses/ventures', title: 'ADAMAS Ventures', objective: 'Brand incubation storytelling', state: 'active' },
  { path: '/businesses/intelligence', title: 'ADAMAS Intelligence', objective: 'Refined data visualization', state: 'active' },
  { path: '/talent', title: 'Talent Network', objective: 'Approved talent grid and filtering', state: 'active' },
  { path: '/creators', title: 'For Creators', objective: 'Recruitment benefits and conversion', state: 'active' },
  { path: '/brands', title: 'For Brands', objective: 'Commercial capabilities and campaigns', state: 'active' },
  { path: '/apply', title: 'Creator Application', objective: 'Accessible creator application', state: 'active' },
  { path: '/brand-brief', title: 'Brand Brief', objective: 'Accessible commercial inquiry', state: 'active' },
  { path: '/partnerships', title: 'Partnerships', objective: 'Executive collaboration', state: 'active' },
  { path: '/insights', title: 'Insights', objective: 'Editorial magazine', state: 'active' },
  { path: '/careers', title: 'Careers', objective: 'Real vacancies only', state: 'private' },
  { path: '/contact', title: 'Contact', objective: 'Minimal inquiry experience', state: 'active' },
  { path: '/legal', title: 'Legal', objective: 'Legal center', state: 'active' },
  { path: '/legal/privacy', title: 'Privacy Policy', objective: 'Approved privacy policy', state: 'active' },
  { path: '/legal/terms', title: 'Terms', objective: 'Approved terms', state: 'active' },
  { path: '/legal/cookies', title: 'Cookie Policy', objective: 'Approved cookie policy', state: 'active' },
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

// Business pages. Copy describes what each business does and how it works with the rest of the group.
// No clients, numbers, case studies or product names: those are added only when the owner supplies them.
export type BusinessSlug = (typeof businesses)[number]['slug'];
export interface BusinessPage {
  headline: [string, string];
  intro: string;
  workTitle: string;
  work: readonly { title: string; body: string }[];
  approach: readonly { title: string; body: string }[];
  audiences: readonly { label: string; body: string; cta: string; href: string }[];
  pending: string;
}

export const businessPages: Record<BusinessSlug, BusinessPage> = {
  talent: {
    headline: ['Talent Is the', 'Beginning.'],
    intro: 'Everything the group builds starts with people. ADAMAS Talent represents digital talent and develops their careers for the long term.',
    workTitle: 'How we work with talent',
    work: talentPillars,
    approach: [
      { title: 'The creator comes first', body: 'Decisions are made around the person and the career they want, not around a single deal.' },
      { title: 'Fit before reach', body: 'A partnership has to make sense for the audience that follows the creator.' },
      { title: 'Built to last', body: 'We plan for a body of work and a business, not a moment.' },
    ],
    audiences: [
      { label: 'For creators', body: 'Tell us who you are and what you are building.', cta: 'Apply to ADAMAS', href: '/apply' },
      { label: 'For brands', body: 'Work with the talent we represent.', cta: 'Send a brand brief', href: '/brand-brief' },
    ],
    pending: 'Individual talent profiles will be published once each has been approved.',
  },
  media: {
    headline: ['Culture. Content.', 'Commercial Impact.'],
    intro: 'ADAMAS Media makes the work: original production, creator-made content and campaign creative for brands and creators.',
    workTitle: 'What we make',
    work: mediaDisciplines,
    approach: [
      { title: 'Start from the audience', body: 'The idea is shaped by the people it is for and the place they will see it.' },
      { title: 'Talent and creative together', body: 'The people on screen are part of the idea from the first conversation.' },
      { title: 'Made for the objective', body: 'Every piece of work has a commercial purpose that is agreed before production starts.' },
    ],
    audiences: [
      { label: 'For brands', body: 'Bring us a product, an audience and an objective.', cta: 'Send a brand brief', href: '/brand-brief' },
      { label: 'For creators', body: 'Make work with a production team behind you.', cta: 'For creators', href: '/creators' },
    ],
    pending: 'Selected work will be shown here once it has been cleared for publication.',
  },
  labs: {
    headline: ['Intelligence Behind', 'Influence.'],
    intro: 'ADAMAS Labs builds the technology and AI tooling that sits behind the group’s work.',
    workTitle: 'What we build',
    work: techThemes,
    approach: [
      { title: 'People first, tools second', body: 'Technology is there to support the people doing the creative work, not to replace them.' },
      { title: 'Built for our own businesses', body: 'What we build is used by the group before anything else.' },
      { title: 'Quiet by design', body: 'Good tooling stays out of the way and makes the next decision easier.' },
    ],
    audiences: [
      { label: 'Technology partners', body: 'Talk to us about building together.', cta: 'Partnerships', href: '/partnerships' },
      { label: 'General enquiries', body: 'Ask us about the work behind the work.', cta: 'Work With Us', href: '/contact' },
    ],
    pending: 'Products will be described here once they are ready to be shown.',
  },
  ventures: {
    headline: ['Brands Built With', 'the People Who Lead Them.'],
    intro: 'ADAMAS Ventures develops and incubates brands alongside the talent who lead them.',
    workTitle: 'How a brand takes shape',
    work: [
      { title: 'Concept', body: 'Finding the idea that belongs to a creator and to the audience that follows them.' },
      { title: 'Brand development', body: 'Name, identity and a product worth returning to.' },
      { title: 'Launch', body: 'Bringing the brand to the audience with the group’s media and talent teams.' },
      { title: 'Growth', body: 'Building the brand into a business that can stand on its own.' },
    ],
    approach: [
      { title: 'Led by talent', body: 'The creator is a founder of the brand, not a face attached to it.' },
      { title: 'One group behind it', body: 'Talent, media, technology and insight work on the same brand.' },
      { title: 'Patient', body: 'A brand is developed until it is ready, and not before.' },
    ],
    audiences: [
      { label: 'For partners', body: 'Manufacturing, retail and investment conversations start here.', cta: 'Partnerships', href: '/partnerships' },
      { label: 'For creators', body: 'Have a brand in mind? Tell us about it.', cta: 'Apply to ADAMAS', href: '/apply' },
    ],
    pending: 'Brands will be introduced here as each one is announced.',
  },
  intelligence: {
    headline: ['Clarity Before', 'Creative.'],
    intro: 'ADAMAS Intelligence provides the data and insight that inform the group’s creative and commercial decisions.',
    workTitle: 'What we look at',
    work: [
      { title: 'Audience', body: 'Who is watching, what they respond to and where they spend their time.' },
      { title: 'Creative', body: 'Which ideas and formats are working, and why.' },
      { title: 'Commercial', body: 'What a partnership or a campaign is actually worth.' },
    ],
    approach: [
      { title: 'Evidence over instinct alone', body: 'Good judgement is better when it is informed.' },
      { title: 'Clear, not complicated', body: 'One useful signal is worth more than a dashboard nobody reads.' },
      { title: 'Shared across the group', body: 'What we learn is available to every ADAMAS business.' },
    ],
    audiences: [
      { label: 'For brands', body: 'Start a campaign with a clear view of the audience.', cta: 'For brands', href: '/brands' },
      { label: 'General enquiries', body: 'Ask us how insight shapes the work.', cta: 'Work With Us', href: '/contact' },
    ],
    pending: 'Reports and findings will be published here once approved.',
  },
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
