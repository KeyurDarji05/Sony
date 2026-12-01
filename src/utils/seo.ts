import {
  InternationalRegionId,
  PageTab,
  ProductCategory,
  SelectedExportTarget,
  SelectedLocation,
} from '../types';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { INDIA_STATE_COVERAGE, getStateBySlug, getCityBySlug } from '../data/indiaLocationsData';
import {
  EXPORT_REGIONS,
  getExportMarket,
  getExportMarketByAnySlug,
  getMarketsByRegion,
  UAE_EMIRATES,
} from '../data/internationalLocationsData';
import { getSeoLandingPageBySlug } from '../data/seoPagesData';

export const SITE_CANONICAL_ORIGIN = 'https://sonyengineers.com';

export interface PageSEOConfig {
  title: string;
  description: string;
  path: string;
  keywords?: string;
}

export interface ParsedRoute {
  tab: PageTab;
  category: 'all' | ProductCategory;
  location: SelectedLocation | null;
  exportTarget: SelectedExportTarget | null;
  seoPageSlug: string | null;
}

export const PAGE_SEO_MAP: Record<Exclude<PageTab, 'location' | 'export' | 'seo-page'>, PageSEOConfig> = {
  home: {
    title: 'Conveyor Roller Manufacturer in India | Sony Engineers',
    description:
      'Sony Engineers manufactures industrial conveyor rollers, idlers, pulleys and material handling components in India. Explore custom-engineered solutions and request a quotation.',
    path: '/',
    keywords:
      'Conveyor Roller Manufacturer in India, Industrial Conveyor Roller Manufacturer, Conveyor Idler Manufacturer, Conveyor Pulley Manufacturer, Material Handling Equipment Manufacturer',
  },
  oman: {
    title: 'Conveyor Roller & Idler Supplier in Oman & Middle East | Sony Engineers',
    description:
      'Leading manufacturer & exporter of MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, gears and spares for Oman (Muscat, Sohar, Salalah, Duqm) & Middle East industries.',
    path: '/oman',
    keywords:
      'Conveyor Roller Supplier in Oman, Conveyor Idler Manufacturer Oman, Conveyor Pulley Supplier Muscat, Industrial Conveyor Rollers Sohar, Stone Crusher Conveyor Rollers Oman, Mining Conveyor Components Middle East, Gypsum Quarry Conveyor Idlers Salalah, Conveyor Exporter India to Oman',
  },
  about: {
    title: 'About Sony Engineers | Conveyor Roller Manufacturer Since 2000',
    description:
      'Learn about Sony Engineers, an established industrial conveyor roller, idler, pulley and material handling equipment manufacturer in Anand, Gujarat, India.',
    path: '/about-us',
  },
  products: {
    title: 'Conveyor Rollers, Idlers, Frames & Pulleys Manufacturer in India | Sony Engineers',
    description:
      'Explore MS conveyor rollers, impact rollers, carrying frames, self-aligning idlers, head & tail pulleys, industrial gears and conveyor spare parts from Sony Engineers.',
    path: '/products',
  },
  'why-us': {
    title: 'Why Choose Sony Engineers | Industrial Conveyor Components Manufacturer',
    description:
      'Over 25 years of industrial conveyor roller, idler, frame and pulley manufacturing expertise in Gujarat, India. Built on quality and dependable engineering since 2000.',
    path: '/why-choose-us',
  },
  knowledge: {
    title: 'Conveyor Roller Technical Knowledge Centre & Selection Guides | Sony Engineers',
    description:
      'Technical guides on conveyor roller size charts, idler dimensions, load capacity, bearing selection, MS vs HDPE rollers, and maintenance for industrial conveyors.',
    path: '/knowledge-centre',
  },
  gallery: {
    title: 'Sony Engineers – Conveyor Manufacturing Facility & Product Gallery',
    description:
      'View our manufacturing facility in GIDC, V.U. Nagar, Anand, Gujarat along with our conveyor rollers, idler frames, pulleys, gears and laser fabrication work.',
    path: '/gallery',
  },
  inquiry: {
    title: 'Request Conveyor Roller & Pulley Quotation | Sony Engineers India & Export',
    description:
      'Submit your conveyor roller, idler, frame, pulley, gearbox or spare parts specifications and drawings to receive a prompt quotation from Sony Engineers.',
    path: '/inquiry',
  },
  contact: {
    title: 'Contact Sony Engineers | Conveyor Roller Manufacturer in Anand, Gujarat',
    description:
      'Contact Sony Engineers at GIDC, V.U. Nagar, Anand, Gujarat (+91 94264 06311) for MS conveyor rollers, idlers, frames and pulleys across India, Middle East, Africa and global markets.',
    path: '/contact-us',
  },
};

