import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '../config/site.js';

export const cvPageConfig = {
  en: {
    locale: 'en',
    lang: 'en',
    path: '/cv/en',
    sourceFile: 'edgar-vibe-coder-portfolio.html',
    buttonLabel: 'Read CV in English',
    pageTitle: 'CV in English',
    seoTitle: `CV in English | ${SITE_NAME}`,
    seoDescription:
      'Executive CV of Edgar Mancilla Sanchez, Biotech PhD leading regulated operations, analytical laboratories, clinical compliance, commercial strategy, and applied AI.',
    keywords: [
      'Edgar Mancilla Sanchez CV',
      'CV in English',
      'Biotech PhD resume',
      'operations leadership',
      'COFEPRIS compliance',
      'FDA clinical trials',
      'biotechnology',
      'applied AI',
    ],
    headingChecks: ['Executive Summary', 'Professional Experience', 'Education &amp; Languages', 'Applied AI Systems'],
  },
  es: {
    locale: 'es',
    lang: 'es-MX',
    path: '/cv/es',
    sourceFile: 'edgar-vibe-coder-portfolio-es.html',
    buttonLabel: 'Ver CV en español',
    pageTitle: 'CV en español',
    seoTitle: `CV en español | ${SITE_NAME}`,
    seoDescription:
      'CV ejecutivo en español de Edgar Mancilla Sanchez, Doctor en Biotecnología con experiencia en operaciones reguladas, laboratorios analíticos, COFEPRIS, FDA y estrategia comercial.',
    keywords: [
      'Edgar Mancilla Sanchez CV',
      'CV en español',
      'Doctor en Biotecnología',
      'dirección de operaciones',
      'cumplimiento COFEPRIS',
      'estudios clínicos FDA',
      'biotecnología',
      'IA aplicada',
    ],
    headingChecks: ['Resumen Ejecutivo', 'Experiencia Profesional', 'Educación e Idiomas', 'Sistemas de IA Aplicada'],
  },
};

export function getCvPageConfig(locale) {
  return cvPageConfig[locale] ?? cvPageConfig.en;
}

export function getCvAlternateLinks() {
  return [
    { hrefLang: 'en', href: `${SITE_URL}${cvPageConfig.en.path}` },
    { hrefLang: 'es-MX', href: `${SITE_URL}${cvPageConfig.es.path}` },
    { hrefLang: 'x-default', href: `${SITE_URL}${cvPageConfig.en.path}` },
  ];
}

export function buildCvStructuredData(locale) {
  const page = getCvPageConfig(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.pageTitle,
    url: `${SITE_URL}${page.path}`,
    description: page.seoDescription,
    inLanguage: page.lang,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      '@type': 'Person',
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
  };
}
