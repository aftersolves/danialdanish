// Public identity used consistently by page metadata and structured data.
export const SITE_URL = 'https://danialdanish.aftersolves.com/'
export const PROFILE_URL = 'https://www.aftersolves.com/about/leaderships/danial-danish/'
export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/danialddanish'
export const ORGANIZATION_URL = 'https://www.aftersolves.com/'
export const SITE_TITLE = 'Danial Danish | Aftersolves Founder & Software Developer'
export const SITE_DESCRIPTION = 'Danial Danish is a Malaysian software developer and founder of Aftersolves. He leads work on custom software, SaaS products and AI automation.'
export const GITHUB_URL = ORGANIZATION_URL

export const SITE_METADATA = {
  title: { template: '%s | Danial Danish', default: SITE_TITLE },
  description: SITE_DESCRIPTION,
  keywords: ['Danial Danish', 'Aftersolves', 'technology and AI', 'custom software', 'SaaS platforms', 'business systems', 'automation'],
  authors: [{ name: 'Danial Danish', url: PROFILE_URL }],
  creator: 'Danial Danish',
  publisher: 'Aftersolves',
  robots: { index: true, follow: true },
  language: 'en',
  locale: 'en_MY',
  icons: {
    icon: [{ url: '/favicon/danial.svg', sizes: 'any', type: 'image/svg+xml' }],
    apple: [],
    shortcut: [{ url: '/favicon/danial.svg' }]
  },
  openGraph: {
    type: 'website', locale: 'en_MY', siteName: 'Danial Danish', title: SITE_TITLE, description: SITE_DESCRIPTION,
    images: [{ url: '/images/danial-danish.jpg', width: 3408, height: 5120, alt: 'Portrait of Danial Danish, founder of Aftersolves', type: 'image/jpeg' }]
  },
  twitter: { card: 'summary_large_image', site: '', creator: '', title: SITE_TITLE, description: SITE_DESCRIPTION, images: ['/images/danial-danish.jpg'] },
  verification: { google: '', yandex: '', bing: '' }
}

export const SOCIAL_LINKS = { website: ORGANIZATION_URL, leadershipProfile: PROFILE_URL }
export const COMPANY_INFO = {
  name: 'Aftersolves', legalName: 'Aftersolves', url: ORGANIZATION_URL, logo: '/favicon/danial.svg',
  address: { streetAddress: '', addressLocality: 'Kedah', addressRegion: 'Kedah', postalCode: '', addressCountry: 'MY' },
  contactPoint: { telephone: '', contactType: 'customer support', email: 'hello@aftersolves.com' },
  sameAs: [PROFILE_URL]
}