export function getLocationPath(location: SelectedLocation): string {
  return location.citySlug
    ? `/india/${location.stateSlug}/${location.citySlug}`
    : `/india/${location.stateSlug}`;
}

export function getExportPath(target: SelectedExportTarget): string {
  if (target.emirateSlug) {
    return `/${target.emirateSlug}`;
  }
  if (target.regionSlug === 'uae-emirates' && !target.countrySlug) {
    return '/uae';
  }
  if (target.regionSlug && target.countrySlug) {
    if (target.regionSlug === 'middle-east' && target.countrySlug === 'oman') {
      return '/oman';
    }
    return `/${target.countrySlug}`;
  }
  if (target.regionSlug) {
    return `/${target.regionSlug}`;
  }
  return '/export';
}

export function getLocationSEOConfig(location: SelectedLocation): PageSEOConfig {
  const state = getStateBySlug(location.stateSlug);
  if (!state) return PAGE_SEO_MAP.home;

  if (location.citySlug) {
    const cityMatch = getCityBySlug(location.stateSlug, location.citySlug);
    if (cityMatch) {
      const { city } = cityMatch;
      return {
        title: `Conveyor Roller Manufacturer in ${city.name}, ${state.stateName} | Sony Engineers`,
        description: `MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, gears & spares supplied to ${city.name}, ${state.stateName}. Est. 2000. Request a quote.`,
        path: `/india/${state.id}/${city.slug}`,
        keywords: [
          `Conveyor Roller Manufacturer in ${city.name}`,
          `Conveyor Roller Supplier in ${city.name}`,
          `Conveyor Idler Manufacturer ${city.name}`,
          `Conveyor Pulley Supplier ${city.name}`,
          `MS Conveyor Rollers ${city.name} ${state.stateName}`,
          `Impact Roller Supplier ${city.name}`,
          `Conveyor Frame Manufacturer ${state.stateName}`,
          `Sony Engineers ${city.name}`,
        ].join(', '),
      };
    }
  }

  const cityNames = state.cities.slice(0, 6).map((c) => c.name).join(', ');
  return {
    title: `${state.heading} | Sony Engineers`,
    description: `Manufacturer & supplier of MS conveyor rollers, impact idlers, carrying frames, pulleys & spares for ${state.stateName} (${cityNames}). Est. 2000. Request a quote.`,
    path: `/india/${state.id}`,
    keywords: [
      `${state.heading}`,
      `Conveyor Roller Supplier in ${state.stateName}`,
      `Conveyor Idler Manufacturer ${state.stateName}`,
      `Conveyor Pulley Manufacturer ${state.stateName}`,
      `MS Conveyor Rollers ${state.stateName}`,
      ...state.cities.map((c) => `Conveyor Roller ${c.name}`),
    ].join(', '),
  };
}

