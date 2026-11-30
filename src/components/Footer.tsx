import React from 'react';
import { PageTab, ProductCategory, SelectedExportTarget, SelectedLocation } from '../types';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { INDIA_STATE_COVERAGE } from '../data/indiaLocationsData';
import { INTERNATIONAL_STATS } from '../data/internationalLocationsData';
import { getExportPath } from '../utils/seo';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, Globe } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: PageTab) => void;
  onSelectLocation: (location: SelectedLocation) => void;
  onSelectExport: (target: SelectedExportTarget) => void;
  onSelectProductCategory: (category: ProductCategory) => void;
}

export const Footer: React.FC<FooterProps> = ({
  setActiveTab,
  onSelectLocation,
  onSelectExport,
  onSelectProductCategory,
}) => {
  const handleNav = (tab: PageTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryNav = (cat: ProductCategory) => {
    onSelectProductCategory(cat);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const exportQuickLinks: { label: string; target: SelectedExportTarget }[] = [
    { label: `Tier 1 Global (${INTERNATIONAL_STATS.tier1Count})`, target: { regionSlug: 'tier-1' } },
    { label: `Middle East (${INTERNATIONAL_STATS.middleEastCount})`, target: { regionSlug: 'middle-east' } },
    { label: `UAE – All ${INTERNATIONAL_STATS.uaeEmiratesCount} Emirates`, target: { regionSlug: 'uae-emirates' } },
    { label: `Africa – All ${INTERNATIONAL_STATS.africaCount} Countries`, target: { regionSlug: 'africa' } },
    { label: 'Chile', target: { regionSlug: 'tier-1', countrySlug: 'chile' } },
    { label: 'Indonesia', target: { regionSlug: 'tier-1', countrySlug: 'indonesia' } },
    { label: 'Vietnam', target: { regionSlug: 'tier-1', countrySlug: 'vietnam' } },
    { label: 'Philippines', target: { regionSlug: 'tier-1', countrySlug: 'philippines' } },
    { label: 'Malaysia', target: { regionSlug: 'tier-1', countrySlug: 'malaysia' } },
    { label: 'Peru', target: { regionSlug: 'tier-1', countrySlug: 'peru' } },
    { label: 'Saudi Arabia', target: { regionSlug: 'middle-east', countrySlug: 'saudi-arabia' } },
    { label: 'South Africa', target: { regionSlug: 'africa', countrySlug: 'south-africa' } },
  ];

  return (
    <footer className="bg-[#1F2B16] text-white pt-16 pb-8 border-t-4 border-[#588000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              className="inline-flex items-center bg-white rounded-xl px-4 py-3 shadow-md hover:opacity-95 transition-opacity w-full max-w-[290px]"
              aria-label="Sony Engineers Home"
            >
              <img
                src="/assets/aistudio/Logo-2-e1729329160559-2048x470_9e569147.png"
                alt="Sony Engineers – Believe in Quality"
                className="w-full h-auto max-h-16 object-contain"
              />
            </a>
            <p className="text-gray-300 text-sm leading-relaxed">
              Established in 2000, Sony Engineers is a trusted manufacturer and exporter of heavy-duty industrial conveyor rollers, idlers, pulleys, conveyor frames, gears and spares.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#A4D233] font-semibold bg-white/5 p-2.5 rounded-lg border border-white/10 w-fit">
              <ShieldCheck className="w-4 h-4" /> ISO-Standard Quality Manufacturing
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-[#588000] pb-2 w-fit">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home (India)' },
                { id: 'oman', label: 'Oman / Middle East' },
                { id: 'about', label: 'About Us' },
                { id: 'products', label: 'Our Products' },
                { id: 'why-us', label: 'Why Choose Us' },
                { id: 'knowledge', label: 'Knowledge Centre' },
                { id: 'gallery', label: 'Photo Gallery' },
                { id: 'inquiry', label: 'Send Inquiry' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id as PageTab)}
                    className="text-gray-300 hover:text-[#A4D233] flex items-center gap-2 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#A4D233]" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-[#588000] pb-2 w-fit">Our Products</h3>
            <ul className="space-y-2.5 text-sm">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => handleCategoryNav(cat.id)}
                    className="text-gray-300 hover:text-[#A4D233] flex items-center gap-2 text-left transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-[#A4D233] shrink-0" />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white border-b border-[#588000] pb-2 w-fit">Head Office</h3>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#A4D233] shrink-0 mt-0.5" />
                <span>Plot No. 131/C, Near Krimy Biscuit, Opp. Uma Marbles, GIDC, V.U. Nagar, Anand – 388121, Gujarat, India.</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#A4D233] shrink-0" />
                <a href="tel:+919426406311" className="hover:text-[#A4D233] transition-colors font-semibold">
                  +91 94264 06311
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#A4D233] shrink-0" />
                <a href="mailto:sonyengineers11@gmail.com" className="hover:text-[#A4D233] transition-colors">
                  sonyengineers11@gmail.com
                </a>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={() => handleNav('inquiry')}
                className="w-full bg-[#588000] hover:bg-[#466600] text-white py-2.5 rounded-lg font-bold text-sm shadow-md transition-all text-center"
              >
                Request a Quote Now
              </button>
            </div>
          </div>

        </div>

        {/* India Location Clusters Bar (10 States · 57 Cities) */}
        <div className="py-7 border-b border-white/10 space-y-3">
          <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
            India Location Clusters (10 States · 57 Cities)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2.5 text-xs">
            {INDIA_STATE_COVERAGE.map((state) => (
              <a
                key={state.id}
                href={`/india/${state.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectLocation({ stateSlug: state.id });
                }}
                className="text-gray-300 hover:text-[#A4D233] transition-colors flex items-center gap-1.5"
              >
                <MapPin className="w-3 h-3 text-[#A4D233] shrink-0" />
                <span className="truncate">{state.stateName} ({state.cities.length})</span>
              </a>
            ))}
            <a
              href="/oman"
              onClick={(e) => {
                e.preventDefault();
                handleNav('oman');
              }}
              className="text-gray-300 hover:text-[#A4D233] transition-colors flex items-center gap-1.5 font-semibold"
            >
              <Globe className="w-3 h-3 text-[#A4D233] shrink-0" />
              <span className="truncate">Oman Export Page</span>
            </a>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNav('home');
              }}
              className="text-gray-300 hover:text-[#A4D233] transition-colors flex items-center gap-1.5 font-semibold"
            >
              <MapPin className="w-3 h-3 text-[#A4D233] shrink-0" />
              <span className="truncate">Pan-India Home</span>
            </a>
          </div>
        </div>

        {/* International Export SEO Markets Bar (Tier 1, Middle East, UAE 7 Emirates, Africa 54) */}
        <div className="py-7 border-b border-white/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
              International Export SEO Markets ({INTERNATIONAL_STATS.totalCount} Countries &amp; Emirates)
            </div>
            <a
              href="/export"
              onClick={(e) => {
                e.preventDefault();
                onSelectExport({});
              }}
              className="text-xs font-bold text-gray-300 hover:text-[#A4D233] transition-colors"
            >
              Explore All Regions →
            </a>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-4 gap-y-2.5 text-xs">
            {exportQuickLinks.map((item) => (
              <a
                key={item.label}
                href={getExportPath(item.target)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectExport(item.target);
                }}
                className="text-gray-300 hover:text-[#A4D233] transition-colors flex items-center gap-1.5"
              >
                <Globe className="w-3 h-3 text-[#A4D233] shrink-0" />
                <span className="truncate">{item.label}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <div>
            © 2026 Sony Engineers. All Rights Reserved. Established in 2000.
          </div>
          <div className="flex items-center gap-6">
            <span>Believe in Quality</span>
            <span>•</span>
            <span>Industrial Conveyor Specialists</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
