export type PageTab =
  | 'home'
  | 'oman'
  | 'location'
  | 'export'
  | 'seo-page'
  | 'about'
  | 'products'
  | 'why-us'
  | 'knowledge'
  | 'gallery'
  | 'inquiry'
  | 'contact';

export type SeoPageKind = 'product' | 'industry';

export interface SeoLandingPageData {
  slug: string;
  path: string;
  aliases?: string[];
  kind: SeoPageKind;
  breadcrumbLabel: string;
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  h1: string;
  heroEyebrow: string;
  heroSubtitle: string;
  heroImage: string;
  introHeading: string;
  introParagraphs: string[];
  rangeHeading: string;
  rangeItems: string[];
  linkedCategory: ProductCategory;
  linkedProductIds: string[];
  materialsHeading: string;
  materialsParagraphs: string[];
  materialTags: string[];
  applicationsHeading: string;
  applications: string[];
  whyChooseHeading: string;
  whyChoosePoints: string[];
  specs: { label: string; value: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonLabel: string;
  inquirySubject: string;
}

export interface SelectedLocation {
  stateSlug: string;
  citySlug?: string;
}

export type InternationalRegionId = 'tier-1' | 'middle-east' | 'uae-emirates' | 'africa';

export interface SelectedExportTarget {
  regionSlug?: InternationalRegionId;
  countrySlug?: string;
  emirateSlug?: string;
}

export type ProductCategory = 'roller' | 'frame' | 'pulley' | 'gears' | 'spares';

export interface ProductCategoryMeta {
  id: ProductCategory;
  name: string;
  seoTitle: string;
  metaDescription: string;
  tagline: string;
  image: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  seoTitle?: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  applications?: string[];
  ctaLabel?: string;
  image: string;
  specifications?: Record<string, string>;
}

export interface InquiryFormData {
  fullName: string;
  companyName: string;
  email: string;
  mobile: string;
  productInterested: string;
  quantity: string;
  specifications: string;
  message: string;
}

export interface IndustryServed {
  id: string;
  name: string;
  seoTitle: string;
  description: string;
  iconName: string;
  image: string;
  components?: string[];
  applications?: string[];
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  metaDescription: string;
  category: 'Sizing & Charts' | 'Selection Guides' | 'Manufacturing & QA' | 'Maintenance & Industry';
  keyPoints: string[];
  summary: string;
}