export function getExportSEOConfig(target: SelectedExportTarget): PageSEOConfig {
  // Specific UAE Emirate page
  if (target.emirateSlug) {
    const emirate = getExportMarket('uae-emirates', target.emirateSlug);
    if (emirate) {
      return {
        title: `Conveyor Roller & Idler Supplier in ${emirate.name}, UAE | Sony Engineers`,
        description: `Direct exporter of MS conveyor rollers, impact idlers, carrying frames, pulleys & crusher spares to ${emirate.name}, UAE. FOB India / CIF UAE Ports. Request a quote.`,
        path: `/${emirate.slug}`,
        keywords: [
          `Conveyor Roller Supplier in ${emirate.name}`,
          `Conveyor Idler Manufacturer ${emirate.name} UAE`,
          `Conveyor Pulley Supplier ${emirate.name}`,
          `Stone Crusher Conveyor Rollers ${emirate.name}`,
          `MS Conveyor Rollers UAE`,
          `Conveyor Exporter India to ${emirate.name}`,
        ].join(', '),
      };
    }
  }

  // Specific Country page
  if (target.regionSlug && target.countrySlug) {
    const market = getExportMarket(target.regionSlug, target.countrySlug);
    if (market) {
      return {
        title: `Conveyor Roller & Idler Exporter to ${market.name} | Sony Engineers`,
        description: `Manufacturer & exporter of MS conveyor rollers, impact idlers, carrying frames, pulleys, gears & spares to ${market.name} (${market.sectors.slice(0, 2).join(', ')}). Request export quote.`,
        path: `/${market.slug}`,
        keywords: [
          `Conveyor Roller Supplier in ${market.name}`,
          `Conveyor Roller Exporter to ${market.name}`,
          `Conveyor Idler Manufacturer ${market.name}`,
          `Conveyor Pulley Supplier ${market.name}`,
          `MS Conveyor Rollers ${market.name}`,
          `Mining & Cement Conveyor Components ${market.name}`,
          `Sony Engineers ${market.name}`,
        ].join(', '),
      };
    }
  }

  // Region Hub page
  if (target.regionSlug) {
    const meta = EXPORT_REGIONS[target.regionSlug];
    return {
      title: `${meta.name} – Conveyor Roller & Idler Exporter | Sony Engineers`,
      description: `${meta.intro.slice(0, 152)}...`,
      path: getExportPath({ regionSlug: target.regionSlug }),
      keywords: [
        `Conveyor Roller Exporter ${meta.shortName}`,
        `Conveyor Idler Supplier ${meta.name}`,
        `MS Conveyor Rollers Export from India`,
        `Conveyor Pulley Exporter ${meta.shortName}`,
      ].join(', '),
    };
  }

  return {
    title: 'Global Conveyor Roller & Idler Exporter – Tier 1, Middle East, UAE & Africa | Sony Engineers',
    description:
      'Direct Indian manufacturer exporting MS conveyor rollers, impact idlers, frames, pulleys, gears & spares to Tier 1 global markets, Middle East, all 7 UAE Emirates and all 54 African countries.',
    path: '/export',
    keywords:
      'Conveyor Roller Exporter India, MS Conveyor Roller Export, Conveyor Idler Supplier Middle East, Conveyor Roller UAE Emirates, Conveyor Roller Exporter Africa, Chile Indonesia Vietnam Mining Conveyor Rollers',
  };
}

