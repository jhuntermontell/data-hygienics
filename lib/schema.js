// Structured data for every page. The founder's facts come from PERSON in
// lib/content/studio.js and the public profiles from SOCIAL in lib/site.js
// (relative imports of import-free modules, so this file stays loadable in
// plain Node).
import { PERSON, STUDIO } from './content/studio.js'
import { SOCIAL } from './site.js'

const SITE_URL = 'https://datahygienics.com'

// One id for Hunter, shared by the Person on /about and the founder on the
// organization, so search engines read them as the same person.
const PERSON_ID = `${SITE_URL}/about#hunter-montell`

// Credentials a visitor can check for themselves: the ones with a public
// verification link (today, CompTIA Security+ on Credly).
function checkableCredentials() {
  return PERSON.credentials
    .filter((credential) => credential.url)
    .map((credential) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: credential.name,
      url: credential.url,
    }))
}

export function articleSchema({ title, description, slug, lastReviewed, datePublished }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: `https://datahygienics.com${slug}`,
    datePublished,
    dateModified: lastReviewed,
    author: {
      '@type': 'Organization',
      name: 'Data Hygienics',
      url: 'https://datahygienics.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Data Hygienics',
      url: 'https://datahygienics.com',
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.tldr-block', 'h1', 'h2'],
    },
  }
}

export function faqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: answer,
      },
    })),
  }
}

export function howToSchema({ name, description, steps }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  }
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Data Hygienics',
    url: 'https://datahygienics.com',
    // Hunter Montell's studio first (studio plan of Dec 15, 2026, section 1),
    // then the free tools and library, which stay live.
    description: "Hunter Montell's studio for US churches, nonprofits and small businesses: he puts an organization's domain, email, website and payment accounts back in its own name, locks them down, and stays answerable for them afterward. The free security tools and research library he built stay free.",
    knowsAbout: [
      'Account ownership and access for small organizations',
      'Email authentication',
      'Website rescue and setup',
      'AI use policies for small organizations',
      'AI security',
      'AI-enabled fraud and scams',
      'Digital hygiene',
      'Digital sovereignty',
      'Small business cybersecurity',
      'Household cybersecurity',
    ],
    founder: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: PERSON.name,
      url: `${SITE_URL}/about`,
      jobTitle: PERSON.jobTitle,
    },
    // The studio's public profiles, from SOCIAL in lib/site.js (the same
    // list the footer's follow link reads). Add a profile there once its
    // page exists.
    sameAs: Object.values(SOCIAL).map((profile) => profile.href),
  }
}

// Hunter Montell, for /about. The employer named here is the studio only:
// never add a current or past employer to this object.
export function personSchema() {
  const photo = PERSON.portrait
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: PERSON.name,
    url: `${SITE_URL}/about`,
    jobTitle: PERSON.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: STUDIO.name,
      url: SITE_URL,
    },
    hasCredential: checkableCredentials(),
    ...(photo?.src ? { image: `${SITE_URL}${photo.src}` } : {}),
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `https://datahygienics.com${path}`,
    })),
  }
}

export function collectionPageSchema({ name, description, path, items = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `https://datahygienics.com${path}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map(({ name: itemName, path: itemPath }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: itemName,
        url: `https://datahygienics.com${itemPath}`,
      })),
    },
  }
}

export function definedTermSetSchema(entries) {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    name: 'Data Hygienics Glossary',
    url: 'https://datahygienics.com/glossary',
    hasDefinedTerm: entries.map((entry) => ({
      '@type': 'DefinedTerm',
      name: entry.term,
      description: entry.shortDef,
      url: `https://datahygienics.com/glossary#term-${entry.slug}`,
      inDefinedTermSet: 'https://datahygienics.com/glossary',
    })),
  }
}
