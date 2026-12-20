import { SITE, CITY_BASE } from '../data/site.js';
import { CITIES, resolveCity } from '../data/cities.js';
import { FAQS } from '../data/faqs.js';

const PAGES = {
  '/': {
    title: 'Digi Todos: free daily and weekly to-do list, no sign-up',
    description:
      'A free to-do list for daily, weekly and one-off tasks. Works offline, needs no account and keeps your tasks on your own device. Open it for your city.',
  },
  '/features': {
    title: 'Features: repeating tasks, filters and offline use | Digi Todos',
    description:
      'See what Digi Todos does: daily and weekly tasks that reset themselves, quick filters, reordering, undo, offline use and installing on your phone.',
  },
  [CITY_BASE]: {
    title: 'To-do list app by city | Digi Todos',
    description: 'Find your city and open a free to-do list. Search by name, browse by country or use your location.',
  },
  '/about': {
    title: 'About us: who makes Digi Todos and why',
    description: 'Digi Todos is a free, open source to-do list made by Darshan Navadiya, a full stack developer from Anand, Gujarat. Read why it exists and what you can count on.',
  },
  '/faq': {
    title: 'Questions and answers | Digi Todos',
    description: 'Answers about price, accounts, where tasks are saved, repeating tasks, offline use, installing the app and location.',
  },
  '/contact': {
    title: 'Contact and bug reports | Digi Todos',
    description: 'Report a bug, share an idea or ask a question about Digi Todos. Write it here and send it from your own email.',
  },
  '/privacy': {
    title: 'Privacy policy | Digi Todos',
    description: 'Your tasks stay in your browser. Read what Digi Todos stores, how location is used and what our host may log.',
  },
  '/terms': {
    title: 'Terms of use | Digi Todos',
    description: 'The terms for using Digi Todos, a free to-do list provided as is.',
  },
  '/mit-license': {
    title: 'MIT License | Digi Todos',
    description: 'The code of Digi Todos is open source under the MIT License. Read what you can do with it and the full license text.',
  },
  '/app': {
    title: 'My todos | Digi Todos',
    description: 'Open your to-do list. Add daily, weekly and one-off tasks, saved on this device.',
  },
};

export const CITY_PATHS = CITIES.map((city) => `${CITY_BASE}/${city.slug}`);
export const STATIC_PATHS = [...Object.keys(PAGES), ...CITY_PATHS];

const breadcrumb = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: SITE.url + path,
  })),
});

const jsonLdFor = (path) => {
  if (path === '/') {
    return {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: SITE.name,
      url: `${SITE.url}/`,
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      author: { '@type': 'Person', name: SITE.author, url: SITE.portfolio, sameAs: SITE.profile },
      license: `${SITE.url}/mit-license`,
    };
  }
  if (path === '/faq') {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map(({ q, a }) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    };
  }
  return null;
};

export const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

const decode = (text) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return '';
  }
};

/** The single source for every page's title, description and other head tags. */
export const getSeo = (pathname) => {
  const path = normalizePath(pathname);
  const page = PAGES[path];
  if (page) {
    return { ...page, canonical: SITE.url + path, index: true, jsonLd: jsonLdFor(path) };
  }
  const match = path.match(/^\/todo-app\/([^/]+)$/);
  const city = match && resolveCity(decode(match[1]));
  if (city) {
    const cityPath = `${CITY_BASE}/${city.slug}`;
    return {
      title: `To-do list app for ${city.name}: free daily planner | ${SITE.name}`,
      description: `Plan your day in ${city.name} with a free to-do list. Daily, weekly and one-off tasks, ready-made lists, no account, and it works offline.`,
      canonical: SITE.url + cityPath,
      // Any name can be typed into the URL, so only listed cities go to search engines.
      index: city.listed,
      jsonLd: city.listed ? breadcrumb(['Cities', CITY_BASE], [city.name, cityPath]) : null,
    };
  }
  return {
    title: `Page not found | ${SITE.name}`,
    description: 'This page does not exist.',
    canonical: null,
    index: false,
    jsonLd: null,
  };
};

const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Head tags as HTML. Used at build time. The browser swaps them on navigation. */
export const renderSeo = (seo) => {
  const image = `${SITE.url}/og-image.png`;
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta data-seo name="description" content="${escape(seo.description)}" />`,
    `<meta data-seo name="robots" content="${seo.index ? 'index, follow' : 'noindex, follow'}" />`,
    `<meta data-seo property="og:type" content="website" />`,
    `<meta data-seo property="og:site_name" content="${SITE.name}" />`,
    `<meta data-seo property="og:title" content="${escape(seo.title)}" />`,
    `<meta data-seo property="og:description" content="${escape(seo.description)}" />`,
    `<meta data-seo property="og:image" content="${image}" />`,
    `<meta data-seo property="og:image:width" content="1200" />`,
    `<meta data-seo property="og:image:height" content="630" />`,
    `<meta data-seo name="twitter:card" content="summary_large_image" />`,
  ];
  if (seo.canonical) {
    tags.push(`<link data-seo rel="canonical" href="${escape(encodeURI(seo.canonical))}" />`);
    tags.push(`<meta data-seo property="og:url" content="${escape(encodeURI(seo.canonical))}" />`);
  }
  if (seo.jsonLd) {
    tags.push(`<script data-seo type="application/ld+json">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return tags.join('\n    ');
};

export const applySeo = (seo) => {
  document.title = seo.title;
  document.head.querySelectorAll('[data-seo]').forEach((node) => node.remove());
  const template = document.createElement('template');
  template.innerHTML = renderSeo(seo);
  template.content.querySelector('title').remove();
  document.head.append(template.content);
};