export function getTabFromPath(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  // 1. Dedicated SEO Product & Industry Landing Pages (/products/conveyor-rollers, /industries/mining, etc.)
  const matchedSeoPage = getSeoLandingPageBySlug(clean);
  if (matchedSeoPage) {
    return {
      tab: 'seo-page',
      category: 'all',
      location: null,
      exportTarget: null,
      seoPageSlug: matchedSeoPage.slug,
    };
  }

  // 2. /locations/* structure (/locations/india, /locations/uae, /locations/oman, /locations/saudi-arabia)
  if (clean.startsWith('/locations/')) {
    const locSlug = clean.replace(/^\/locations\//, '').toLowerCase();
    if (locSlug === 'india') {
      return { tab: 'home', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
    }
    if (locSlug === 'oman') {
      return { tab: 'oman', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
    }
    if (locSlug === 'uae') {
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget: { regionSlug: 'uae-emirates' },
        seoPageSlug: null,
      };
    }
    const matchedExportLoc = getExportMarketByAnySlug(locSlug);
    if (matchedExportLoc) {
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget:
          matchedExportLoc.regionId === 'uae-emirates'
            ? { regionSlug: 'uae-emirates', emirateSlug: matchedExportLoc.slug }
            : { regionSlug: matchedExportLoc.regionId, countrySlug: matchedExportLoc.slug },
        seoPageSlug: null,
      };
    }
  }

  if (clean === '/oman') {
    return { tab: 'oman', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  }

  if (clean === '/export') {
    return { tab: 'export', category: 'all', location: null, exportTarget: {}, seoPageSlug: null };
  }

  // Check if clean path matches any international market slug directly under root (e.g. /qatar, /chile, /abu-dhabi)
  const slugCandidate = clean.replace(/^\//, '').toLowerCase();
  if (slugCandidate) {
    const matchedMarket = getExportMarketByAnySlug(slugCandidate);
    if (matchedMarket) {
      if (matchedMarket.regionId === 'uae-emirates') {
        return {
          tab: 'export',
          category: 'all',
          location: null,
          exportTarget: { regionSlug: 'uae-emirates', emirateSlug: matchedMarket.slug },
          seoPageSlug: null,
        };
      }
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget: { regionSlug: matchedMarket.regionId, countrySlug: matchedMarket.slug },
        seoPageSlug: null,
      };
    }

    const validRegions: InternationalRegionId[] = ['tier-1', 'middle-east', 'africa', 'uae-emirates'];
    if (validRegions.includes(slugCandidate as InternationalRegionId)) {
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget: { regionSlug: slugCandidate as InternationalRegionId },
        seoPageSlug: null,
      };
    }

    // Also resolve direct short root slugs for Indian states and cities (e.g. /gujarat, /ahmedabad)
    const directState = getStateBySlug(slugCandidate);
    if (directState) {
      return {
        tab: 'location',
        category: 'all',
        location: { stateSlug: directState.id },
        exportTarget: null,
        seoPageSlug: null,
      };
    }
    for (const st of INDIA_STATE_COVERAGE) {
      const matchedCity = st.cities.find((c) => c.slug === slugCandidate);
      if (matchedCity) {
        return {
          tab: 'location',
          category: 'all',
          location: { stateSlug: st.id, citySlug: matchedCity.slug },
          exportTarget: null,
          seoPageSlug: null,
        };
      }
    }
  }

  // Also support legacy /export/... paths gracefully
  if (clean.startsWith('/export/')) {
    const parts = clean.split('/').filter(Boolean); // ['export', seg1, seg2?]
    const seg1 = parts[1];
    const seg2 = parts[2];

    if (seg1 === 'uae' || seg1 === 'uae-emirates') {
      if (seg2 && getExportMarket('uae-emirates', seg2)) {
        return {
          tab: 'export',
          category: 'all',
          location: null,
          exportTarget: { regionSlug: 'uae-emirates', emirateSlug: seg2 },
          seoPageSlug: null,
        };
      }
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget: { regionSlug: 'uae-emirates' },
        seoPageSlug: null,
      };
    }

    const validRegions: InternationalRegionId[] = ['tier-1', 'middle-east', 'africa'];
    if (seg1 && validRegions.includes(seg1 as InternationalRegionId)) {
      const regionSlug = seg1 as InternationalRegionId;
      if (regionSlug === 'middle-east' && seg2 === 'oman') {
        return { tab: 'oman', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
      }
      if (seg2 && getExportMarket(regionSlug, seg2)) {
        return {
          tab: 'export',
          category: 'all',
          location: null,
          exportTarget: { regionSlug, countrySlug: seg2 },
          seoPageSlug: null,
        };
      }
      return {
        tab: 'export',
        category: 'all',
        location: null,
        exportTarget: { regionSlug },
        seoPageSlug: null,
      };
    }
  }

  if (clean.startsWith('/india/')) {
    const parts = clean.split('/').filter(Boolean); // ['india', stateSlug, citySlug?]
    const stateSlug = parts[1];
    const citySlug = parts[2];
    if (stateSlug && getStateBySlug(stateSlug)) {
      if (citySlug && getCityBySlug(stateSlug, citySlug)) {
        return {
          tab: 'location',
          category: 'all',
          location: { stateSlug, citySlug },
          exportTarget: null,
          seoPageSlug: null,
        };
      }
      return {
        tab: 'location',
        category: 'all',
        location: { stateSlug },
        exportTarget: null,
        seoPageSlug: null,
      };
    }
  }

  if (clean === '/about-us') return { tab: 'about', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  if (clean === '/why-choose-us') return { tab: 'why-us', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  if (clean === '/knowledge-centre') return { tab: 'knowledge', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  if (clean === '/gallery') return { tab: 'gallery', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  if (clean === '/inquiry') return { tab: 'inquiry', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  if (clean === '/contact-us') return { tab: 'contact', category: 'all', location: null, exportTarget: null, seoPageSlug: null };

  if (clean.startsWith('/products')) {
    const parts = clean.split('/');
    const maybeCat = parts[2] as ProductCategory | undefined;
    if (maybeCat && PRODUCT_CATEGORIES.some((c) => c.id === maybeCat)) {
      return { tab: 'products', category: maybeCat, location: null, exportTarget: null, seoPageSlug: null };
    }
    return { tab: 'products', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
  }

  return { tab: 'home', category: 'all', location: null, exportTarget: null, seoPageSlug: null };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

const PROVIDER_ORG = {
  '@type': 'Organization',
  name: 'Sony Engineers',
  telephone: '+91-94264-06311',
  email: 'sonyengineers11@gmail.com',
  foundingDate: '2000',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Plot No. 131/C, GIDC, V.U. Nagar',
    addressLocality: 'Anand',
    addressRegion: 'Gujarat',
    postalCode: '388121',
    addressCountry: 'IN',
  },
};

function updateRegionalJsonLd(
  tab: PageTab,
  location: SelectedLocation | null,
  exportTarget: SelectedExportTarget | null,
  seoPageSlug: string | null = null
) {
  const scriptId = 'sony-engineers-regional-jsonld';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;

  if (tab !== 'oman' && tab !== 'location' && tab !== 'export' && tab !== 'seo-page') {
    if (script) script.remove();
    return;
  }

  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  if (tab === 'seo-page' && seoPageSlug) {
    const page = getSeoLandingPageBySlug(seoPageSlug);
    if (!page) return;
    const origin = window.location.origin;
    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      ...(page.kind === 'product'
        ? [{ '@type': 'ListItem', position: 2, name: 'Products', item: `${origin}/products` }]
        : [{ '@type': 'ListItem', position: 2, name: 'Industries', item: `${origin}/` }]),
      {
        '@type': 'ListItem',
        position: 3,
        name: page.breadcrumbLabel,
        item: `${origin}${page.path}`,
      },
    ];

    const primaryNode = {
      '@type': 'Service',
      name: page.kind === 'product' ? `${page.breadcrumbLabel} Manufacturing` : page.h1,
      serviceType:
        page.kind === 'product'
          ? 'Industrial Conveyor Component Manufacturing'
          : 'Industrial Material Handling Solutions',
      description: page.metaDescription,
      image: `${origin}${page.heroImage}`,
      provider: PROVIDER_ORG,
      areaServed: 'India & International Markets',
      category: 'Industrial Material Handling Equipment',
      url: `${origin}${page.path}`,
    };

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        primaryNode,
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
        {
          '@type': 'FAQPage',
          mainEntity: page.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        },
      ],
    });
    return;
  }

  if (tab === 'oman') {
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Conveyor Roller, Idler, Frame & Pulley Supply to Oman and Middle East',
      serviceType: 'Industrial Conveyor Component Manufacturing & Export',
      provider: PROVIDER_ORG,
      areaServed: [
        { '@type': 'Country', name: 'Oman' },
        { '@type': 'City', name: 'Muscat' },
        { '@type': 'City', name: 'Sohar' },
        { '@type': 'City', name: 'Salalah' },
        { '@type': 'City', name: 'Duqm' },
        { '@type': 'City', name: 'Nizwa' },
        { '@type': 'City', name: 'Sur' },
        { '@type': 'Place', name: 'Middle East & GCC' },
      ],
    });
    return;
  }

  if (tab === 'location' && location) {
    const state = getStateBySlug(location.stateSlug);
    if (!state) return;
    const cityMatch = location.citySlug
      ? getCityBySlug(location.stateSlug, location.citySlug)
      : undefined;

    const placeLabel = cityMatch
      ? `${cityMatch.city.name}, ${state.stateName}, India`
      : `${state.stateName}, India`;

    const areaServed = cityMatch
      ? [
          { '@type': 'City', name: cityMatch.city.name },
          { '@type': 'State', name: state.stateName },
          { '@type': 'Country', name: 'India' },
        ]
      : [
          { '@type': 'State', name: state.stateName },
          ...state.cities.map((c) => ({ '@type': 'City', name: c.name })),
          { '@type': 'Country', name: 'India' },
        ];

    const breadcrumbItems = [
      { '@type': 'ListItem', position: 1, name: 'India Home', item: `${window.location.origin}/` },
      { '@type': 'ListItem', position: 2, name: state.stateName, item: `${window.location.origin}/india/${state.id}` },
    ];
    if (cityMatch) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 3,
        name: cityMatch.city.name,
        item: `${window.location.origin}/india/${state.id}/${cityMatch.city.slug}`,
      });
    }

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: `Conveyor Roller, Idler, Frame & Pulley Manufacturing & Supply in ${placeLabel}`,
          serviceType: 'Industrial Conveyor Component Manufacturing & Supply',
          provider: PROVIDER_ORG,
          areaServed,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbItems,
        },
      ],
    });
    return;
  }

  if (tab === 'export' && exportTarget) {
    if (exportTarget.emirateSlug) {
      const emirate = getExportMarket('uae-emirates', exportTarget.emirateSlug);
      if (emirate) {
        script.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: `Conveyor Roller, Idler, Frame & Pulley Export to ${emirate.name}, United Arab Emirates`,
              serviceType: 'Industrial Conveyor Component Manufacturing & Export',
              provider: PROVIDER_ORG,
              areaServed: [
                { '@type': 'City', name: emirate.name },
                { '@type': 'Country', name: 'United Arab Emirates' },
                { '@type': 'Place', name: 'Middle East & GCC' },
              ],
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Global Export', item: `${window.location.origin}/export` },
                { '@type': 'ListItem', position: 2, name: emirate.name, item: `${window.location.origin}/${emirate.slug}` },
              ],
            },
          ],
        });
        return;
      }
    }

    if (exportTarget.regionSlug && exportTarget.countrySlug) {
      const market = getExportMarket(exportTarget.regionSlug, exportTarget.countrySlug);
      if (market) {
        script.textContent = JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: `Conveyor Roller, Idler, Frame & Pulley Export to ${market.name}`,
              serviceType: 'Industrial Conveyor Component Manufacturing & Export',
              provider: PROVIDER_ORG,
              areaServed: [
                { '@type': 'Country', name: market.name },
                ...market.hubs.map((h) => ({ '@type': 'Place', name: h })),
              ],
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Global Export', item: `${window.location.origin}/export` },
                { '@type': 'ListItem', position: 2, name: market.name, item: `${window.location.origin}/${market.slug}` },
              ],
            },
          ],
        });
        return;
      }
    }

    const regionMeta = exportTarget.regionSlug ? EXPORT_REGIONS[exportTarget.regionSlug] : null;
    const regionMarkets = exportTarget.regionSlug
      ? getMarketsByRegion(exportTarget.regionSlug)
      : UAE_EMIRATES;

    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: regionMeta
        ? `Conveyor Roller, Idler, Frame & Pulley Export – ${regionMeta.name}`
        : 'Global Conveyor Roller, Idler, Frame & Pulley Export from India',
      serviceType: 'Industrial Conveyor Component Manufacturing & Export',
      provider: PROVIDER_ORG,
      areaServed: regionMarkets.slice(0, 20).map((m) => ({
        '@type': exportTarget.regionSlug === 'uae-emirates' ? 'City' : 'Country',
        name: m.name,
      })),
    });
  }
}

