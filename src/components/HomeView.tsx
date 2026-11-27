import React, { useState, useEffect } from 'react';
import { PageTab, ProductCategory, SelectedLocation } from '../types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES, INDUSTRIES_SERVED } from '../data/productsData';
import { ALL_INDUSTRIES_LIST } from '../data/knowledgeData';
import { INDIA_STATE_COVERAGE } from '../data/indiaLocationsData';
import { ArrowRight, ShieldCheck, Users, CheckCircle2, Wrench, Package, Sparkles, Star, ChevronLeft, ChevronRight, MapPin, Phone, Mail, BookOpen, MessageCircle } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: PageTab) => void;
  onSelectLocation: (location: SelectedLocation) => void;
  onOpenInquiry: (productName?: string) => void;
  onSelectProductCategory: (category: ProductCategory) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, onSelectLocation, onOpenInquiry, onSelectProductCategory }) => {
  const heroSlides = [
    {
      image: '/src/assets/images/sony_engineers_factory_floor_1795670520128.jpg',
      title: 'Precision Manufacturing Facility',
      subtitle: 'State-of-the-art machinery & fabrication shop in GIDC, V.U. Nagar, Gujarat.'
    },
    {
      image: '/src/assets/images/sony_engineers_conveyor_rollers_1795670532618.jpg',
      title: 'High-Durability Conveyor Rollers',
      subtitle: 'Carrying, impact, and return rollers engineered for heavy industrial loads.'
    },
    {
      image: '/assets/aistudio/cutting-steel-with-a-laser-1-1536x1024_e74cac6a.jpg',
      title: 'Precision Laser Cutting & Fabrication',
      subtitle: 'High-accuracy CNC steel cutting for heavy-duty conveyor frames and brackets.'
    },
    {
      image: '/assets/aistudio/crossing-roller-conveyor-production-line-conveyor-roller-transportation-objects-2048x1365_bb59b7ff.jpg',
      title: 'Automated Roller Conveyor Lines',
      subtitle: 'Smooth-running steel roller conveyor systems for industrial material handling.'
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedState, setSelectedState] = useState<string>('all');

  const visibleStates =
    selectedState === 'all'
      ? INDIA_STATE_COVERAGE
      : INDIA_STATE_COVERAGE.filter((state) => state.id === selectedState);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="pb-20">
      
      {/* Hero + Trusted Client Strip (flush, no vertical gap between them) */}
      <div>
        {/* Full-Width Hero Section with Background Image Slider */}
        <section className="relative text-white overflow-hidden min-h-[620px] lg:min-h-[700px] flex items-center">
          
          {/* Background Images Slider */}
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
              {/* Multi-layer gradient overlays for crisp text contrast */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#142B45]/95 via-[#142B45]/80 to-black/55"></div>
            </div>
          ))}

          {/* Hero Content */}
          <div className="max-w-7xl mx-auto px-14 sm:px-16 lg:px-20 relative z-20 pt-20 pb-24 w-full">
            <div className="max-w-3xl space-y-6">
              
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span>Established in 2000 · GIDC, V.U. Nagar, Anand, Gujarat</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight leading-[1.1] text-balance">
                Conveyor Roller Manufacturer &amp; Supplier <span className="text-[#E56A27]">in India</span>
              </h1>

              <p className="text-gray-200 text-base sm:text-lg max-w-2xl leading-relaxed font-medium">
                Sony Engineers manufactures and supplies MS conveyor rollers, carrying &amp; impact idlers, conveyor frames, head &amp; tail pulleys, industrial gears and spares for OEMs, EPC contractors, and bulk material handling plants across India.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onOpenInquiry()}
                  className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all backdrop-blur-md shadow-lg whitespace-nowrap shrink-0"
                >
                  <span>Explore Our Products</span>
                </button>
              </div>

              {/* Current Slide Caption */}
              <div className="pt-4">
                <div className="inline-flex items-center gap-3 bg-black/55 backdrop-blur-md px-4 py-2.5 rounded-xl border border-white/15">
                  <div className="text-xs font-bold text-[#E56A27] tabular-nums">
                    0{currentSlide + 1} / 0{heroSlides.length}
                  </div>
                  <div className="h-4 w-px bg-white/25" aria-hidden="true"></div>
                  <div className="text-sm font-semibold text-white">{heroSlides[currentSlide].title}</div>
                </div>
              </div>

            </div>
          </div>

          {/* Slider Navigation Arrows */}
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

          {/* Slider Dots Indicator */}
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

        {/* Trusted Client Strip — evenly aligned responsive grid with zero orphans */}
        <section className="bg-white py-10 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <p className="text-center text-xs font-bold tracking-widest text-gray-500 uppercase">
              Trusted by Industrial Leaders &amp; Contracting Plants Across India
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-4 items-center">
              {['CEMENT CORP', 'STEEL AUTHORITY', 'MINING INDIA', 'SUGARFED', 'POWERGRID', 'HEAVY ENG'].map((brand, i) => (
                <div
                  key={i}
                  className="flex items-center justify-center gap-2 py-2 text-sm sm:text-base font-extrabold tracking-wide text-[#142B45]/80 hover:text-[#142B45] transition-colors whitespace-nowrap"
                >
                  <Star className="w-4 h-4 text-[#E56A27] fill-[#E56A27] shrink-0" />
                  <span>{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Main Content Sections with consistent vertical spacing */}
      <div className="space-y-20 pt-16">

      {/* About Summary Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                Manufacturing Excellence Since 2000
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] leading-tight text-balance">
                Reliable MS Conveyor Rollers, Idlers &amp; Pulleys Built to Drawing
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Established in 2000 by <strong>Mr. Majidkhan Pathan</strong> (B.E. Mechanical) in GIDC, V.U. Nagar, Anand, Gujarat, Sony Engineers combines manufacturing experience, engineering knowledge and quality-focused production to meet diverse industrial requirements.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                From material selection and component preparation to fabrication, assembly and dimensional inspection, we manufacture standard and custom conveyor components for industrial manufacturers, OEMs, EPC contractors, distributors and project procurement teams.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('about')}
                  className="bg-[#142B45] hover:bg-[#1a3859] text-white px-6 py-3 rounded-xl font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap"
                >
                  <span>Discover Our Company Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setActiveTab('knowledge')}
                  className="bg-[#F3F5F7] hover:bg-gray-200 text-[#142B45] border border-gray-300 px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center gap-2 whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4 text-[#E56A27]" />
                  <span>Technical Knowledge Centre</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#142B45] text-lg mb-1">Established 2000</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Over 25 years of continuous manufacturing excellence.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
                <div className="w-12 h-12 bg-[#142B45] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#142B45] text-lg mb-1">Expert Team</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Skilled professionals with 20+ years of experience.</p>
              </div>
              <div className="bg-[#142B45] text-white p-6 rounded-2xl shadow-md flex flex-col">
                <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-lg mb-1">Custom Solutions</h3>
                <p className="text-xs text-gray-300 leading-relaxed">Engineered to meet exact client specifications.</p>
              </div>
              <div className="bg-[#F3F5F7] p-6 rounded-2xl border border-gray-200 flex flex-col">
                <div className="w-12 h-12 bg-[#E56A27] text-white rounded-xl flex items-center justify-center mb-4 shadow">
                  <Package className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#142B45] text-lg mb-1">Bulk Supply</h3>
                <p className="text-xs text-gray-600 leading-relaxed">Serving domestic &amp; international industrial plants.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Product Range Preview Section — Exact 5 Categories & Sub-products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
            Our Product Range
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
            Industrial Conveyor Rollers, Idlers, Frames &amp; Pulleys
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Explore our precision-manufactured Roller, Frame, Pulley, Gears, and Spares built for continuous industrial performance.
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
                    alt={category.name}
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

                    {/* Sub-products list */}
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
                      onClick={() => onOpenInquiry(category.name)}
                      className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-all whitespace-nowrap"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => setActiveTab('products')}
            className="bg-[#142B45] hover:bg-[#1a3859] text-white px-8 py-4 rounded-xl font-bold text-base shadow-lg transition-all inline-flex items-center gap-2"
          >
            <span>View Full Product Catalog</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Industries We Serve Section — Featured Cards + Complete 16-Sector Directory */}
      <section className="bg-white py-20 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
              Industries We Serve
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] text-balance">
              Conveyor Components for Industrial Applications
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Our rollers, idlers, frames and pulleys are selected according to material characteristics, belt width, operating conditions and specific plant requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {INDUSTRIES_SERVED.map((ind) => (
              <div key={ind.id} className="bg-[#F3F5F7] rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex flex-col group">
                <div className="h-44 overflow-hidden relative">
                  <img src={ind.image} alt={ind.seoTitle} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#142B45]/85 via-black/20 to-transparent"></div>
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-base leading-tight">
                    {ind.name}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <p className="text-xs text-gray-600 leading-relaxed">{ind.description}</p>
                    {ind.applications && (
                      <ul className="space-y-1 pt-2 border-t border-gray-200/80">
                        {ind.applications.slice(0, 3).map((app, aIdx) => (
                          <li key={aIdx} className="flex items-center gap-1.5 text-[11px] font-semibold text-[#142B45]">
                            <CheckCircle2 className="w-3 h-3 text-[#E56A27] shrink-0" />
                            <span>{app}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <button
                    onClick={() => onOpenInquiry(`Quotation for ${ind.name}`)}
                    className="text-xs font-bold text-[#E56A27] hover:underline flex items-center gap-1"
                  >
                    <span>Request Industry Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* All 16 Industrial Sectors — balanced 4x4 grid with zero orphans */}
          <div className="bg-[#F3F5F7] rounded-2xl p-6 sm:p-8 border border-gray-200 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-lg font-black text-[#142B45]">
                16 Industrial Sectors Supported Across India
              </h3>
              <span className="text-xs font-semibold text-gray-500">
                Click any sector to request tailored component pricing
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ALL_INDUSTRIES_LIST.map((sector, sIdx) => (
                <button
                  key={sIdx}
                  onClick={() => onOpenInquiry(`Conveyor Components for ${sector.name}`)}
                  className="bg-white hover:border-[#E56A27] border border-gray-200 rounded-xl px-4 py-3 text-left flex items-center gap-2.5 transition-all group"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E56A27] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#142B45] group-hover:text-[#E56A27] transition-colors">
                    {sector.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pan-India State & City Coverage (10 Target States, 57 Industrial Cities) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 space-y-8">
          <div className="max-w-4xl space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
              Pan-India Industrial Supply · Manufactured in Anand, Gujarat
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#142B45] leading-tight text-balance">
              Industrial Conveyor Roller Manufacturer Serving Major States and Cities in India
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Sony Engineers is an established manufacturer and supplier of industrial conveyor rollers, conveyor idlers, frames and pulleys, based in Anand, Gujarat. Established in 2000, we cater to industrial requirements from different parts of India across mining, cement, quarrying, stone crushing, coal handling, steel, power and other bulk material handling sectors.
            </p>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              We welcome enquiries from industrial buyers, plant operators, OEMs, EPC contractors and procurement teams across the following 10 states and industrial cities.
            </p>
          </div>

          {/* Interactive State Filter Tabs — Default shows All 10 States for full SEO DOM visibility */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-200">
            <button
              onClick={() => setSelectedState('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 border ${
                selectedState === 'all'
                  ? 'bg-[#142B45] text-white border-[#142B45] shadow-sm'
                  : 'bg-[#F3F5F7] text-[#142B45] border-gray-200 hover:border-[#E56A27] hover:text-[#E56A27]'
              }`}
            >
              All 10 States (57 Cities)
            </button>
            {INDIA_STATE_COVERAGE.map((state) => (
              <button
                key={state.id}
                onClick={() => setSelectedState(state.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 border ${
                  selectedState === state.id
                    ? 'bg-[#E56A27] text-white border-[#E56A27] shadow-sm'
                    : 'bg-white text-[#142B45] border-gray-200 hover:border-[#E56A27] hover:text-[#E56A27]'
                }`}
              >
                {state.stateName}
              </button>
            ))}
          </div>

          {/* 10 State Cards — Even 2-Column Grid (5 balanced rows, zero orphans) */}
          <div
            className={`grid gap-6 ${
              visibleStates.length === 1 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {visibleStates.map((state) => (
              <article
                key={state.id}
                className="bg-[#F3F5F7] rounded-2xl border border-gray-200 p-6 sm:p-7 flex flex-col justify-between space-y-5 hover:border-[#142B45]/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-gray-200/80 pb-4">
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#E56A27] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{state.stateName}</span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black text-[#142B45] leading-snug">
                        <a
                          href={`/india/${state.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectLocation({ stateSlug: state.id });
                          }}
                          className="hover:text-[#E56A27] transition-colors"
                        >
                          {state.heading}
                        </a>
                      </h2>
                    </div>
                    <a
                      href={`/india/${state.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectLocation({ stateSlug: state.id });
                      }}
                      className="text-xs font-bold text-[#142B45] hover:text-[#E56A27] bg-white border border-gray-200 hover:border-[#E56A27] px-2.5 py-1 rounded-md tabular-nums whitespace-nowrap shrink-0 transition-colors"
                    >
                      {state.cities.length} Cities
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {state.intro}
                  </p>

                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#142B45]">
                      Dedicated City Pages in {state.stateName}:
                    </div>
                    <ul
                      className={`grid gap-2 ${
                        visibleStates.length === 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                      }`}
                    >
                      {state.cities.map((city) => (
                        <li
                          key={`${state.id}-${city.slug}`}
                          className="bg-white rounded-xl px-3.5 py-2.5 border border-gray-200/80 hover:border-[#E56A27]/60 transition-colors"
                        >
                          <a
                            href={`/india/${state.id}/${city.slug}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectLocation({ stateSlug: state.id, citySlug: city.slug });
                            }}
                            className="w-full text-left flex items-start justify-between gap-2.5 group"
                          >
                            <span className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E56A27] shrink-0 mt-0.5" />
                              <span className="text-xs leading-relaxed text-gray-600">
                                <strong className="text-[#142B45] group-hover:text-[#E56A27] transition-colors font-bold">
                                  {city.name}:
                                </strong>{' '}
                                {city.description}
                              </span>
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#E56A27] shrink-0 mt-0.5 transition-colors" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-200/80 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => onOpenInquiry(`Conveyor Components Enquiry – ${state.stateName}`)}
                    className="text-xs font-semibold text-gray-600 hover:text-[#142B45] transition-colors"
                  >
                    Quick Quote for {state.stateName}
                  </button>
                  <a
                    href={`/india/${state.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectLocation({ stateSlug: state.id });
                    }}
                    className="text-xs font-bold text-[#E56A27] hover:text-[#142B45] flex items-center gap-1.5 whitespace-nowrap transition-colors"
                  >
                    <span>Open {state.stateName} Homepage</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Request a Quote for Industrial Conveyor Components Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#142B45] rounded-3xl p-8 sm:p-12 lg:p-16 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-10 bg-[radial-gradient(#E56A27_1.5px,transparent_1.5px)] [background-size:20px_20px]"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
                Pan-India Quotation Desk · Sony Engineers
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-balance">
                Request a Quote for Industrial Conveyor Components
              </h2>
              <p className="text-gray-300 text-base leading-relaxed max-w-2xl">
                Looking for MS conveyor rollers, conveyor idlers, frames or pulleys for projects in Gujarat, Rajasthan, Odisha, Chhattisgarh, Maharashtra, Karnataka, Jharkhand, Madhya Pradesh, Andhra Pradesh or Telangana? Share your specifications, drawings and quantities with Sony Engineers for prompt industrial pricing.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1 text-sm font-semibold">
                <a href="tel:+919426406311" className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors whitespace-nowrap">
                  <Phone className="w-4 h-4 text-[#E56A27] shrink-0" />
                  <span>+91 94264 06311</span>
                </a>
                <a href="mailto:sonyengineers11@gmail.com" className="flex items-center gap-2 text-white hover:text-[#E56A27] transition-colors whitespace-nowrap">
                  <Mail className="w-4 h-4 text-[#E56A27] shrink-0" />
                  <span>sonyengineers11@gmail.com</span>
                </a>
                <span className="flex items-center gap-2 text-gray-300">
                  <MapPin className="w-4 h-4 text-[#E56A27] shrink-0" />
                  <span>GIDC, V.U. Nagar, Anand, Gujarat, India</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-3">
              <button
                onClick={() => onOpenInquiry()}
                className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Request a Quote</span>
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
                  href="https://wa.me/919426406311?text=Hello%20Sony%20Engineers%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20industrial%20conveyor%20components."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366]/90 hover:bg-[#25D366] text-white px-4 py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap shadow-md"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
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
