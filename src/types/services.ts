export interface ServiceH1 {
  muted: string;
  highlight: string;
  suffix?: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceUseCase {
  title: string;
  description: string;
}

export interface ServiceExplainer {
  heading: string;
  body: string;
}

export interface ServiceStat {
  value: string;
  label: string;
  source: string;
  sourceUrl?: string;
}

export interface ServiceComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface ServiceGlossaryTerm {
  term: string;
  definition: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  description: string;
  badge: string;
  h1: ServiceH1;
  valueProposition: string;
  explainer: ServiceExplainer;
  ctaText: string;
  ctaHref: string;
  // Optional second hero button, shown beside the primary CTA.
  secondaryCta?: {
    text: string;
    href: string;
  };
  differentiator: {
    heading: string;
    intro: string;
    painPoints: Array<{
      title: string;
      description: string;
    }>;
  };
  features: {
    heading: string;
    items: ServiceFeature[];
  };
  process: {
    heading: string;
    steps: ServiceProcessStep[];
  };
  useCases: {
    heading: string;
    items: ServiceUseCase[];
  };
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedServices: string[];
  // WordPress post slugs most relevant to this service, shown first in the
  // "From our insights" block. Slugs that no longer exist are skipped.
  relatedInsights?: string[];
  // Optional, citation-oriented sections. Rendered only when present, so other
  // service pages are unaffected. Built for GEO: LLMs preferentially extract
  // sourced stats, comparison tables, and defined-term glossaries.
  keyStats?: {
    heading: string;
    intro?: string;
    stats: ServiceStat[];
  };
  comparison?: {
    heading: string;
    intro?: string;
    leftLabel: string;
    rightLabel: string;
    rows: ServiceComparisonRow[];
  };
  // Second table in the same shape as `comparison`: one row per alternative
  // name for the service (dimension), what people mean by it (left) and what
  // we deliver for it (right).
  terminology?: {
    heading: string;
    intro?: string;
    leftLabel: string;
    rightLabel: string;
    rows: ServiceComparisonRow[];
  };
  glossary?: {
    heading: string;
    intro?: string;
    terms: ServiceGlossaryTerm[];
  };
  jsonLd: {
    serviceName: string;
    serviceDescription: string;
    serviceType: string;
    // Other names the service is searched for; emitted as schema.org alternateName.
    alternateNames?: string[];
    // "From" price per month; emitted as an Offer on the Service node.
    monthlyMinPrice?: { amount: number; currency: string; taxIncluded: boolean };
  };
}
