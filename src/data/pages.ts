// Content for the non-home, non-business pages, rendered by components/ContentPage.astro.
// Same rule as site.ts: nothing invented. No people, clients, numbers, addresses or case studies.
import { brand, businesses, talentPillars, mediaDisciplines, insights } from './site';

type Item = { title: string; body: string };
type Card = { label: string; body: string; cta: string; href: string };
export type Field =
  | { name: string; label: string; type: 'text' | 'email' | 'url'; required?: boolean; autocomplete?: string; hint?: string }
  | { name: string; label: string; type: 'textarea'; required?: boolean; hint?: string }
  | { name: string; label: string; type: 'select'; options: string[]; required?: boolean };
export type Section =
  | { kind: 'rows'; eyebrow: string; title: string; items: readonly Item[]; note?: string }
  | { kind: 'principles'; eyebrow: string; title: [string, string]; items: readonly Item[] }
  | { kind: 'cards'; title: string; cards: readonly Card[] }
  | { kind: 'statement'; eyebrow: string; title: [string, string]; paragraphs: string[]; link?: { label: string; href: string } }
  | { kind: 'empty'; title: string; body: string }
  | { kind: 'form'; id: string; title: string; subject: string; submit: string; closed: string; fields: Field[] }
  | { kind: 'prose'; updated: string; blocks: { heading: string; paragraphs: string[] }[] }
  | { kind: 'links'; links: readonly { label: string; body: string; href: string }[] };
export interface ContentPage {
  eyebrow: string;
  headline: [string, string];
  lead: string;
  description: string;
  actions?: { label: string; href: string }[];
  crumb?: { label: string; href: string };
  noindex?: boolean;
  compact?: boolean;
  sections: Section[];
}

const creatorCard: Card = { label: 'For creators', body: 'Tell us who you are and what you are building.', cta: 'Apply to ADAMAS', href: '/apply' };
const brandCard: Card = { label: 'For brands', body: 'Share your objective and we will come back to you.', cta: 'Send a brand brief', href: '/brand-brief' };
const contactCard: Card = { label: 'Everything else', body: 'Partnerships, press and general enquiries.', cta: 'Contact us', href: '/contact' };
const UPDATED = '10 December 2026';

