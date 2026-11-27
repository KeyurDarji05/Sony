import React, { useState, useEffect } from 'react';
import { PageTab, ProductCategory } from '../types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';
import {
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Ship,
  Sun,
  Wrench,
  Package,
  Globe,
  MapPin,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
  Anchor,
  FileCheck2,
} from 'lucide-react';

interface OmanHomeViewProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenInquiry: (productName?: string) => void;
  onSelectProductCategory: (category: ProductCategory) => void;
}

const OMAN_HERO_SLIDES = [
  {
    image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
    title: 'Direct Export Manufacturing for Oman & GCC',
    subtitle: 'Precision MS conveyor rollers, idlers, frames & pulleys shipped from Gujarat ports to Oman.',
  },
  {
    image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
    title: 'Desert-Duty Conveyor Rollers for Oman Quarries',
    subtitle: 'Multi-labyrinth dustproof seals built for limestone, gypsum & gabbro handling in Oman.',
  },
  {
    image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
    title: 'Custom CNC Fabricated Frames & Brackets',
    subtitle: 'Manufactured to Oman EPC contractor drawings and international conveyor standards.',
  },
  {
    image:
      '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
    title: 'Complete Bulk Material Handling Supply',
    subtitle: 'Serving Sohar, Muscat, Salalah, Duqm, Nizwa & industrial cities across the Middle East.',
  },
];

const OMAN_HUBS_STRIP = [
  'MUSCAT & RUSAYL',
  'SOHAR PORT & FREEZONE',
  'SALALAH FREE ZONE',
  'DUQM SEZ',
  'NIZWA INDUSTRIAL',
  'SUR & RAYSUT',
];

const OMAN_INDUSTRIES = [
  {
    id: 'oman-quarry',
    name: 'Gabbro, Limestone & Gypsum Quarries',
    description:
      'Oman’s aggregate, gabbro, and gypsum mines rely on heavy-duty impact rollers, carrying idlers, crusher jaws, and wire mesh screens built for abrasive rock loads.',
    image: '/assets/aistudio/Impact-Conveyor-Roller_7297186e.jpg',
    applications: [
      'Gabbro & stone crusher plants',
      'Salalah & Dhofar gypsum quarries',
      'Limestone & marble aggregate lines',
    ],
  },
  {
    id: 'oman-cement',
    name: 'Cement & Clinker Plants in Oman',
    description:
      'Dust-sealed MS carrying rollers, return idlers, troughing frames, and diamond rubber lagged pulleys engineered for continuous 24/7 cement production.',
    image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
    applications: [
      'Raw limestone & clinker conveying',
      'Dust-heavy kiln feed conveyors',
      'Muscat & Raysut cement facilities',
    ],
  },
  {
    id: 'oman-mining',
    name: 'Chromite, Copper & Mineral Mining',
    description:
      'Heavy-duty steel rollers, self-aligning carrying & return idlers, and ceramic coated drive pulleys built for Oman’s rugged mineral extraction zones.',
    image: '/src/assets/images/conveyor_drive_pulley_1795759276922.jpg',
    applications: [
      'Chromite & copper ore conveyors',
      'Mineral crushing & screening lines',
      'Sohar, Ibri & Yanqul mining belts',
    ],
  },
  {
    id: 'oman-ports',
    name: 'Ports, Bulk Terminals & Steel Plants',
    description:
      'Corrosion-resistant HDPE/nylon rollers, heavy head & tail pulleys, and industrial gearboxes supporting coastal bulk cargo terminals and steel mills.',
    image: '/src/assets/images/industrial_gearbox_gears_1795759278560.jpg',
    applications: [
      'Sohar Port & Duqm bulk terminals',
      'Iron ore pellet & steel plants',
      'Coastal salt & fertilizer handling',
    ],
  },
];

const OMAN_ZONES_AND_GCC = [
  'Muscat Industrial Area',
  'Rusayl Industrial City (Madayn)',
  'Sohar Port & Freezone',
  'Sohar Industrial City',
  'Salalah Free Zone & Port',
  'Raysut Industrial City',
  'Special Economic Zone at Duqm (SEZAD)',
  'Nizwa Industrial City',
  'Sur Industrial City',
  'Al Buraimi Industrial City',
  'Sama’il & Ibri Quarry Belts',
  'UAE, Saudi Arabia, Qatar & Bahrain (GCC)',
];

