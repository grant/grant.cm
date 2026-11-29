/**
 * Identity facts for the site, in one place. The header, about section,
 * experience section, footer, meta description, and JSON-LD all read from
 * here, so a job change is: prepend a new entry in data/experience.ts and,
 * if the one-line description of the work changes, update
 * `profileCurrentWork` below. Everything else — homepage copy, meta tags,
 * structured data — follows automatically.
 *
 * `profileCurrentWork` is the plain-text form of the current role's summary
 * (see the matching entry in data/experience.ts). It has to live here as
 * text because the experience summary is JSX and cannot be stringified for
 * the meta description and the about copy; keep the two in sync.
 */

import {currentExperience, currentRole} from './experience';

export const siteUrl = 'https://grant.cm';
export const profileName = 'Grant Timmerman';
// The professional headline in the homepage header. Generic on purpose:
// it describes the craft, not the current employer, so it does not change
// with a job change.
export const profileHeadline = 'Full-Stack Software Engineer';
export const profileImage = `${siteUrl}/images/profile.png`;

// Derived from the most recent experience entry — never a second literal.
export const profileEmployer = currentExperience.company;
export const profileJobTitle = currentRole.title;
export const profileCurrentWork = 'building real-time voice AI';

export const siteDescription =
  'Grant Timmerman is a full-stack software engineer and open source ' +
  `enthusiast ${profileCurrentWork} at ${profileEmployer}.`;

/** A public profile link, shown in the footer and in the JSON-LD sameAs. */
export interface ProfileLink {
  label: string;
  href: string;
}

export const profileLinks: ProfileLink[] = [
  {label: 'GitHub', href: 'https://www.github.com/grant'},
  {label: 'LinkedIn', href: 'https://www.linkedin.com/in/granttimmerman'},
  {label: 'Twitter', href: 'https://www.twitter.com/granttimmerman'},
  {label: 'Medium', href: 'https://medium.com/@granttimmerman'},
];

// Machine-readable identity for the home page (rendered by pages/index.tsx).
// Every fact here is also visible on the site: name, role, employer, and the
// public profile links in the footer.
export const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://grant.cm/#person',
    name: profileName,
    jobTitle: profileJobTitle,
    description: siteDescription,
    image: profileImage,
    url: siteUrl,
    worksFor: {
      '@type': 'Organization',
      name: profileEmployer,
    },
    sameAs: profileLinks.map(link => link.href),
  },
};