export const pages: Record<string, ContentPage> = {
  '/about': {
    eyebrow: 'About',
    headline: ['Built for a World', 'Beyond Influence.'],
    lead: 'ADAMAS Talent & Media brings talent, media and technology together under one roof — because the people who shape culture need more than representation.',
    description: 'About ADAMAS Talent & Media LLC: a talent and media company building creators, brands and the technology behind them.',
    actions: [{ label: 'Our Businesses', href: '/businesses' }, { label: 'Work With Us', href: '/contact' }],
    sections: [
      { kind: 'statement', eyebrow: 'Who we are', title: ['One group.', 'One direction.'], paragraphs: [
        brand.description,
        'We build talent, the brands that grow around them, and the technology that powers the next generation of digital influence. Each part of the group is designed to strengthen the others.',
      ], link: { label: 'See the five businesses', href: '/businesses' } },
      { kind: 'rows', eyebrow: 'What we do', title: 'Five disciplines, one company', items: businesses.map((b) => ({ title: b.focus, body: b.body })) },
      { kind: 'principles', eyebrow: 'Approach', title: ['What we', 'hold to.'], items: [
        { title: 'People first', body: 'Everything we build starts with the talent we work with.' },
        { title: 'Built together', body: 'Talent, media, technology and insight work as one group rather than separate agencies.' },
        { title: 'For the long term', body: 'We are interested in careers, brands and products that last.' },
      ] },
      { kind: 'cards', title: 'Work with ADAMAS', cards: [creatorCard, brandCard] },
    ],
  },
  '/talent': {
    eyebrow: 'Talent Network',
    headline: ['The People', 'Behind the Work.'],
    lead: 'The Talent Network is where the creators ADAMAS represents are introduced. A profile is published only once the person it belongs to has approved it.',
    description: 'The ADAMAS Talent Network: the creators represented by ADAMAS Talent & Media.',
    actions: [{ label: 'Apply to ADAMAS', href: '/apply' }, { label: 'ADAMAS Talent', href: '/businesses/talent' }],
    sections: [
      { kind: 'empty', title: 'Profiles are being prepared.', body: 'No profiles have been published yet. They will appear here one by one as each is approved.' },
      { kind: 'rows', eyebrow: 'ADAMAS Talent', title: 'How we work with talent', items: talentPillars },
      { kind: 'cards', title: 'Join or work with the network', cards: [creatorCard, { ...brandCard, body: 'Looking for talent for a campaign? Start with a brief.' }] },
    ],
  },
  '/creators': {
    eyebrow: 'For Creators',
    headline: ['Build a Career,', 'Not Just an Audience.'],
    lead: 'ADAMAS works with creators who want more than the next deal: representation, development and a group of businesses built to support what they make.',
    description: 'For creators: representation, development, partnerships and monetization with ADAMAS Talent & Media.',
    actions: [{ label: 'Apply to ADAMAS', href: '/apply' }, { label: 'How we work', href: '#section-0' }],
    sections: [
      { kind: 'rows', eyebrow: 'Representation', title: 'What working with us means', items: talentPillars },
      { kind: 'rows', eyebrow: 'The group behind you', title: 'More than a management company', items: businesses.filter((b) => b.slug !== 'talent').map((b) => ({ title: b.name, body: b.body })) },
      { kind: 'principles', eyebrow: 'Approach', title: ['What you can', 'expect.'], items: [
        { title: 'Your interests first', body: 'Decisions are made around you and the career you want.' },
        { title: 'Fit before reach', body: 'We look for partnerships that make sense for your audience.' },
        { title: 'A real review', body: 'Applications are read by our talent team, not filtered by a number.' },
      ] },
      { kind: 'cards', title: 'Next step', cards: [creatorCard, contactCard] },
    ],
  },
  '/brands': {
    eyebrow: 'For Brands',
    headline: ['Talent, Content and Campaigns', 'in One Brief.'],
    lead: 'Share your objective once. Our talent and media teams come back with how they can help — the people, the creative and the plan.',
    description: 'For brands: talent partnerships, production, creator-made content and campaigns with ADAMAS Talent & Media.',
    actions: [{ label: 'Send a brand brief', href: '/brand-brief' }, { label: 'What we offer', href: '#section-0' }],
    sections: [
      { kind: 'rows', eyebrow: 'What we offer', title: 'One team for the whole campaign', items: [
        { title: 'Talent partnerships', body: 'Collaborations with the talent we represent, chosen for fit with your audience.' },
        ...mediaDisciplines,
        { title: 'Insight', body: 'Data and insight that inform the creative and the commercial decisions.' },
      ], note: 'Selected work will be shown here once it has been cleared for publication.' },
      { kind: 'principles', eyebrow: 'Approach', title: ['How we', 'work.'], items: [
        { title: 'Start with the objective', body: 'We agree what the work is for before anything is made.' },
        { title: 'Fit before reach', body: 'The right voice for your audience matters more than the biggest one.' },
        { title: 'One brief, one team', body: 'Talent, production and insight are planned together.' },
      ] },
      { kind: 'cards', title: 'Next step', cards: [brandCard, { label: 'Partnerships', body: 'Looking for something longer-term than a campaign?', cta: 'Partnerships', href: '/partnerships' }] },
    ],
  },
  '/partnerships': {
    eyebrow: 'Partnerships',
    headline: ['The Future Is', 'Built Together.'],
    lead: 'ADAMAS works with companies that want to build something lasting with talent, media and technology.',
    description: 'Partnerships with ADAMAS Talent & Media: brand, technology and venture collaborations.',
    actions: [{ label: 'Start a conversation', href: '/contact' }],
    sections: [
      { kind: 'rows', eyebrow: 'Ways to work together', title: 'Where partnerships begin', items: [
        { title: 'Brand partnerships', body: 'Longer-term collaborations between a brand and the talent we represent.' },
        { title: 'Technology partnerships', body: 'Building or integrating tools with ADAMAS Labs.' },
        { title: 'Venture partnerships', body: 'Manufacturing, retail and investment conversations around the brands ADAMAS Ventures develops.' },
      ] },
      { kind: 'cards', title: 'Next step', cards: [contactCard, brandCard] },
    ],
  },
  '/insights': {
    eyebrow: 'Insights',
    headline: ['Notes From', 'the Group.'],
    lead: 'Writing from across ADAMAS on talent, media and the technology behind them.',
    description: 'Insights from ADAMAS Talent & Media.',
    noindex: insights.length === 0,
    sections: [
      { kind: 'empty', title: 'Nothing has been published yet.', body: 'Articles will appear here once they have been written and approved.' },
      { kind: 'cards', title: 'In the meantime', cards: [{ label: 'The ecosystem', body: 'See how the five ADAMAS businesses fit together.', cta: 'Our Businesses', href: '/businesses' }, contactCard] },
    ],
  },
  '/contact': {
    eyebrow: 'Contact',
    headline: ['Work', 'With Us.'],
    lead: 'Tell us who you are and what you have in mind, and the right team will pick it up.',
    description: 'Contact ADAMAS Talent & Media.',
    compact: true,
    sections: [
      { kind: 'form', id: 'contact', title: 'Send a message', subject: 'Enquiry', submit: 'Send message', closed: 'Our contact form is not open yet. It will be switched on here shortly.', fields: [
        { name: 'Name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
        { name: 'Email', label: 'Email address', type: 'email', required: true, autocomplete: 'email' },
        { name: 'Topic', label: 'What is this about?', type: 'select', required: true, options: ['Creator', 'Brand', 'Partnership', 'Press', 'Something else'] },
        { name: 'Message', label: 'Message', type: 'textarea', required: true },
      ] },
      { kind: 'cards', title: 'Looking for something specific?', cards: [creatorCard, brandCard] },
    ],
  },
  '/apply': {
    eyebrow: 'Creator Application',
    headline: ['Apply to', 'ADAMAS.'],
    lead: 'Tell us who you are and what you are building. Applications are reviewed by our talent team.',
    description: 'Apply to be represented by ADAMAS Talent & Media.',
    crumb: { label: 'For Creators', href: '/creators' },
    compact: true,
    sections: [
      { kind: 'form', id: 'apply', title: 'Your application', subject: 'Creator application', submit: 'Send application', closed: 'Applications are not open yet. The form below shows what we will ask for; it will be switched on here shortly.', fields: [
        { name: 'Name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
        { name: 'Email', label: 'Email address', type: 'email', required: true, autocomplete: 'email' },
        { name: 'Main platform', label: 'Main platform', type: 'select', required: true, options: ['Instagram', 'TikTok', 'YouTube', 'Other'] },
        { name: 'Profile link', label: 'Link to your profile', type: 'url', required: true, hint: 'The full address, starting with https://' },
        { name: 'About', label: 'What are you building?', type: 'textarea', required: true, hint: 'What you make, who it is for and where you want to take it.' },
      ] },
    ],
  },
  '/brand-brief': {
    eyebrow: 'Brand Brief',
    headline: ['Send a', 'Brand Brief.'],
    lead: 'Share your objective and we will come back with how our talent and media teams can help.',
    description: 'Send a brand brief to ADAMAS Talent & Media.',
    crumb: { label: 'For Brands', href: '/brands' },
    compact: true,
    sections: [
      { kind: 'form', id: 'brief', title: 'Your brief', subject: 'Brand brief', submit: 'Send brief', closed: 'Brand briefs are not open yet. The form below shows what we will ask for; it will be switched on here shortly.', fields: [
        { name: 'Name', label: 'Your name', type: 'text', required: true, autocomplete: 'name' },
        { name: 'Company', label: 'Company', type: 'text', required: true, autocomplete: 'organization' },
        { name: 'Email', label: 'Work email', type: 'email', required: true, autocomplete: 'email' },
        { name: 'Objective', label: 'What do you want to achieve?', type: 'textarea', required: true, hint: 'The product, the audience and what success looks like.' },
        { name: 'Timing', label: 'Timing', type: 'text', hint: 'Optional. When the work needs to go live.' },
        { name: 'Budget', label: 'Budget range', type: 'text', hint: 'Optional.' },
      ] },
    ],
  },
  '/legal': {
    eyebrow: 'Legal',
    headline: ['Legal', 'Centre.'],
    lead: `The policies that apply to this website, published by ${brand.legalName}.`,
    description: 'Legal information for the ADAMAS Talent & Media website.',
    noindex: true,
    compact: true,
    sections: [
      { kind: 'links', links: [
        { label: 'Privacy Policy', body: 'What this website collects and what it does not.', href: '/legal/privacy' },
        { label: 'Terms', body: 'The terms for using this website.', href: '/legal/terms' },
        { label: 'Cookie Policy', body: 'This website does not set cookies.', href: '/legal/cookies' },
      ] },
    ],
  },
  // Legal text below is a plain-language draft describing how the site actually behaves.
  // It has NOT been reviewed by a lawyer (owner informed 2026-12-10); pages stay noindex until it has.
  '/legal/privacy': {
    eyebrow: 'Legal',
    headline: ['Privacy', 'Policy.'],
    lead: 'This page explains what this website collects about you. The short version: very little.',
    description: 'Privacy policy for the ADAMAS Talent & Media website.',
    crumb: { label: 'Legal', href: '/legal' },
    noindex: true,
    compact: true,
    sections: [
      { kind: 'prose', updated: UPDATED, blocks: [
        { heading: 'Who we are', paragraphs: [`This website is published by ${brand.legalName} (“ADAMAS”, “we”).`] },
        { heading: 'What this website collects', paragraphs: [
          'This website has no accounts, no analytics, no advertising trackers and no cookies. Its fonts and scripts are served from this website itself, so your browser is not sent to third-party services when you read it.',
          'Like almost every website, the servers that deliver these pages are run by a hosting provider, which may record standard technical logs — such as IP address, browser type and the time of a request — in order to operate and secure the service.',
        ] },
        { heading: 'Forms', paragraphs: [
          'The contact, creator application and brand brief forms are not open yet. When they are, the information you choose to send will be used only to reply to you and to consider your enquiry, application or brief. This policy will be updated before the forms are switched on.',
        ] },
        { heading: 'Sharing', paragraphs: ['We do not sell personal information.'] },
        { heading: 'Changes', paragraphs: ['If this website starts to collect more than is described here, this page will be updated first. The date at the top shows when it last changed.'] },
        { heading: 'Questions', paragraphs: ['If you have a question about your information, please get in touch through the contact page.'] },
      ] },
    ],
  },
  '/legal/terms': {
    eyebrow: 'Legal',
    headline: ['Terms', 'of Use.'],
    lead: 'The terms that apply when you use this website.',
    description: 'Terms of use for the ADAMAS Talent & Media website.',
    crumb: { label: 'Legal', href: '/legal' },
    noindex: true,
    compact: true,
    sections: [
      { kind: 'prose', updated: UPDATED, blocks: [
        { heading: 'About these terms', paragraphs: [`This website is published by ${brand.legalName}. By using it you agree to these terms. If you do not agree, please do not use the website.`] },
        { heading: 'Information on this website', paragraphs: ['This website describes ADAMAS and its businesses in general terms. It is provided for information only and is not an offer, a contract or professional advice. We try to keep it accurate and up to date but do not promise that it is complete or free of errors.'] },
        { heading: 'Ownership', paragraphs: [`Unless stated otherwise, the content of this website — including text, design, and the ADAMAS name and marks — belongs to ${brand.legalName}. You may view and share links to it. Please do not copy or reuse it commercially without our written permission.`] },
        { heading: 'Acceptable use', paragraphs: ['Please do not misuse this website: do not attempt to disrupt it, gain unauthorised access to it or use it for anything unlawful.'] },
        { heading: 'Links', paragraphs: ['Where this website links to other websites, we are not responsible for their content or practices.'] },
        { heading: 'Liability', paragraphs: ['This website is provided “as is”. To the extent permitted by law, ADAMAS is not liable for loss arising from your use of, or reliance on, this website.'] },
        { heading: 'Changes', paragraphs: ['We may update these terms. The date at the top shows when they last changed.'] },
      ] },
    ],
  },
  '/legal/cookies': {
    eyebrow: 'Legal',
    headline: ['Cookie', 'Policy.'],
    lead: 'This website does not set cookies.',
    description: 'Cookie policy for the ADAMAS Talent & Media website.',
    crumb: { label: 'Legal', href: '/legal' },
    noindex: true,
    compact: true,
    sections: [
      { kind: 'prose', updated: UPDATED, blocks: [
        { heading: 'What we use', paragraphs: ['This website does not use cookies, local storage or similar technologies to identify or track you. It has no analytics and no advertising scripts, which is why you are not shown a cookie banner.'] },
        { heading: 'If that changes', paragraphs: ['If we add anything that stores information on your device, this page will be updated first, and you will be asked for consent where the law requires it.'] },
      ] },
    ],
  },
};