export function applyPageSEO(
  tab: PageTab,
  productCategory: 'all' | ProductCategory = 'all',
  location: SelectedLocation | null = null,
  exportTarget: SelectedExportTarget | null = null,
  seoPageSlug: string | null = null
) {
  let config: PageSEOConfig;

  if (tab === 'seo-page' && seoPageSlug) {
    const seoPage = getSeoLandingPageBySlug(seoPageSlug);
    config = seoPage
      ? {
          title: seoPage.seoTitle,
          description: seoPage.metaDescription,
          path: seoPage.path,
          keywords: seoPage.keywords.join(', '),
        }
      : PAGE_SEO_MAP.home;
  } else if (tab === 'location' && location) {
    config = getLocationSEOConfig(location);
  } else if (tab === 'export' && exportTarget) {
    config = getExportSEOConfig(exportTarget);
  } else {
    config = PAGE_SEO_MAP[tab === 'location' || tab === 'export' || tab === 'seo-page' ? 'home' : tab];
  }

  if (tab === 'products' && productCategory !== 'all') {
    const catMeta = PRODUCT_CATEGORIES.find((c) => c.id === productCategory);
    if (catMeta) {
      config = {
        title: catMeta.seoTitle,
        description: catMeta.metaDescription,
        path: `/products/${catMeta.id}`,
      };
    }
  }

  document.title = config.title;
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large');
  if (config.keywords) {
    upsertMeta('name', 'keywords', config.keywords);
  }
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);

  const canonicalUrl = `${window.location.origin}${config.path}`;
  upsertMeta('property', 'og:url', canonicalUrl);

  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', canonicalUrl);

  updateRegionalJsonLd(tab, location, exportTarget, seoPageSlug);
}
