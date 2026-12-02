import type { Metadata } from 'next';
import { dict, langs, type Lang } from './i18n';
import { homeFaq } from './faq';
import { projects, type Project } from './projects';
import { services, servicePath, servicesBase, type Service } from './services';
import { site } from './site';

export const abs = (path: string) => `${site.url}${path}`;
const locale = (lang: Lang) => (lang === 'pt' ? 'pt_BR' : 'en_US');
const hreflang = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en');

export type PagePaths = { pt: string; en: string };

/** Caminhos equivalentes em cada idioma, para canonical e hreflang. */
export const paths = {
  home: { pt: '/pt/', en: '/en/' } as PagePaths,
  case: (slug: string): PagePaths => ({ pt: `/pt/cases/${slug}/`, en: `/en/cases/${slug}/` }),
  service: (s: Service): PagePaths => ({ pt: servicePath(s, 'pt'), en: servicePath(s, 'en') }),
};

type MetaInput = {
  lang: Lang;
  title: string;
  description: string;
  paths: PagePaths;
  image?: { url: string; alt: string; width?: number; height?: number };
  isHome?: boolean;
};

/** Metadados completos: title, description, canonical, hreflang, Open Graph e Twitter. */
export function buildMetadata({ lang, title, description, paths: p, image, isHome }: MetaInput): Metadata {
  const url = abs(p[lang]);
  const img = image ?? { url: site.ogImage, alt: site.name, width: 1200, height: 630 };
  const imgAbs = img.url.startsWith('http') ? img.url : abs(img.url);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        'pt-BR': abs(p.pt),
        en: abs(p.en),
        // x-default da home aponta para a raiz, que escolhe o idioma pelo navegador.
        'x-default': isHome ? `${site.url}/` : abs(p.pt),
      },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description,
      url,
      locale: locale(lang),
      alternateLocale: [locale(lang === 'pt' ? 'en' : 'pt')],
      images: [{ url: imgAbs, width: img.width ?? 1200, height: img.height ?? 630, alt: img.alt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [imgAbs] },
  };
}

// ---------- JSON-LD ----------
// Regra: só descrever o que existe de verdade e está visível no site.

const id = {
  person: `${site.url}/#person`,
  business: `${site.url}/#business`,
  website: `${site.url}/#website`,
};

const sameAs = () => [site.linkedin, site.github, site.googleBusinessProfile].filter(Boolean);

const address = {
  '@type': 'PostalAddress',
  addressLocality: 'Salvador',
  addressRegion: 'BA',
  addressCountry: 'BR',
};

const jobTitle = { pt: 'Desenvolvedora de software', en: 'Software developer' };

function personNode(lang: Lang) {
  return {
    '@type': 'Person',
    '@id': id.person,
    name: site.name,
    jobTitle: jobTitle[lang],
    url: abs(paths.home[lang]),
    email: site.email,
    telephone: site.phone,
    address,
    knowsAbout: [
      'Web development',
      'Websites',
      'Landing pages',
      'Technical SEO',
      'UX/UI',
      'React',
      'Next.js',
      'TypeScript',
      'WordPress',
    ],
    knowsLanguage: ['pt-BR', 'en'],
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
  };
}

function businessNode(lang: Lang) {
  return {
    '@type': 'ProfessionalService',
    '@id': id.business,
    name: site.name,
    description: dict[lang].metaDescription,
    url: abs(paths.home[lang]),
    image: abs(site.ogImage),
    email: site.email,
    telephone: site.phone,
    address, // cidade-base; sem endereço de rua, por isso não é declarado como negócio com loja física
    areaServed: { '@type': 'Country', name: 'Brasil' },
    founder: { '@id': id.person },
    knowsLanguage: ['pt-BR', 'en'],
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: lang === 'pt' ? 'Serviços' : 'Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name[lang], url: abs(servicePath(s, lang)) },
      })),
    },
  };
}

const websiteNode = (lang: Lang) => ({
  '@type': 'WebSite',
  '@id': id.website,
  url: `${site.url}/`,
  name: site.name,
  inLanguage: lang === 'pt' ? 'pt-BR' : 'en',
  publisher: { '@id': id.person },
});

const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

const faqNode = (lang: Lang, list: { q: { pt: string; en: string }; a: { pt: string; en: string } }[]) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({
    '@type': 'Question',
    name: f.q[lang],
    acceptedAnswer: { '@type': 'Answer', text: f.a[lang] },
  })),
});

export function homeGraph(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      websiteNode(lang),
      personNode(lang),
      businessNode(lang),
      {
        '@type': 'WebPage',
        '@id': `${abs(paths.home[lang])}#webpage`,
        url: abs(paths.home[lang]),
        name: dict[lang].metaTitle,
        description: dict[lang].metaDescription,
        inLanguage: hreflang(lang),
        isPartOf: { '@id': id.website },
        about: { '@id': id.business },
      },
      faqNode(lang, homeFaq),
    ],
  };
}

export function serviceGraph(lang: Lang, s: Service) {
  const url = abs(servicePath(s, lang));
  const t = dict[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name[lang],
        description: s.metaDescription[lang],
        url,
        inLanguage: hreflang(lang),
        provider: { '@id': id.business },
        areaServed: { '@type': 'Country', name: 'Brasil' },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: s.metaTitle[lang],
        description: s.metaDescription[lang],
        inLanguage: hreflang(lang),
        isPartOf: { '@id': id.website },
        mainEntity: { '@id': `${url}#service` },
      },
      breadcrumb([
        { name: t.breadcrumbHome, path: paths.home[lang] },
        { name: t.breadcrumbServices, path: `${paths.home[lang]}#servicos` },
        { name: s.name[lang], path: servicePath(s, lang) },
      ]),
      faqNode(lang, s.faq),
      personNode(lang),
      businessNode(lang),
    ],
  };
}

export function caseGraph(lang: Lang, p: Project) {
  const url = abs(paths.case(p.slug)[lang]);
  const t = dict[lang];
  const image = abs(p.cover);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: p.name,
        description: p.metaDescription[lang],
        url,
        inLanguage: hreflang(lang),
        dateCreated: p.year,
        image,
        creator: { '@id': id.person },
        ...(p.url ? { sameAs: p.url } : {}),
        keywords: p.tech.join(', '),
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: p.metaTitle[lang],
        description: p.metaDescription[lang],
        inLanguage: hreflang(lang),
        isPartOf: { '@id': id.website },
        mainEntity: { '@id': `${url}#work` },
        primaryImageOfPage: { '@type': 'ImageObject', url: image },
      },
      breadcrumb([
        { name: t.breadcrumbHome, path: paths.home[lang] },
        { name: t.breadcrumbCases, path: `${paths.home[lang]}#projetos` },
        { name: p.name, path: paths.case(p.slug)[lang] },
      ]),
      personNode(lang),
    ],
  };
}

/** Todas as URLs indexáveis, com alternativas de idioma, para o sitemap. */
export function sitemapEntries() {
  const entries: { pt: string; en: string; priority: number }[] = [
    { ...paths.home, priority: 1 },
    ...services.map((s) => ({ ...paths.service(s), priority: 0.9 })),
    ...projects.map((p) => ({ ...paths.case(p.slug), priority: 0.7 })),
  ];
  return entries.flatMap((e) =>
    langs.map((lang) => ({
      url: abs(e[lang]),
      priority: e.priority,
      alternates: { languages: { 'pt-BR': abs(e.pt), en: abs(e.en) } },
    })),
  );
}

export { servicesBase };
