import React, { useState } from 'react';
import { PageTab, ProductCategory } from '../types';
import { PRODUCT_CATEGORIES, PRODUCTS_DATA } from '../data/productsData';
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
} from 'lucide-react';

interface NavbarProps {
  activeTab: PageTab;
  setActiveTab: (tab: PageTab) => void;
  onSelectProductCategory: (category: 'all' | ProductCategory) => void;
  onRequestQuote: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onSelectProductCategory,
  onRequestQuote,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryClick = (category: 'all' | ProductCategory) => {
    onSelectProductCategory(category);
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#1F2B16] text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a href="tel:+919426406311" className="flex items-center gap-1.5 hover:text-[#A4D233] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#A4D233]" />
              <span>+91 94264 06311</span>
            </a>
            <a href="mailto:sonyengineers11@gmail.com" className="flex items-center gap-1.5 hover:text-[#A4D233] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#A4D233]" />
              <span>sonyengineers11@gmail.com</span>
            </a>
            <span className="hidden lg:flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#A4D233]" />
              <span>GIDC, V.U. Nagar, Anand, Gujarat</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-gray-200 text-xs font-semibold whitespace-nowrap">
              <ShieldCheck className="w-3.5 h-3.5 text-[#A4D233]" /> Est. 2000 · Believe in Quality
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white text-[#1F2B16] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between min-h-[84px] py-2 items-center gap-4">
            {/* Logo */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('home');
              }}
              className="cursor-pointer flex items-center group shrink-0"
              aria-label="Sony Engineers Home"
            >
              <img
                src="/assets/aistudio/Logo-2-e1729329160559-2048x470_9e569147.png"
                alt="Sony Engineers – Believe in Quality"
                className="h-11 sm:h-12 lg:h-14 xl:h-16 w-auto max-w-[230px] sm:max-w-[260px] lg:max-w-[270px] xl:max-w-[310px] object-contain transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </a>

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
                          ? 'bg-[#1F2B16] text-white shadow-sm'
                          : 'text-gray-700 hover:bg-gray-100 hover:text-[#1F2B16]'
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
                            className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#588000] hover:bg-gray-50 border-b border-gray-100 flex items-center justify-between"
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
                                <div className="flex items-center justify-between text-sm font-bold text-[#1F2B16]">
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
                        ? 'bg-[#1F2B16] text-white shadow-sm'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-[#1F2B16]'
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
                className="bg-[#588000] hover:bg-[#466600] text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-md transition-all flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Send Inquiry</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-[#1F2B16] hover:bg-gray-100 focus:outline-none"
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
                        ? 'bg-[#1F2B16] text-white font-semibold'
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
                        className="w-full text-left px-3 py-2 rounded-lg text-sm font-bold text-[#588000] hover:bg-gray-50"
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
                      ? 'bg-[#1F2B16] text-white font-semibold'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              )
            )}

            <div className="pt-2 px-2 space-y-2 border-t border-gray-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full bg-[#588000] text-white py-3 rounded-lg font-bold text-center shadow-md flex items-center justify-center gap-2"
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