export const OmanHomeView: React.FC<OmanHomeViewProps> = ({
  setActiveTab,
  onOpenInquiry,
  onSelectProductCategory,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % OMAN_HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % OMAN_HERO_SLIDES.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + OMAN_HERO_SLIDES.length) % OMAN_HERO_SLIDES.length);

  return (
    <div className="pb-20">
      {/* Hero + Oman Hubs Strip (flush, no vertical gap) */}
      <div>
        <section className="relative text-white overflow-hidden min-h-[620px] lg:min-h-[700px] flex items-center">
          {OMAN_HERO_SLIDES.map((slide, index) => (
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
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                <Globe className="w-4 h-4 shrink-0" />
                <span>Sultanate of Oman &amp; Middle East Export Division · Est. 2000</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-balance">
                Conveyor Roller &amp; Idler Supplier for{' '}
                <span className="text-[#E56A27]">Oman &amp; the Middle East</span>
              </h1>

              <p className="text-gray-200 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
                Sony Engineers manufactures and exports heavy-duty MS conveyor rollers, impact idlers, carrying frames, head &amp; tail pulleys, industrial gears and crusher spares directly from Gujarat, India to Muscat, Sohar, Salalah, Duqm and GCC industrial projects.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onOpenInquiry('Oman / Middle East Export Quotation')}
                  className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Request Oman Export Quote</span>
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
                    0{currentSlide + 1} / 0{OMAN_HERO_SLIDES.length}
                  </div>
                  <div className="h-4 w-px bg-white/25" aria-hidden="true"></div>
                  <div className="text-sm font-semibold text-white">
                    {OMAN_HERO_SLIDES[currentSlide].title}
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
            {OMAN_HERO_SLIDES.map((_, dotIdx) => (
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

        {/* Oman Industrial Hubs Strip — 6-column balanced grid with zero orphans */}
        <section className="bg-white py-10 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <p className="text-center text-xs font-bold tracking-widest text-gray-500 uppercase">
              Supplying Industrial Zones, Ports &amp; Quarry Corridors Across Oman
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4 items-center">
              {OMAN_HUBS_STRIP.map((hub, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center gap-2 py-2 text-xs sm:text-sm font-extrabold tracking-wide text-[#142B45]/85 hover:text-[#142B45] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                  <span>{hub}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Main Content Sections */}
      <div className="space-y-20 pt-16">
        {/* Built for Oman's Desert & Coastal Operating Conditions */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                  India-to-Oman Direct Manufacturer Advantage
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] leading-tight text-balance">
                  Engineered for Oman’s High-Temperature Quarries, Cement Plants &amp; Ports
                </h2>
                <p className="text-gray-600 text-base leading-relaxed">
                  Operating across Oman and the Middle East demands conveyor components that withstand 50°C+ ambient heat, fine desert dust, coastal humidity, and heavy abrasive rock loads. Since 2000, <strong>Sony Engineers</strong> has engineered durable MS rollers, polymer HDPE/nylon rollers, reinforced idler frames, and lagged drive pulleys built for continuous heavy-duty uptime.
                </p>
                <p className="text-gray-600 text-base leading-relaxed">
                  Located in Gujarat’s industrial corridor—with rapid access to Mundra, Hazira, and Pipavav sea ports—we offer direct, cost-effective sea freight to <strong>Port of Sohar</strong>, <strong>Port Sultan Qaboos (Muscat)</strong>, <strong>Port of Salalah</strong>, and <strong>Port of Duqm</strong>.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => onOpenInquiry('CIF Oman Port Export Quotation')}
                    className="bg-[#142B45] hover:bg-[#1a3859] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
                  >
                    <span>Get FOB / CIF Oman Pricing</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="bg-[#F3F5F7] hover:bg-gray-200 text-[#142B45] border border-gray-300 px-5 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap"
                  >
                    View India Homepage
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Sun className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Desert-Duty Sealing</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Multi-labyrinth dustproof bearing seals and high-temperature grease suited for Middle East desert quarries.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                  <div className="w-12 h-12 bg-[#142B45] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Ship className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Fast Sea Transit to Oman</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Short Arabian Sea shipping lane from Gujarat ports directly to Sohar, Muscat, Salalah &amp; Duqm.
                  </p>
                </div>
                <div className="bg-[#142B45] text-white p-6 rounded-2xl shadow-md flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Wrench className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-white text-lg mb-1">Custom EPC Drawings</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    Precision rollers, frames and pulleys custom-built to Oman EPC contractor drawings and ISO/IS dimensions.
                  </p>
                </div>
                <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                  <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-[#142B45] text-lg mb-1">Seaworthy Export Packing</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Anti-corrosive coating, fumigated wooden crates/pallets, and full export documentation for smooth customs clearance.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Export Product Range for Oman — Exact 5 Categories & Sub-products */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
              Oman &amp; GCC Export Catalog
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
              Conveyor Rollers, Frames, Pulleys, Gears &amp; Spares Supplied to Oman
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Complete factory-direct supply of bulk material handling conveyor components for Oman quarries, cement plants, mines and port terminals.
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
                      alt={`${category.name} Supplier in Oman`}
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
                        onClick={() => onOpenInquiry(`Oman Export Inquiry: ${category.name}`)}
                        className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-all whitespace-nowrap"
                      >
                        Oman Quote
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Oman & Middle East Key Industries Served */}
        <section className="bg-white py-20 border-y border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                Oman Industrial Applications
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
                Trusted Conveyor Components for Oman’s Core Industries
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                Supporting bulk material handling projects across Oman’s quarrying, cement, mineral processing, and maritime port sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {OMAN_INDUSTRIES.map((ind) => (
                <div
                  key={ind.id}
                  className="bg-[#F3F5F7] rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col group"
                >
                  <div className="h-44 overflow-hidden relative">
                    <img
                      src={ind.image}
                      alt={ind.name}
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
                      onClick={() => onOpenInquiry(`Oman Quote: ${ind.name}`)}
                      className="text-xs font-bold text-[#E56A27] hover:underline flex items-center gap-1"
                    >
                      <span>Request Oman Pricing</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* 12 Oman Industrial Cities & GCC Delivery Coverage — 4x3 balanced grid */}
            <div className="bg-[#F3F5F7] rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="text-lg font-black text-[#142B45]">
                  Oman Industrial Cities, Ports &amp; GCC Regions Served
                </h3>
                <span className="text-xs font-semibold text-gray-500">
                  Direct export supply via FOB Gujarat Ports or CIF Oman Ports
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {OMAN_ZONES_AND_GCC.map((zone, zIdx) => (
                  <button
                    key={zIdx}
                    onClick={() => onOpenInquiry(`Conveyor Supply for ${zone}`)}
                    className="bg-white hover:border-[#E56A27] border border-gray-200 rounded-xl px-4 py-3 text-left flex items-center gap-2.5 transition-all group"
                  >
                    <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-[#142B45] group-hover:text-[#E56A27] transition-colors">
                      {zone}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Export Process & Logistics Strip */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                Seamless Export Workflow
              </div>
              <h2 className="text-3xl font-black text-[#142B45]">
                How We Supply Industrial Buyers in Oman
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  step: '01',
                  icon: FileCheck2,
                  title: 'Share Specs or Drawings',
                  desc: 'Send roller diameter, belt width, shaft dimensions, or sample drawings for rapid quotation in USD / OMR.',
                },
                {
                  step: '02',
                  icon: ShieldCheck,
                  title: 'Precision Production & QA',
                  desc: 'Manufactured at our Anand, Gujarat facility with strict runout, weld, and dimensional inspection.',
                },
                {
                  step: '03',
                  icon: Package,
                  title: 'Export-Grade Packing',
                  desc: 'Anti-rust industrial coating and palletized seaworthy crating with full export documentation.',
                },
                {
                  step: '04',
                  icon: Anchor,
                  title: 'Delivery to Oman Ports',
                  desc: 'Direct sea freight from Gujarat ports to Port of Sohar, Salalah, Muscat, or Duqm (FOB / CIF).',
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

        {/* Oman Export Quotation CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#142B45] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 bg-[radial-gradient(#E56A27_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                  Oman &amp; Middle East Export Desk
                </div>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-balance">
                  Sourcing Conveyor Rollers, Idlers or Pulleys in Oman?
                </h2>
                <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
                  Contact Sony Engineers for factory-direct export quotations (FOB India / CIF Sohar, Muscat, Salalah &amp; Duqm) for quarries, cement plants, mines, and EPC contractors across Oman and the GCC.
                </p>
                <div className="flex flex-wrap items-center gap-6 pt-1 text-sm font-semibold">
                  <a
                    href="tel:+919426406311"
                    className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#E56A27]" />
                    <span>+91 94264 06311 (WhatsApp &amp; Export Desk)</span>
                  </a>
                  <a
                    href="mailto:sonyengineers11@gmail.com"
                    className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#E56A27]" />
                    <span>sonyengineers11@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  onClick={() => onOpenInquiry('Oman / Middle East Export Quotation')}
                  className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-4 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Request Oman Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveTab('contact')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-7 py-4 rounded-xl font-bold text-base transition-all text-center whitespace-nowrap"
                >
                  Contact Export Team
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
