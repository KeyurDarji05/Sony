import React, { useState, useEffect } from 'react';
import { PageTab, ProductCategory, SelectedLocation } from '../types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';
import {
  INDIA_STATE_COVERAGE,
  getStateBySlug,
  getCityBySlug,
  TOTAL_INDIA_CITIES,
} from '../data/indiaLocationsData';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Factory,
  Wrench,
  Package,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  MessageCircle,
  Globe,
  Building2,
} from 'lucide-react';

interface LocationHomeViewProps {
  location: SelectedLocation;
  setActiveTab: (tab: PageTab) => void;
  onSelectLocation: (location: SelectedLocation) => void;
  onOpenInquiry: (productName?: string) => void;
  onSelectProductCategory: (category: ProductCategory) => void;
}

export const LocationHomeView: React.FC<LocationHomeViewProps> = ({
  location,
  setActiveTab,
  onSelectLocation,
  onOpenInquiry,
  onSelectProductCategory,
}) => {
  const state = getStateBySlug(location.stateSlug) || INDIA_STATE_COVERAGE[0];
  const cityMatch = location.citySlug
    ? getCityBySlug(state.id, location.citySlug)
    : undefined;
  const city = cityMatch?.city;

  const locationTitle = city ? `${city.name}, ${state.stateName}` : state.stateName;
  const shortLocation = city ? city.name : state.stateName;

  const heroSlides = [
    {
      image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
      title: `Direct Factory Supply for ${locationTitle}`,
      subtitle: `MS conveyor rollers, idlers, frames & pulleys manufactured in Anand, Gujarat and dispatched to ${shortLocation}.`,
    },
    {
      image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
      title: `Heavy-Duty Conveyor Rollers for ${shortLocation} Plants`,
      subtitle: state.operatingConditions,
    },
    {
      image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
      title: `Custom CNC Fabricated Frames for ${shortLocation} EPCs`,
      subtitle: `Built to technical drawings and IS/ISO conveyor dimensions for OEMs & industrial contractors in ${state.stateName}.`,
    },
    {
      image:
        '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
      title: `Complete Bulk Material Handling Range in ${state.stateName}`,
      subtitle: state.corridorTagline,
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    setCurrentSlide(0);
  }, [location.stateSlug, location.citySlug]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const handleLinkClick = (e: React.MouseEvent, nextLoc: SelectedLocation) => {
    e.preventDefault();
    onSelectLocation(nextLoc);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappText = encodeURIComponent(
    `Hello Sony Engineers, I would like a quotation for industrial conveyor rollers / idlers / pulleys for ${locationTitle}.`
  );

  // Top strip items: On City page show local industrial hubs; on State page show up to 6 key cities (or all if <= 6)
  const stripItems = city
    ? city.hubs.map((hub) => ({ label: hub, citySlug: undefined as string | undefined }))
    : state.cities.slice(0, 6).map((c) => ({ label: c.name, citySlug: c.slug }));

  const stripGridCols =
    stripItems.length <= 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : stripItems.length === 4
      ? 'grid-cols-2 lg:grid-cols-4'
      : stripItems.length === 5
      ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5'
      : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6';

  return (
    <div className="pb-20">
      {/* Hero + Regional Industrial Hubs Strip (flush, no vertical gap) */}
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
              <div className="absolute inset-0 bg-gradient-to-r from-[#1F2B16]/95 via-[#1F2B16]/82 to-black/55"></div>
            </div>
          ))}

          {/* Hero Content */}
          <div className="max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 relative z-20 pt-20 pb-24 w-full">
            <div className="max-w-3xl space-y-6">
              {/* SEO Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300"
              >
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#A4D233] transition-colors"
                >
                  India
                </a>
                <span className="text-white/40">/</span>
                {city ? (
                  <>
                    <a
                      href={`/india/${state.id}`}
                      onClick={(e) => handleLinkClick(e, { stateSlug: state.id })}
                      className="hover:text-[#A4D233] transition-colors"
                    >
                      {state.stateName}
                    </a>
                    <span className="text-white/40">/</span>
                    <span className="text-[#A4D233]">{city.name}</span>
                  </>
                ) : (
                  <span className="text-[#A4D233]">{state.stateName}</span>
                )}
              </nav>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-balance">
                {city ? (
                  <>
                    Conveyor Roller &amp; Idler Manufacturer in{' '}
                    <span className="text-[#A4D233]">{city.name}, {state.stateName}</span>
                  </>
                ) : (
                  <>
                    Conveyor Roller &amp; Idler Supplier in{' '}
                    <span className="text-[#A4D233]">{state.stateName}</span>
                  </>
                )}
              </h1>

              <p className="text-gray-200 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
                {city
                  ? `Sony Engineers manufactures and supplies heavy-duty MS conveyor rollers, impact idlers, carrying frames, head & tail pulleys, industrial gears and spares for ${city.name}’s ${city.industrialFocus.charAt(0).toLowerCase()}${city.industrialFocus.slice(1)}`
                  : `${state.intro} Serving ${state.cities.map((c) => c.name).join(', ')} with factory-direct pricing since 2000.`}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onOpenInquiry(`Quotation for ${locationTitle}`)}
                  className="bg-[#588000] hover:bg-[#466600] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Request {shortLocation} Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all backdrop-blur-md shadow-lg whitespace-nowrap shrink-0"
                >
                  <span>Explore Full Catalog</span>
                </button>
              </div>

              {/* Current Slide Caption */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 bg-black/55 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-[#A4D233] tabular-nums">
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
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-[#588000] text-white p-2.5 sm:p-3 rounded-full transition-all backdrop-blur-xs border border-white/20"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 bg-black/50 hover:bg-[#588000] text-white p-2.5 sm:p-3 rounded-full transition-all backdrop-blur-xs border border-white/20"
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
                  dotIdx === currentSlide ? 'bg-[#588000] w-7' : 'bg-white/50 hover:bg-white w-2'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              ></button>
            ))}
          </div>
        </section>

        {/* Regional Hubs Strip */}
        <section className="bg-white py-10 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <p className="text-center text-xs font-bold tracking-widest text-gray-500 uppercase">
              {city
                ? `Key Industrial Zones & Corridors Served in ${city.name}, ${state.stateName}`
                : `Major Industrial Cities & Belts Served Across ${state.stateName}`}
            </p>
            <div className={`grid ${stripGridCols} gap-x-6 gap-y-4 items-center`}>
              {stripItems.map((item, idx) =>
                item.citySlug ? (
                  <a
                    key={idx}
                    href={`/india/${state.id}/${item.citySlug}`}
                    onClick={(e) =>
                      handleLinkClick(e, { stateSlug: state.id, citySlug: item.citySlug })
                    }
                    className="flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#1F2B16]/85 hover:text-[#588000] transition-colors text-center"
                  >
                    <MapPin className="w-4 h-4 text-[#588000] shrink-0" />
                    <span>{item.label.toUpperCase()}</span>
                  </a>
                ) : (
                  <div
                    key={idx}
                    className="flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#1F2B16]/85 text-center"
                  >
                    <MapPin className="w-4 h-4 text-[#588000] shrink-0" />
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
        {/* Direct Manufacturer Advantage for State/City */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                  Direct Manufacturer Supply to {locationTitle} · Est. 2000
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#1F2B16] leading-tight text-balance">
                  Engineered for {shortLocation}’s Heavy-Duty Industrial Conveyor Lines
                </h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  {city ? (
                    <>
                      Industrial buyers, plant maintenance teams, and EPC contractors in{' '}
                      <strong>{city.name}</strong> require durable conveyor components built for{' '}
                      {city.description.charAt(0).toLowerCase()}
                      {city.description.slice(1)} Founded in 2000 by{' '}
                      <strong>Mr. Majidkhan Pathan</strong> (B.E. Mechanical), Sony Engineers
                      manufactures precision-balanced rollers, reinforced idler frames, and lagged
                      pulleys directly at our Anand, Gujarat facility.
                    </>
                  ) : (
                    <>
                      {state.operatingConditions} Founded in 2000 by{' '}
                      <strong>Mr. Majidkhan Pathan</strong> (B.E. Mechanical), Sony Engineers
                      serves plant operators, OEMs, and EPC procurement teams across{' '}
                      <strong>{state.stateName}</strong> with consistent dimensional accuracy and
                      factory-direct pricing.
                    </>
                  )}
                </p>
                <p className="text-gray-600 text-base leading-relaxed">
                  {state.logisticsHighlight}
                </p>

                {city && (
                  <div className="bg-[#F4F6F0] rounded-2xl p-4 border border-gray-200 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#1F2B16]">
                      Primary Industries Supported in {city.name}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {city.sectors.map((sec, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-center gap-2 text-xs font-semibold text-[#1F2B16]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#588000] shrink-0" />
                          <span>{sec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => onOpenInquiry(`Direct Factory Quote – ${locationTitle}`)}
                    className="bg-[#1F2B16] hover:bg-[#2C3D20] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Get {shortLocation} Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  {city ? (
                    <a
                      href={`/india/${state.id}`}
                      onClick={(e) => handleLinkClick(e, { stateSlug: state.id })}
                      className="bg-[#F4F6F0] hover:bg-gray-200 text-[#1F2B16] border border-gray-300 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                    >
                      All {state.stateName} Cities
                    </a>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveTab('home');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-[#F4F6F0] hover:bg-gray-200 text-[#1F2B16] border border-gray-300 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                    >
                      View Pan-India Home
                    </button>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="bg-[#F4F6F0] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#588000] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Factory className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1F2B16] text-lg mb-1">Direct Factory Pricing</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Manufactured in-house at GIDC, V.U. Nagar, Anand, Gujarat and supplied directly to {shortLocation} without trader markups.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                  <div className="w-12 h-12 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Truck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1F2B16] text-lg mb-1">{state.dispatchTimeline}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Scheduled insured transport directly to industrial estates, quarries, and plant gates across {locationTitle}.
                  </p>
                </div>
                <div className="bg-[#1F2B16] text-white p-6 rounded-2xl shadow-md flex flex-col">
                  <div className="w-12 h-12 bg-[#588000] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">Built to Technical Drawings</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Custom roller diameters, wall thickness, shaft ends, troughing angles, and pulley face widths per your plant specs.
                  </p>
                </div>
                <div className="bg-[#F4F6F0] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#588000] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#1F2B16] text-lg mb-1">Dustproof &amp; Balanced</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Multi-labyrinth bearing seals, low-TIR seamless/ERW tubes, and strict dimensional QC for extended roller life.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full 5-Category / 23-Product Catalog for State / City */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
              Complete Industrial Supply for {locationTitle}
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#1F2B16] text-balance">
              Conveyor Rollers, Frames, Pulleys, Gears &amp; Spares in {shortLocation}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              All 5 product categories and 23 industrial conveyor components manufactured to standard and custom specifications for buyers in {locationTitle}.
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
                      alt={`${category.name} Supplier in ${locationTitle}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F2B16]/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <h3 className="text-2xl font-black text-white tracking-tight">
                        {category.name}
                      </h3>
                      <span className="text-xs font-bold text-[#A4D233] bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md tabular-nums">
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
                              className="w-full text-left flex items-center gap-2 text-xs font-semibold text-[#1F2B16] hover:text-[#588000] transition-colors py-0.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#588000] shrink-0" />
                              <span>{prod.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                      <button
                        onClick={() => onSelectProductCategory(category.id)}
                        className="text-xs font-bold text-[#1F2B16] hover:text-[#588000] flex items-center gap-1 whitespace-nowrap"
                      >
                        <span>Explore {category.name}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() =>
                          onOpenInquiry(`${category.name} Enquiry – ${locationTitle}`)
                        }
                        className="bg-[#588000] hover:bg-[#466600] text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-all whitespace-nowrap"
                      >
                        {shortLocation} Quote
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Regional Industries Served + City & 10-State SEO Cluster Directory */}
        <section className="bg-white py-20 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                {state.stateName} Industrial Applications
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1F2B16] text-balance">
                Conveyor Solutions for {locationTitle}’s Key Sectors
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                {state.corridorTagline} — engineered to reduce belt wear, bearing seizure, and unplanned plant downtime.
              </p>
            </div>

            {/* 4 Balanced Regional Industry Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {state.keyIndustries.map((ind) => (
                <div
                  key={ind.id}
                  className="bg-[#F4F6F0] rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col group"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={ind.image}
                      alt={`${ind.name} in ${locationTitle}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F2B16]/85 via-black/20 to-transparent"></div>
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
                            className="flex items-center gap-1.5 text-[11px] font-semibold text-[#1F2B16]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#588000] shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      onClick={() => onOpenInquiry(`${ind.name} – ${locationTitle}`)}
                      className="text-xs font-bold text-[#588000] hover:underline flex items-center gap-1"
                    >
                      <span>Request Sector Pricing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* All Cities in Current State — Dedicated Clickable SEO City Pages */}
            <div className="bg-[#F4F6F0] rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-black text-[#1F2B16] flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-[#588000] shrink-0" />
                    <span>
                      Dedicated City Pages in {state.stateName} ({state.cities.length} Industrial Hubs)
                    </span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Select any city below to open its dedicated local conveyor supply homepage.
                  </p>
                </div>
                {city && (
                  <a
                    href={`/india/${state.id}`}
                    onClick={(e) => handleLinkClick(e, { stateSlug: state.id })}
                    className="text-xs font-bold text-[#588000] hover:underline whitespace-nowrap"
                  >
                    ← View Full {state.stateName} Page
                  </a>
                )}
              </div>

              <div
                className={`grid gap-3 ${
                  state.cities.length === 3
                    ? 'grid-cols-1 sm:grid-cols-3'
                    : state.cities.length === 4
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {state.cities.map((c) => {
                  const isActiveCity = city?.slug === c.slug;
                  return (
                    <a
                      key={c.slug}
                      href={`/india/${state.id}/${c.slug}`}
                      onClick={(e) =>
                        handleLinkClick(e, { stateSlug: state.id, citySlug: c.slug })
                      }
                      className={`rounded-xl px-4 py-3.5 border transition-all flex items-start justify-between gap-3 group ${
                        isActiveCity
                          ? 'bg-[#1F2B16] text-white border-[#1F2B16] shadow-md'
                          : 'bg-white border-gray-200 hover:border-[#588000]'
                      }`}
                    >
                      <div className="space-y-1">
                        <div
                          className={`text-sm font-bold flex items-center gap-1.5 ${
                            isActiveCity
                              ? 'text-white'
                              : 'text-[#1F2B16] group-hover:text-[#588000] transition-colors'
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 text-[#588000] shrink-0" />
                          <span>{c.name}</span>
                        </div>
                        <p
                          className={`text-[11px] leading-relaxed ${
                            isActiveCity ? 'text-gray-300' : 'text-gray-500'
                          }`}
                        >
                          {c.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 mt-1 ${
                          isActiveCity
                            ? 'text-[#588000]'
                            : 'text-gray-400 group-hover:text-[#588000] transition-colors'
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Pan-India 10-State Cluster Switcher + Oman Export Link */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-base font-black text-[#1F2B16]">
                  Explore All 10 India Location Clusters ({TOTAL_INDIA_CITIES} Cities) &amp; Export Regions
                </h3>
                <a
                  href="/oman"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('oman');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#588000] hover:underline whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Oman / Middle East Export Page</span>
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {INDIA_STATE_COVERAGE.map((st) => {
                  const isCurrentState = st.id === state.id;
                  return (
                    <a
                      key={st.id}
                      href={`/india/${st.id}`}
                      onClick={(e) => handleLinkClick(e, { stateSlug: st.id })}
                      className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition-all ${
                        isCurrentState
                          ? 'bg-[#1F2B16] text-white border-[#1F2B16] shadow-sm'
                          : 'bg-[#F4F6F0] text-[#1F2B16] border-gray-200 hover:border-[#588000] hover:text-[#588000]'
                      }`}
                    >
                      <span className="truncate">{st.stateName}</span>
                      <span
                        className={`text-[11px] tabular-nums shrink-0 ${
                          isCurrentState ? 'text-[#588000]' : 'text-gray-500'
                        }`}
                      >
                        {st.cities.length}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 4-Step Supply & Dispatch Workflow */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                Streamlined Plant Supply Workflow
              </div>
              <h2 className="text-3xl font-black text-[#1F2B16]">
                How We Deliver Conveyor Components to {locationTitle}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  icon: FileCheck2,
                  title: 'Share Specs or Drawings',
                  desc: `Send belt width, roller OD, shaft length, or sample drawings for a prompt GST quotation for ${shortLocation}.`,
                },
                {
                  step: '02',
                  icon: ShieldCheck,
                  title: 'Precision Production & QA',
                  desc: 'Manufactured at our Anand, Gujarat facility with strict runout, weld strength, and dimensional verification.',
                },
                {
                  step: '03',
                  icon: Package,
                  title: 'Industrial Packing',
                  desc: 'Anti-rust protective finish and heavy-duty strapped pallets/bundles ready for safe long-distance transit.',
                },
                {
                  step: '04',
                  icon: Truck,
                  title: `Direct Delivery to ${shortLocation}`,
                  desc: `${state.dispatchTimeline} directly to your factory gate, crusher site, or project warehouse.`,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="bg-[#F4F6F0] rounded-2xl p-6 border border-gray-200 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#A4D233]" />
                      </div>
                      <span className="text-sm font-black text-[#588000] tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-bold text-[#1F2B16] text-base">{item.title}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Localized Quotation CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1F2B16] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-15 bg-[radial-gradient(#A4D233_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
                  {locationTitle} Sales &amp; Technical Desk · Sony Engineers
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-balance">
                  Need Conveyor Rollers, Idlers or Pulleys in {locationTitle}?
                </h2>
                <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
                  Contact Sony Engineers directly for factory-direct manufacturing, custom technical drawings, and prompt bulk delivery to {locationTitle}.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm font-semibold">
                  <a
                    href="tel:+919426406311"
                    className="flex items-center gap-2 text-white hover:text-[#A4D233] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#A4D233] shrink-0" />
                    <span>+91 94264 06311</span>
                  </a>
                  <a
                    href="mailto:sonyengineers11@gmail.com"
                    className="flex items-center gap-2 text-white hover:text-[#A4D233] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#A4D233] shrink-0" />
                    <span>sonyengineers11@gmail.com</span>
                  </a>
                  <span className="flex items-center gap-2 text-gray-300">
                    <MapPin className="w-4 h-4 text-[#A4D233] shrink-0" />
                    <span>GIDC, V.U. Nagar, Anand, Gujarat</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  onClick={() => onOpenInquiry(`Quotation for ${locationTitle}`)}
                  className="bg-[#588000] hover:bg-[#466600] text-white px-7 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Request {shortLocation} Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="tel:+919426406311"
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/25 px-4 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#A4D233] shrink-0" />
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
