import React, { useState } from 'react';
import {
  InternationalRegionId,
  PageTab,
  ProductCategory,
  SelectedExportTarget,
  SelectedLocation,
} from '../types';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA } from '../data/productsData';
import { INDIA_STATE_COVERAGE, getStateBySlug, getCityBySlug } from '../data/indiaLocationsData';
import {
  AFRICA_COUNTRIES,
  EXPORT_REGIONS,
  getExportMarket,
  INTERNATIONAL_STATS,
  MIDDLE_EAST_COUNTRIES,
  TIER1_COUNTRIES,
  UAE_EMIRATES,
} from '../data/internationalLocationsData';
import { getExportPath } from '../utils/seo';
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  MessageSquare,
  ShieldCheck,
  Factory,
  Globe,
  Star,
} from 'lucide-react';

interface NavbarProps {
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
  selectedLocation: SelectedLocation | null;
  selectedExport: SelectedExportTarget | null;
  onSelectLocation: (location: SelectedLocation) => void;
  onSelectExport: (target: SelectedExportTarget) => void;
  onSelectProductCategory: (category: 'all' | ProductCategory) => void;
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedLocation,
  selectedExport,
  onSelectLocation,
  onSelectExport,
  onSelectProductCategory,
  onRequestQuote,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);
  const [exportDropdownOpen, setExportDropdownOpen] = useState(false);
  const [exportMenuTab, setExportMenuTab] = useState<InternationalRegionId>('tier-1');
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileLocationsOpen, setMobileLocationsOpen] = useState(false);
  const [mobileExportOpen, setMobileExportOpen] = useState(false);

  const activeLocationLabel = (() => {
    if (activeTab !== 'location' || !selectedLocation) return 'India Locations';
    if (selectedLocation.citySlug) {
      const match = getCityBySlug(selectedLocation.stateSlug, selectedLocation.citySlug);
      if (match) return match.city.name;
    }
    const st = getStateBySlug(selectedLocation.stateSlug);
    return st ? st.stateName : 'India Locations';
  })();

  const activeExportLabel = (() => {
    if (activeTab === 'oman') return 'Oman';
    if (activeTab !== 'export' || !selectedExport) return 'Global Export';
    if (selectedExport.emirateSlug) {
      return getExportMarket('uae-emirates', selectedExport.emirateSlug)?.name || 'UAE Emirates';
    }
    if (selectedExport.regionSlug && selectedExport.countrySlug) {
      return getExportMarket(selectedExport.regionSlug, selectedExport.countrySlug)?.name || 'Global Export';
    }
    if (selectedExport.regionSlug) {
      return EXPORT_REGIONS[selectedExport.regionSlug].shortName;
    }
    return 'Global Export';
  })();

  const navItems: { id: PageTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'products', label: 'Products' },
    { id: 'why-us', label: 'Why Choose Us' },
    { id: 'knowledge', label: 'Knowledge' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (tab: PageTab) => {
    if (tab === 'products') {
      onSelectProductCategory('all');
    } else {
      setActiveTab(tab);
    }
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setLocationsDropdownOpen(false);
    setExportDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLocationClick = (loc: SelectedLocation) => {
    onSelectLocation(loc);
    setMobileMenuOpen(false);
    setLocationsDropdownOpen(false);
    setMobileLocationsOpen(false);
  };

  const handleExportClick = (target: SelectedExportTarget) => {
    onSelectExport(target);
    setMobileMenuOpen(false);
    setExportDropdownOpen(false);
    setMobileExportOpen(false);
  };

  const handleCategoryClick = (category: 'all' | ProductCategory) => {
    onSelectProductCategory(category);
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exportDropdownMarkets =
    exportMenuTab === 'tier-1'
      ? TIER1_COUNTRIES
      : exportMenuTab === 'middle-east'
      ? MIDDLE_EAST_COUNTRIES
      : exportMenuTab === 'uae-emirates'
      ? UAE_EMIRATES
      : AFRICA_COUNTRIES;

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#142B45] text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="tel:+919426406311" className="flex items-center gap-1.5 hover:text-[#E56A27] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#E56A27]" />
              <span>+91 94264 06311</span>
            </a>
            <a href="mailto:sonyengineers11@gmail.com" className="flex items-center gap-1.5 hover:text-[#E56A27] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#E56A27]" />
              <span>sonyengineers11@gmail.com</span>
            </a>
            <span className="hidden xl:flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#E56A27]" />
              <span>GIDC, V.U. Nagar, Anand, Gujarat</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Region Homepage Switcher: India | India Locations | Global Export (Tier 1, Middle East, UAE 7, Africa 54) */}
            <div className="inline-flex items-center bg-white/10 rounded-md p-0.5 border border-white/15">
              <button
                onClick={() => handleNavClick('home')}
                className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-colors whitespace-nowrap ${
                  activeTab === 'home'
                    ? 'bg-[#E56A27] text-white'
                    : 'text-gray-200 hover:text-white'
                }`}
              >
                India
              </button>

              {/* India Locations Cluster Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => {
                  setLocationsDropdownOpen(true);
                  setExportDropdownOpen(false);
                }}
                onMouseLeave={() => setLocationsDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    setLocationsDropdownOpen((prev) => !prev);
                    setExportDropdownOpen(false);
                  }}
                  className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                    activeTab === 'location'
                      ? 'bg-[#E56A27] text-white'
                      : 'text-gray-200 hover:text-white'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span>{activeLocationLabel}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {locationsDropdownOpen && (
                  <div className="absolute right-0 top-full pt-2 w-[320px] sm:w-[540px] z-[60]">
                    <div className="bg-white text-[#142B45] rounded-xl shadow-2xl border border-gray-200 p-4 max-h-[75vh] overflow-y-auto">
                      <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-gray-100">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[#E56A27]">
                          India Location Clusters (10 States · 57 Cities)
                        </span>
                        <button
                          onClick={() => handleNavClick('home')}
                          className="text-[11px] font-bold text-[#142B45] hover:text-[#E56A27]"
                        >
                          Pan-India Home
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {INDIA_STATE_COVERAGE.map((st) => (
                          <div
                            key={st.id}
                            className="bg-[#F3F5F7] rounded-lg p-2.5 border border-gray-200/80 space-y-1.5"
                          >
                            <a
                              href={`/india/${st.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLocationClick({ stateSlug: st.id });
                              }}
                              className="flex items-center justify-between text-xs font-black text-[#142B45] hover:text-[#E56A27] transition-colors"
                            >
                              <span>{st.stateName}</span>
                              <span className="text-[10px] font-bold text-[#E56A27] tabular-nums">
                                {st.cities.length} Cities →
                              </span>
                            </a>
                            <div className="flex flex-wrap gap-x-2 gap-y-1">
                              {st.cities.map((c) => (
                                <a
                                  key={c.slug}
                                  href={`/india/${st.id}/${c.slug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleLocationClick({ stateSlug: st.id, citySlug: c.slug });
                                  }}
                                  className={`text-[11px] font-medium transition-colors ${
                                    selectedLocation?.stateSlug === st.id &&
                                    selectedLocation?.citySlug === c.slug
                                      ? 'text-[#E56A27] font-bold underline'
                                      : 'text-gray-600 hover:text-[#E56A27]'
                                  }`}
                                >
                                  {c.name}
                                </a>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Global Export Dropdown: Tier 1 (10), Middle East (9), UAE (7 Emirates), Africa (54) */}
              <div
                className="relative"
                onMouseEnter={() => {
                  setExportDropdownOpen(true);
                  setLocationsDropdownOpen(false);
                }}
                onMouseLeave={() => setExportDropdownOpen(false)}
              >
                <button
                  onClick={() => {
                    setExportDropdownOpen((prev) => !prev);
                    setLocationsDropdownOpen(false);
                  }}
                  className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                    activeTab === 'export' || activeTab === 'oman'
                      ? 'bg-[#E56A27] text-white'
                      : 'text-gray-200 hover:text-white'
                  }`}
                >
                  <Globe className="w-3 h-3" />
                  <span>{activeExportLabel}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>

                {exportDropdownOpen && (
                  <div className="absolute right-0 top-full pt-2 w-[330px] sm:w-[600px] z-[60]">
                    <div className="bg-white text-[#142B45] rounded-xl shadow-2xl border border-gray-200 p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-gray-100">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[#E56A27]">
                          International Export Markets ({INTERNATIONAL_STATS.totalCount} Pages)
                        </span>
                        <a
                          href="/export"
                          onClick={(e) => {
                            e.preventDefault();
                            handleExportClick({});
                          }}
                          className="text-[11px] font-bold text-[#142B45] hover:text-[#E56A27]"
                        >
                          View All Export Hubs →
                        </a>
                      </div>

                      {/* Region Tabs */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {(
                          [
                            { id: 'tier-1', label: `Tier 1 (${INTERNATIONAL_STATS.tier1Count})` },
                            { id: 'middle-east', label: `Middle East (${INTERNATIONAL_STATS.middleEastCount})` },
                            { id: 'uae-emirates', label: `UAE Emirates (${INTERNATIONAL_STATS.uaeEmiratesCount})` },
                            { id: 'africa', label: `Africa (${INTERNATIONAL_STATS.africaCount})` },
                          ] as { id: InternationalRegionId; label: string }[]
                        ).map((rt) => (
                          <button
                            key={rt.id}
                            onClick={() => setExportMenuTab(rt.id)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-colors text-center ${
                              exportMenuTab === rt.id
                                ? 'bg-[#142B45] text-white'
                                : 'bg-[#F3F5F7] text-[#142B45] hover:text-[#E56A27]'
                            }`}
                          >
                            {rt.label}
                          </button>
                        ))}
                      </div>

                      {/* Active Region Hub Link */}
                      <div className="flex items-center justify-between bg-[#F3F5F7] px-3 py-2 rounded-lg border border-gray-200/80">
                        <span className="text-xs font-bold text-[#142B45]">
                          {EXPORT_REGIONS[exportMenuTab].name}
                        </span>
                        <a
                          href={getExportPath({ regionSlug: exportMenuTab })}
                          onClick={(e) => {
                            e.preventDefault();
                            handleExportClick({ regionSlug: exportMenuTab });
                          }}
                          className="text-[11px] font-bold text-[#E56A27] hover:underline whitespace-nowrap"
                        >
                          Open Region Hub →
                        </a>
                      </div>

                      {/* Country / Emirate Links */}
                      <div className="max-h-[45vh] overflow-y-auto pr-1">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                          {exportDropdownMarkets.map((m) => {
                            const itemTarget: SelectedExportTarget =
                              m.regionId === 'uae-emirates'
                                ? { regionSlug: 'uae-emirates', emirateSlug: m.slug }
                                : { regionSlug: m.regionId, countrySlug: m.slug };
                            return (
                              <a
                                key={m.slug}
                                href={getExportPath(itemTarget)}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleExportClick(itemTarget);
                                }}
                                className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold border flex items-center justify-between gap-1 transition-colors ${
                                  m.isPriority
                                    ? 'bg-[#E56A27]/8 border-[#E56A27]/30 text-[#142B45] hover:bg-[#E56A27] hover:text-white'
                                    : 'bg-gray-50 border-gray-200/80 text-gray-700 hover:border-[#E56A27] hover:text-[#E56A27]'
                                }`}
                              >
                                <span className="truncate">{m.name}</span>
                                {m.isPriority && (
                                  <Star className="w-2.5 h-2.5 text-[#E56A27] fill-[#E56A27] shrink-0" />
                                )}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <span className="hidden xl:inline-flex items-center gap-1 text-gray-200 text-xs font-semibold whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#E56A27]" /> Est. 2000
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white text-[#142B45] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center gap-4">
            {/* Logo */}
            <div
              onClick={() => handleNavClick('home')}
              className="cursor-pointer flex items-center gap-3 group shrink-0"
            >
              <div className="w-11 h-11 bg-[#142B45] rounded-lg flex items-center justify-center text-white shadow-md group-hover:bg-[#E56A27] transition-colors shrink-0">
                <Factory className="w-6 h-6" />
              </div>
              <div className="whitespace-nowrap">
                <div className="text-lg sm:text-xl font-black tracking-tight text-[#142B45] flex items-center gap-1.5">
                  SONY <span className="text-[#E56A27]">ENGINEERS</span>
                </div>
                <div className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                  Believe in Quality
                </div>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navItems.map((item) =>
                item.id === 'products' ? (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setProductsDropdownOpen(true)}
                    onMouseLeave={() => setProductsDropdownOpen(false)}
                  >
                    <button
                      onClick={() => handleNavClick('products')}
                      className={`px-3 py-2 rounded-md text-sm font-semibold transition-all whitespace-nowrap shrink-0 flex items-center gap-1 ${
                        activeTab === 'products'
                          ? 'bg-[#142B45] text-white shadow-sm'
                          : 'text-gray-700 hover:bg-gray-100 hover:text-[#142B45]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>

                    {productsDropdownOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-50">
                        <div className="bg-white rounded-xl shadow-xl border border-gray-200 py-2 overflow-hidden">
                          <button
                            onClick={() => handleCategoryClick('all')}
                            className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#E56A27] hover:bg-gray-50 border-b border-gray-100 flex items-center justify-between"
                          >
                            <span>All Products</span>
                            <span className="tabular-nums text-gray-400">{PRODUCTS_DATA.length}</span>
                          </button>
                          {PRODUCT_CATEGORIES.map((cat) => {
                            const items = PRODUCTS_DATA.filter((p) => p.category === cat.id);
                            return (
                              <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.id)}
                                className="w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors flex flex-col gap-0.5"
                              >
                                <div className="flex items-center justify-between text-sm font-bold text-[#142B45]">
                                  <span>{cat.name}</span>
                                  <span className="text-xs font-semibold text-gray-400 tabular-nums">
                                    {items.length}
                                  </span>
                                </div>
                                <div className="text-[11px] text-gray-500 truncate">
                                  {items.map((i) => i.name).join(', ')}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2 rounded-md text-sm font-semibold transition-all whitespace-nowrap shrink-0 ${
                      activeTab === item.id
                        ? 'bg-[#142B45] text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-[#142B45]'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>

            {/* Action Button */}
            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <button
                onClick={onRequestQuote}
                className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Send Inquiry</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-[#142B45] hover:bg-gray-100 focus:outline-none"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 px-4 pt-2 pb-6 space-y-1 shadow-xl max-h-[82vh] overflow-y-auto">
            {navItems.map((item) =>
              item.id === 'products' ? (
                <div key={item.id} className="space-y-1">
                  <button
                    onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                    className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between ${
                      activeTab === 'products'
                        ? 'bg-[#142B45] text-white font-semibold'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileProductsOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {mobileProductsOpen && (
                    <div className="pl-4 space-y-1">
                      <button
                        onClick={() => handleCategoryClick('all')}
                        className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-[#E56A27] hover:bg-gray-50"
                      >
                        All Products ({PRODUCTS_DATA.length})
                      </button>
                      {PRODUCT_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => handleCategoryClick(cat.id)}
                          className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-between"
                        >
                          <span>{cat.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between ${
                    activeTab === item.id
                      ? 'bg-[#142B45] text-white font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              )
            )}

            <div className="pt-2 px-2 space-y-2 border-t border-gray-100">
              {/* Mobile India Locations */}
              <div className="space-y-1">
                <button
                  onClick={() => setMobileLocationsOpen(!mobileLocationsOpen)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center justify-between ${
                    activeTab === 'location'
                      ? 'bg-[#142B45] text-white'
                      : 'bg-[#F3F5F7] text-[#142B45]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#E56A27]" />
                    <span>India Locations (10 States · 57 Cities)</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileLocationsOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileLocationsOpen && (
                  <div className="pl-3 pr-1 py-1 space-y-2 max-h-60 overflow-y-auto">
                    {INDIA_STATE_COVERAGE.map((st) => (
                      <div key={st.id} className="bg-gray-50 rounded-lg p-2.5 border border-gray-200/70 space-y-1.5">
                        <a
                          href={`/india/${st.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleLocationClick({ stateSlug: st.id });
                          }}
                          className="flex items-center justify-between text-xs font-black text-[#142B45]"
                        >
                          <span>{st.stateName}</span>
                          <span className="text-[11px] text-[#E56A27]">Open Page →</span>
                        </a>
                        <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                          {st.cities.map((c) => (
                            <a
                              key={c.slug}
                              href={`/india/${st.id}/${c.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLocationClick({ stateSlug: st.id, citySlug: c.slug });
                              }}
                              className="text-[11px] font-medium text-gray-600 hover:text-[#E56A27]"
                            >
                              {c.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile International Export Regions */}
              <div className="space-y-1">
                <button
                  onClick={() => setMobileExportOpen(!mobileExportOpen)}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-bold flex items-center justify-between ${
                    activeTab === 'export' || activeTab === 'oman'
                      ? 'bg-[#142B45] text-white'
                      : 'bg-[#F3F5F7] text-[#142B45]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#E56A27]" />
                    <span>Global Export ({INTERNATIONAL_STATS.totalCount} Countries &amp; Emirates)</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${mobileExportOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExportOpen && (
                  <div className="pl-3 pr-1 py-1 space-y-1.5">
                    {(
                      [
                        { id: 'tier-1', label: `Tier 1 International (${INTERNATIONAL_STATS.tier1Count} Countries)` },
                        { id: 'middle-east', label: `Middle East (${INTERNATIONAL_STATS.middleEastCount} Countries)` },
                        { id: 'uae-emirates', label: `UAE – All ${INTERNATIONAL_STATS.uaeEmiratesCount} Emirates` },
                        { id: 'africa', label: `Africa – All ${INTERNATIONAL_STATS.africaCount} Countries` },
                      ] as { id: InternationalRegionId; label: string }[]
                    ).map((reg) => (
                      <a
                        key={reg.id}
                        href={getExportPath({ regionSlug: reg.id })}
                        onClick={(e) => {
                          e.preventDefault();
                          handleExportClick({ regionSlug: reg.id });
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-[#142B45] bg-gray-50 hover:bg-gray-100 flex items-center justify-between"
                      >
                        <span>{reg.label}</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#E56A27]" />
                      </a>
                    ))}
                    <a
                      href="/oman"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('oman');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold text-[#E56A27] bg-gray-50 hover:bg-gray-100 flex items-center justify-between"
                    >
                      <span>Oman / Middle East Dedicated Page</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full bg-[#E56A27] text-white py-3 rounded-lg font-bold text-center shadow-md flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Send Product Inquiry</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
