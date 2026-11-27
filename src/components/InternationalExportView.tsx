import React, { useState, useEffect } from 'react';
import {
  InternationalRegionId,
  PageTab,
  ProductCategory,
  SelectedExportTarget,
} from '../types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';
import {
  AFRICA_COUNTRIES,
  EXPORT_REGIONS,
  ExportMarketItem,
  getExportMarket,
  getMarketsByRegion,
  INTERNATIONAL_STATS,
  MIDDLE_EAST_COUNTRIES,
  TIER1_COUNTRIES,
  UAE_EMIRATES,
} from '../data/internationalLocationsData';
import { getExportPath } from '../utils/seo';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Ship,
  Globe,
  Wrench,
  Package,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Anchor,
  FileCheck2,
  MessageCircle,
  Search,
  Star,
  Building2,
} from 'lucide-react';

interface InternationalExportViewProps {
  target: SelectedExportTarget;
  setActiveTab: (tab: PageTab) => void;
  onSelectExport: (target: SelectedExportTarget) => void;
  onOpenInquiry: (productName?: string) => void;
  onSelectProductCategory: (category: ProductCategory) => void;
}

export const InternationalExportView: React.FC<InternationalExportViewProps> = ({
  target,
  setActiveTab,
  onSelectExport,
  onOpenInquiry,
  onSelectProductCategory,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyPriority, setOnlyPriority] = useState(false);

  // Resolve active market (specific emirate or country) vs region hub
  const activeEmirate = target.emirateSlug
    ? getExportMarket('uae-emirates', target.emirateSlug)
    : undefined;
  const activeCountry =
    !activeEmirate && target.regionSlug && target.countrySlug
      ? getExportMarket(target.regionSlug, target.countrySlug)
      : undefined;
  const activeMarket: ExportMarketItem | undefined = activeEmirate || activeCountry;

  const activeRegionId: InternationalRegionId =
    activeMarket?.regionId || target.regionSlug || 'tier-1';
  const regionMeta = EXPORT_REGIONS[activeRegionId];

  const isGlobalHub = !activeMarket && !target.regionSlug;

  const placeName = activeEmirate
    ? `${activeEmirate.name}, UAE`
    : activeCountry
    ? activeCountry.name
    : isGlobalHub
    ? 'Global Export Markets'
    : regionMeta.name;

  const shortPlace = activeEmirate
    ? activeEmirate.name
    : activeCountry
    ? activeCountry.name
    : isGlobalHub
    ? 'Global Export'
    : regionMeta.shortName;

  const heroSlides = [
    {
      image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
      title: `Direct Export Manufacturing for ${placeName}`,
      subtitle: `Precision MS conveyor rollers, idlers, frames & pulleys exported from Gujarat ports to ${shortPlace}.`,
    },
    {
      image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
      title: `Heavy-Duty Conveyor Rollers for ${shortPlace}`,
      subtitle: activeMarket ? activeMarket.operatingConditions : regionMeta.operatingConditions,
    },
    {
      image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
      title: `Custom CNC Fabricated Frames for ${shortPlace} EPCs`,
      subtitle: 'Manufactured to international technical drawings, ISO/DIN/IS standards and plant specifications.',
    },
    {
      image:
        '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
      title: `Complete Bulk Material Handling Supply to ${shortPlace}`,
      subtitle: activeMarket ? activeMarket.corridorTagline : regionMeta.tagline,
    },
  ];

  useEffect(() => {
    setCurrentSlide(0);
    setSearchQuery('');
    setOnlyPriority(false);
  }, [target.regionSlug, target.countrySlug, target.emirateSlug]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const navigateExport = (e: React.MouseEvent, nextTarget: SelectedExportTarget) => {
    e.preventDefault();
    if (nextTarget.regionSlug === 'middle-east' && nextTarget.countrySlug === 'oman') {
      setActiveTab('oman');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onSelectExport(nextTarget);
  };

  const whatsappText = encodeURIComponent(
    `Hello Sony Engineers Export Desk, I would like an export quotation (FOB India / CIF) for conveyor rollers, idlers or pulleys for ${placeName}.`
  );

  // Strip items directly below hero
  const stripItems: { label: string; linkTarget?: SelectedExportTarget }[] = (() => {
    if (activeMarket) {
      return activeMarket.hubs.slice(0, 6).map((h) => ({ label: h }));
    }
    if (activeRegionId === 'uae-emirates') {
      return UAE_EMIRATES.slice(0, 6).map((em) => ({
        label: em.name,
        linkTarget: { regionSlug: 'uae-emirates', emirateSlug: em.slug },
      }));
    }
    if (activeRegionId === 'tier-1') {
      return TIER1_COUNTRIES.filter((c) => c.isPriority).map((c) => ({
        label: c.name,
        linkTarget: { regionSlug: 'tier-1', countrySlug: c.slug },
      }));
    }
    if (activeRegionId === 'middle-east') {
      return MIDDLE_EAST_COUNTRIES.slice(0, 6).map((c) => ({
        label: c.name.replace('United Arab Emirates (UAE)', 'UAE'),
        linkTarget: { regionSlug: 'middle-east', countrySlug: c.slug },
      }));
    }
    return AFRICA_COUNTRIES.filter((c) => c.isPriority)
      .slice(0, 6)
      .map((c) => ({
        label: c.name,
        linkTarget: { regionSlug: 'africa', countrySlug: c.slug },
      }));
  })();

  const stripGridCols =
    stripItems.length <= 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : stripItems.length === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : stripItems.length === 5
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

  // Regional directory list for exploration & internal SEO linking
  const regionMarkets = getMarketsByRegion(activeRegionId);
  const filteredRegionMarkets = regionMarkets.filter((m) => {
    const matchesPriority = !onlyPriority || Boolean(m.isPriority);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.headlineFocus.toLowerCase().includes(q) ||
      m.hubs.some((h) => h.toLowerCase().includes(q)) ||
      m.sectors.some((s) => s.toLowerCase().includes(q));
    return matchesPriority && matchesQuery;
  });

  const hasPrioritySubset = regionMarkets.some((m) => m.isPriority);

  const showUaeEmiratesBlock =
    activeRegionId === 'uae-emirates' ||
    (activeCountry?.slug === 'uae' && activeRegionId === 'middle-east');

  return (
    <div className="pb-20">
      {/* Hero + Regional Gateway Strip (flush, no vertical gap) */}
      <div>
        <section className="relative text-white overflow-hidden min-h-[620px] lg:min-h-[700px] flex items-center">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover transform scale-105 transition-transform duration-10000"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#142B45]/95 via-[#142B45]/82 to-black/55"></div>
            </div>
          ))}

          {/* Hero Content */}
          <div className="max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 relative z-20 pt-20 pb-24 w-full">
            <div className="max-w-3xl space-y-6">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300"
              >
                <a
                  href="/export"
                  onClick={(e) => navigateExport(e, {})}
                  className="hover:text-[#E56A27] transition-colors inline-flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-[#E56A27]" />
                  <span>Global Export</span>
                </a>
                {!isGlobalHub && (
                  <>
                    <span className="text-white/40">/</span>
                    {activeMarket ? (
                      <>
                        <a
                          href={getExportPath({ regionSlug: activeRegionId })}
                          onClick={(e) => navigateExport(e, { regionSlug: activeRegionId })}
                          className="hover:text-[#E56A27] transition-colors"
                        >
                          {regionMeta.shortName}
                        </a>
                        <span className="text-white/40">/</span>
                        <span className="text-[#E56A27]">{activeMarket.name}</span>
                      </>
                    ) : (
                      <span className="text-[#E56A27]">{regionMeta.name}</span>
                    )}
                  </>
                )}
              </nav>

              {activeMarket?.priorityBadge && (
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                  <Star className="w-3.5 h-3.5 fill-[#E56A27] text-[#E56A27] shrink-0" />
                  <span>{activeMarket.priorityBadge} · Export Division Est. 2000</span>
                </div>
              )}

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-balance">
                {activeMarket ? (
                  <>
                    Conveyor Roller &amp; Idler Exporter to{' '}
                    <span className="text-[#E56A27]">{placeName}</span>
                  </>
                ) : isGlobalHub ? (
                  <>
                    Global Conveyor Roller &amp; Idler Exporter from{' '}
                    <span className="text-[#E56A27]">India</span>
                  </>
                ) : (
                  <>
                    Conveyor Roller &amp; Idler Exporter for{' '}
                    <span className="text-[#E56A27]">{regionMeta.name}</span>
                  </>
                )}
              </h1>

              <p className="text-gray-200 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
                {activeMarket
                  ? `Sony Engineers manufactures and exports heavy-duty MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, industrial gears and crusher spares directly from Gujarat, India to ${placeName} for ${activeMarket.headlineFocus.toLowerCase()}.`
                  : isGlobalHub
                  ? `Factory-direct Indian manufacturer exporting MS conveyor rollers, impact idlers, frames, lagged pulleys, gears and spares across Tier 1 Global markets (${INTERNATIONAL_STATS.tier1Count}), Middle East (${INTERNATIONAL_STATS.middleEastCount}), all 7 UAE Emirates, and all ${INTERNATIONAL_STATS.africaCount} African countries.`
                  : regionMeta.intro}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onOpenInquiry(`Export Quotation – ${placeName}`)}
                  className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Request {shortPlace} Export Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all backdrop-blur-md shadow-lg whitespace-nowrap shrink-0"
                >
                  <span>Browse Export Catalog</span>
                </button>
              </div>

              {/* Current Slide Caption */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 bg-black/55 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-[#E56A27] tabular-nums">
                    0{currentSlide + 1} / 0{heroSlides.length}
                  </div>
                  <div className="h-4 w-px bg-white/25" aria-hidden="true"></div>
                  <div className="text-sm font-semibold text-white">
                    {heroSlides[currentSlide].title}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-[#E56A27] text-white p-2.5 sm:p-3 rounded-full transition-all backdrop-blur-xs border border-white/20"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-[#E56A27] text-white p-2.5 sm:p-3 rounded-full transition-all backdrop-blur-xs border border-white/20"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Slider Dots */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 bg-black/45 px-4 py-2 rounded-full backdrop-blur-md border border-white/15">
            {heroSlides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentSlide(dotIdx)}
                className={`h-2 rounded-full transition-all ${
                  dotIdx === currentSlide ? 'bg-[#E56A27] w-7' : 'bg-white/50 hover:bg-white w-2'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              ></button>
            ))}
          </div>
        </section>

        {/* Regional Hubs / Priority Markets Strip */}
        <section className="bg-white py-10 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <p className="text-center text-xs font-bold tracking-widest text-gray-500 uppercase">
              {activeMarket
                ? `Key Industrial Zones, Ports & Mining Corridors Served in ${placeName}`
                : `Key Export Hubs & Commercial Priority Markets in ${regionMeta.name}`}
            </p>
            <div className={`grid ${stripGridCols} gap-x-6 gap-y-4 items-center`}>
              {stripItems.map((item, idx) =>
                item.linkTarget ? (
                  <a
                    key={idx}
                    href={getExportPath(item.linkTarget)}
                    onClick={(e) => navigateExport(e, item.linkTarget!)}
                    className="flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#142B45]/85 hover:text-[#E56A27] transition-colors text-center"
                  >
                    <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span>{item.label.toUpperCase()}</span>
                  </a>
                ) : (
                  <div
                    key={idx}
                    className="flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#142B45]/85 text-center"
                  >
                    <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span>{item.label.toUpperCase()}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-20 pt-16">
        {/* Global Region Switcher Bar (Always 1-click access across Tier 1, Middle East, UAE 7 Emirates, Africa 54) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="text-xs font-black uppercase tracking-wider text-[#142B45] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#E56A27]" />
              <span>Export Regions ({INTERNATIONAL_STATS.totalCount} Dedicated Market Pages)</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'tier-1', label: `Tier 1 Global (${INTERNATIONAL_STATS.tier1Count})` },
                  { id: 'middle-east', label: `Middle East (${INTERNATIONAL_STATS.middleEastCount})` },
                  { id: 'uae-emirates', label: `UAE – All ${INTERNATIONAL_STATS.uaeEmiratesCount} Emirates` },
                  { id: 'africa', label: `Africa – All ${INTERNATIONAL_STATS.africaCount} Countries` },
                ] as { id: InternationalRegionId; label: string }[]
              ).map((tabItem) => {
                const isActive = activeRegionId === tabItem.id && !isGlobalHub;
                return (
                  <a
                    key={tabItem.id}
                    href={getExportPath({ regionSlug: tabItem.id })}
                    onClick={(e) => navigateExport(e, { regionSlug: tabItem.id })}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all border whitespace-nowrap ${
                      isActive
                        ? 'bg-[#142B45] text-white border-[#142B45] shadow-sm'
                        : 'bg-[#F3F5F7] text-[#142B45] border-gray-200 hover:border-[#E56A27] hover:text-[#E56A27]'
                    }`}
                  >
                    {tabItem.label}
                  </a>
                );
              })}
              <a
                href="/oman"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('oman');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-3.5 py-2 rounded-lg text-xs font-bold transition-all border border-[#E56A27]/40 bg-[#E56A27]/10 text-[#142B45] hover:bg-[#E56A27] hover:text-white whitespace-nowrap"
              >
                Oman Dedicated Page
              </a>
            </div>
          </div>
        </section>

        {/* India-to-Market Direct Export Advantage */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                  Direct Manufacturer Export from Gujarat, India · Est. 2000
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] leading-tight text-balance">
                  Engineered for {shortPlace}’s Mining, Cement, Quarry &amp; Port Conveyors
                </h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  {activeMarket ? activeMarket.operatingConditions : regionMeta.operatingConditions}{' '}
                  Established in 2000 by <strong>Mr. Majidkhan Pathan</strong> (B.E. Mechanical) in
                  GIDC, V.U. Nagar, Anand, Gujarat, Sony Engineers manufactures consistent,
                  heavy-duty conveyor components directly for international industrial buyers,
                  mining operators, OEMs and EPC procurement teams.
                </p>
                <p className="text-gray-600 text-base leading-relaxed">
                  <strong>Export Shipping Gateway:</strong>{' '}
                  {activeMarket ? activeMarket.shippingGateway : regionMeta.defaultGateway}.{' '}
                  {activeMarket ? activeMarket.transitWindow : regionMeta.defaultTransit}.
                </p>

                {activeMarket && (
                  <div className="bg-[#F3F5F7] rounded-2xl p-4 border border-gray-200 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#142B45]">
                      Primary Target Sectors in {placeName}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {activeMarket.sectors.map((sec, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs font-semibold text-[#142B45]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E56A27] shrink-0" />
                          <span>{sec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => onOpenInquiry(`FOB / CIF Export Quote – ${placeName}`)}
                    className="bg-[#142B45] hover:bg-[#1a3859] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Get FOB / CIF {shortPlace} Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-[#F3F5F7] hover:bg-gray-200 text-[#142B45] border border-gray-300 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                  >
                    View India Homepage
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Heavy-Duty Sealing</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Multi-labyrinth dust &amp; moisture seals with precision bearings engineered for abrasive ore, cement dust and humid coastal ports.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                  <div className="w-12 h-12 bg-[#142B45] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Ship className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Gujarat Port Access</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Rapid container stuffing &amp; export shipping from Mundra, Hazira, Pipavav and Nhava Sheva ports to {shortPlace}.
                  </p>
                </div>
                <div className="bg-[#142B45] text-white p-6 rounded-2xl shadow-md flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">Custom EPC Drawings</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Manufactured to client technical drawings, shaft profiles, troughing angles and ISO / DIN / IS / CEMA dimensional specs.
                  </p>
                </div>
                <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Seaworthy Export Packing</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Anti-rust industrial finish, fumigated wooden crates/pallets and complete commercial invoice, packing list &amp; COO documentation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* UAE – All 7 Emirates Dedicated Showcase (when viewing UAE or any Emirate) */}
        {showUaeEmiratesBlock && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                    United Arab Emirates · Complete Regional Coverage
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#142B45]">
                    Dedicated Conveyor Supply Pages Across All 7 UAE Emirates
                  </h2>
                </div>
                <a
                  href="/export/middle-east/uae"
                  onClick={(e) =>
                    navigateExport(e, { regionSlug: 'middle-east', countrySlug: 'uae' })
                  }
                  className="text-xs font-bold text-[#E56A27] hover:underline whitespace-nowrap"
                >
                  UAE Overview Page →
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {UAE_EMIRATES.map((em) => {
                  const isCurrent = activeEmirate?.slug === em.slug;
                  return (
                    <a
                      key={em.slug}
                      href={`/export/uae/${em.slug}`}
                      onClick={(e) =>
                        navigateExport(e, { regionSlug: 'uae-emirates', emirateSlug: em.slug })
                      }
                      className={`rounded-2xl p-5 border transition-all flex flex-col justify-between gap-3 group ${
                        isCurrent
                          ? 'bg-[#142B45] text-white border-[#142B45] shadow-md'
                          : 'bg-[#F3F5F7] border-gray-200 hover:border-[#E56A27]'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-base font-black flex items-center gap-1.5 ${
                              isCurrent
                                ? 'text-white'
                                : 'text-[#142B45] group-hover:text-[#E56A27] transition-colors'
                            }`}
                          >
                            <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                            <span>{em.name}</span>
                          </span>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 ${
                              isCurrent
                                ? 'text-[#E56A27]'
                                : 'text-gray-400 group-hover:text-[#E56A27]'
                            }`}
                          />
                        </div>
                        <p
                          className={`text-xs leading-relaxed ${
                            isCurrent ? 'text-gray-300' : 'text-gray-600'
                          }`}
                        >
                          {em.headlineFocus}
                        </p>
                      </div>
                      <div
                        className={`text-[11px] font-bold pt-2 border-t ${
                          isCurrent
                            ? 'border-white/15 text-[#E56A27]'
                            : 'border-gray-200 text-[#142B45]/75'
                        }`}
                      >
                        {em.transitWindow}
                      </div>
                    </a>
                  );
                })}
                {/* 8th balanced card: Direct UAE Export Quote CTA to keep 4x2 grid zero-orphan */}
                <button
                  onClick={() => onOpenInquiry('UAE All 7 Emirates Export Quotation')}
                  className="rounded-2xl p-5 bg-[#E56A27] hover:bg-[#d05d1f] text-white transition-all flex flex-col justify-between text-left shadow-md"
                >
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-widest text-white/85">
                      UAE Export Desk
                    </div>
                    <div className="text-base font-black leading-snug">
                      Need Supply Across Multiple Emirates?
                    </div>
                    <p className="text-xs text-white/90 leading-relaxed">
                      Request consolidated FOB India or CIF Jebel Ali / Khalifa / Fujairah pricing.
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-black pt-2">
                    <span>Request UAE Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Complete 5-Category / 23-Product Export Catalog */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
              Export Product Range for {placeName}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
              Conveyor Rollers, Frames, Pulleys, Gears &amp; Spares Exported to {shortPlace}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              All 5 industrial product categories and 23 conveyor components manufactured for international mining, cement, quarry and bulk port projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            {PRODUCT_CATEGORIES.map((category, idx) => {
              const subProducts = PRODUCTS_DATA.filter((p) => p.category === category.id);
              const colSpanClass =
                idx < 3
                  ? 'lg:col-span-2'
                  : idx === 3
                  ? 'lg:col-span-3'
                  : 'md:col-span-2 lg:col-span-3';

              return (
                <div
                  key={category.id}
                  className={`bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden flex flex-col group ${colSpanClass}`}
                >
                  <div
                    className="relative h-52 overflow-hidden bg-gray-100 cursor-pointer"
                    onClick={() => onSelectProductCategory(category.id)}
                  >
                    <img
                      src={category.image}
                      alt={`${category.name} Exporter to ${placeName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <h3 className="text-2xl font-black text-white tracking-tight">
                        {category.name}
                      </h3>
                      <span className="text-xs font-bold text-[#E56A27] bg-black/55 backdrop-blur-xs px-2.5 py-1 rounded-md tabular-nums">
                        {subProducts.length} {subProducts.length === 1 ? 'Type' : 'Types'}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <p className="text-gray-600 text-sm leading-relaxed">{category.tagline}</p>
                      <ul
                        className={`grid gap-x-4 gap-y-2 pt-3 border-t border-gray-100 ${
                          subProducts.length >= 4 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {subProducts.map((prod) => (
                          <li key={prod.id}>
                            <button
                              onClick={() => onSelectProductCategory(category.id)}
                              className="w-full text-left flex items-center gap-2 text-xs font-semibold text-[#142B45] hover:text-[#E56A27] transition-colors py-0.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E56A27] shrink-0" />
                              <span>{prod.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <button
                        onClick={() => onSelectProductCategory(category.id)}
                        className="text-xs font-bold text-[#142B45] hover:text-[#E56A27] flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>Explore {category.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          onOpenInquiry(`${category.name} Export – ${placeName}`)
                        }
                        className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-all whitespace-nowrap"
                      >
                        Export Quote
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Regional Industries Served + Full Interactive Country Directory (Searchable & Priority Filterable) */}
        <section className="bg-white py-20 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                {regionMeta.name} Applications
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
                Trusted Conveyor Components for {placeName}’s Core Industries
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                {regionMeta.tagline}
              </p>
            </div>

            {/* 4 Balanced Regional Industry Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {regionMeta.industryCards.map((ind) => (
                <div
                  key={ind.id}
                  className="bg-[#F3F5F7] rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col group"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={ind.image}
                      alt={`${ind.name} – ${placeName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-black/20 to-transparent"></div>
                    <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-base leading-tight">
                      {ind.name}
                    </h3>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-xs text-gray-600 leading-relaxed">{ind.description}</p>
                      <ul className="space-y-1 pt-2 border-t border-gray-200/80">
                        {ind.applications.map((app, aIdx) => (
                          <li
                            key={aIdx}
                            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#142B45]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#E56A27] shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => onOpenInquiry(`${ind.name} – ${placeName}`)}
                      className="text-xs font-bold text-[#E56A27] hover:underline flex items-center gap-1"
                    >
                      <span>Request Export Pricing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Searchable Regional Country / Emirate SEO Directory */}
            <div className="bg-[#F3F5F7] rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-[#142B45] flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#E56A27] shrink-0" />
                    <span>
                      {activeRegionId === 'africa'
                        ? `All ${AFRICA_COUNTRIES.length} Countries in Africa (${INTERNATIONAL_STATS.africaPriorityCount} First Commercial Priority)`
                        : activeRegionId === 'tier-1'
                        ? `All ${TIER1_COUNTRIES.length} Tier 1 International Markets (${INTERNATIONAL_STATS.tier1PriorityCount} Initial Focus)`
                        : activeRegionId === 'uae-emirates'
                        ? `All ${UAE_EMIRATES.length} Emirates of the UAE`
                        : `All ${MIDDLE_EAST_COUNTRIES.length} Middle East Countries`}
                    </span>
                  </h3>
                  <p className="text-xs text-gray-500">
                    Select any country or emirate to open its dedicated regional SEO export homepage.
                  </p>
                </div>

                {/* Search + Priority Filter Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  {hasPrioritySubset && (
                    <div className="inline-flex bg-white rounded-lg p-0.5 border border-gray-200">
                      <button
                        onClick={() => setOnlyPriority(false)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors ${
                          !onlyPriority
                            ? 'bg-[#142B45] text-white'
                            : 'text-gray-600 hover:text-[#142B45]'
                        }`}
                      >
                        All ({regionMarkets.length})
                      </button>
                      <button
                        onClick={() => setOnlyPriority(true)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 ${
                          onlyPriority
                            ? 'bg-[#E56A27] text-white'
                            : 'text-gray-600 hover:text-[#142B45]'
                        }`}
                      >
                        <Star className="w-3 h-3" />
                        <span>
                          {activeRegionId === 'tier-1'
                            ? `Initial Focus (${INTERNATIONAL_STATS.tier1PriorityCount})`
                            : activeRegionId === 'africa'
                            ? `Commercial Priority (${INTERNATIONAL_STATS.africaPriorityCount})`
                            : 'Priority'}
                        </span>
                      </button>
                    </div>
                  )}

                  {regionMarkets.length > 9 && (
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={`Search ${regionMeta.shortName}...`}
                        className="pl-9 pr-3 py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-medium text-[#142B45] focus:outline-none focus:ring-2 focus:ring-[#E56A27] w-52 sm:w-60"
                      />
                    </div>
                  )}
                </div>
              </div>

              {filteredRegionMarkets.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center text-sm text-gray-500 border border-gray-200">
                  No markets matched “{searchQuery}”.{' '}
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setOnlyPriority(false);
                    }}
                    className="text-[#E56A27] font-bold hover:underline"
                  >
                    Reset filter
                  </button>
                </div>
              ) : (
                <div
                  className={`grid gap-3 ${
                    filteredRegionMarkets.length <= 9
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                  }`}
                >
                  {filteredRegionMarkets.map((market) => {
                    const isActive = activeMarket?.slug === market.slug;
                    const itemTarget: SelectedExportTarget =
                      market.regionId === 'uae-emirates'
                        ? { regionSlug: 'uae-emirates', emirateSlug: market.slug }
                        : { regionSlug: market.regionId, countrySlug: market.slug };
                    return (
                      <a
                        key={market.slug}
                        href={getExportPath(itemTarget)}
                        onClick={(e) => navigateExport(e, itemTarget)}
                        className={`rounded-xl px-4 py-3.5 border transition-all flex flex-col justify-between gap-2 group ${
                          isActive
                            ? 'bg-[#142B45] text-white border-[#142B45] shadow-md'
                            : market.isPriority
                            ? 'bg-white border-[#E56A27]/40 hover:border-[#E56A27] shadow-xs'
                            : 'bg-white border-gray-200 hover:border-[#E56A27]'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-sm font-bold flex items-center gap-1.5 ${
                                isActive
                                  ? 'text-white'
                                  : 'text-[#142B45] group-hover:text-[#E56A27] transition-colors'
                              }`}
                            >
                              <MapPin className="w-3.5 h-3.5 text-[#E56A27] shrink-0" />
                              <span>{market.name}</span>
                            </span>
                            {market.isPriority && (
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                                  isActive
                                    ? 'bg-[#E56A27] text-white'
                                    : 'bg-[#E56A27]/12 text-[#E56A27]'
                                }`}
                              >
                                Priority
                              </span>
                            )}
                          </div>
                          <p
                            className={`text-[11px] leading-relaxed line-clamp-2 ${
                              isActive ? 'text-gray-300' : 'text-gray-500'
                            }`}
                          >
                            {market.headlineFocus}
                          </p>
                        </div>
                        <div
                          className={`flex items-center justify-between text-[11px] font-bold pt-1.5 border-t ${
                            isActive
                              ? 'border-white/15 text-[#E56A27]'
                              : 'border-gray-100 text-[#142B45]/70 group-hover:text-[#E56A27]'
                          }`}
                        >
                          <span>Open {market.name} Page</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              )}

              {activeRegionId === 'tier-1' && (
                <p className="text-[11px] text-gray-500 leading-relaxed pt-2 border-t border-gray-200/80">
                  <strong>Market Coverage Note:</strong> Our initial commercial focus spans Chile, Indonesia, Vietnam, Philippines, Malaysia and Peru alongside Argentina, Brazil, Laos and Uruguay. Export enquiries are welcomed against project specifications, technical drawings and target port delivery schedules (FOB India / CIF).
                </p>
              )}
            </div>
          </div>
        </section>

        {/* 4-Step International Export Workflow */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                Seamless Global Export Process
              </div>
              <h2 className="text-3xl font-black text-[#142B45]">
                How We Export Conveyor Components to {placeName}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  icon: FileCheck2,
                  title: 'Share Specs or Drawings',
                  desc: `Send roller OD, shell thickness, belt width, shaft dimensions or drawings for rapid FOB / CIF quotation in USD.`,
                },
                {
                  step: '02',
                  icon: ShieldCheck,
                  title: 'Precision Production & QA',
                  desc: 'Manufactured at our Anand, Gujarat facility with strict concentricity, weld integrity, and dimensional inspection.',
                },
                {
                  step: '03',
                  icon: Package,
                  title: 'Seaworthy Export Packing',
                  desc: 'Anti-corrosive coating, palletized & fumigated export crating, and complete customs documentation.',
                },
                {
                  step: '04',
                  icon: Anchor,
                  title: `Sea Freight to ${shortPlace}`,
                  desc: activeMarket ? activeMarket.shippingGateway : regionMeta.defaultGateway,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-[#F3F5F7] rounded-2xl p-6 border border-gray-200 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-[#142B45] text-white rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#E56A27]" />
                      </div>
                      <span className="text-sm font-black text-[#E56A27] tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#142B45] text-base">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Export Desk Quotation CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#142B45] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 bg-[radial-gradient(#E56A27_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                  International Export Desk · {placeName}
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-balance">
                  Sourcing Conveyor Rollers, Idlers or Pulleys for {placeName}?
                </h2>
                <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
                  Contact Sony Engineers directly for factory-direct FOB India or CIF destination port export quotations tailored for mining, cement, quarry and bulk handling projects in {placeName}.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm font-semibold">
                  <a
                    href="tel:+919426406311"
                    className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span>+91 94264 06311 (WhatsApp &amp; Export Desk)</span>
                  </a>
                  <a
                    href="mailto:sonyengineers11@gmail.com"
                    className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span>sonyengineers11@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  onClick={() => onOpenInquiry(`Export Quotation – ${placeName}`)}
                  className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Request Export Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+919426406311"
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-4 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={`https://wa.me/919426406311?text=${whatsappText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366]/90 hover:bg-[#25D366] text-white px-4 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
