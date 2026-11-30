import React, { useState, useEffect } from 'react';
import { ProductItem, ProductCategory } from '../types';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';
import { Search, ArrowRight, ShieldCheck, CheckCircle2, Factory, Layers, Wrench, Package, Cpu, X } from 'lucide-react';

interface ProductsViewProps {
  onOpenInquiry: (productName?: string) => void;
  initialCategory?: 'all' | ProductCategory;
  onCategoryChange?: (cat: 'all' | ProductCategory) => void;
}

const CATEGORY_ICONS: Record<'all' | ProductCategory, React.ComponentType<{ className?: string }>> = {
  all: Layers,
  roller: Factory,
  frame: Wrench,
  pulley: Package,
  gears: Cpu,
  spares: ShieldCheck,
};

export const ProductsView: React.FC<ProductsViewProps> = ({
  onOpenInquiry,
  initialCategory = 'all',
  onCategoryChange,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProductCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProductModal, setActiveProductModal] = useState<ProductItem | null>(null);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const handleSelectCategory = (cat: 'all' | ProductCategory) => {
    setSelectedCategory(cat);
    onCategoryChange?.(cat);
  };

  const categoryTabs: { id: 'all' | ProductCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Products', count: PRODUCTS_DATA.length },
    ...PRODUCT_CATEGORIES.map((c) => ({
      id: c.id,
      label: c.name,
      count: PRODUCTS_DATA.filter((p) => p.category === c.id).length,
    })),
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.shortDesc.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const sectionsToRender =
    selectedCategory === 'all' && !normalizedQuery
      ? PRODUCT_CATEGORIES.map((cat, idx) => ({
          index: idx + 1,
          meta: cat,
          items: PRODUCTS_DATA.filter((p) => p.category === cat.id),
        }))
      : null;

  const renderProductCard = (product: ProductItem) => {
    const categoryLabel =
      PRODUCT_CATEGORIES.find((c) => c.id === product.category)?.name ?? product.category;

    return (
      <div
        key={product.id}
        className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-200 overflow-hidden flex flex-col group"
      >
        <div
          className="relative h-52 overflow-hidden bg-gray-100 cursor-pointer"
          onClick={() => setActiveProductModal(product)}
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 bg-[#1F2B16] text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider shadow">
            {categoryLabel}
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h3
              onClick={() => setActiveProductModal(product)}
              className="text-xl font-bold text-[#1F2B16] hover:text-[#588000] cursor-pointer transition-colors"
            >
              {product.name}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">{product.shortDesc}</p>
          </div>

          {product.features && (
            <div className="space-y-1.5 pt-2 border-t border-gray-100">
              {product.features.slice(0, 2).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#588000] shrink-0" />
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
            <button
              onClick={() => setActiveProductModal(product)}
              className="text-xs font-bold text-[#1F2B16] hover:text-[#588000] flex items-center gap-1 whitespace-nowrap"
            >
              <span>View Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenInquiry(product.name)}
              className="bg-[#588000] hover:bg-[#466600] text-white px-4 py-2 rounded-lg text-xs font-bold shadow transition-all whitespace-nowrap"
            >
              Inquire Now
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
            Industrial Catalog · 5 Core Product Lines
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Our Product Range</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Engineered for performance and manufactured for reliability — covering Roller, Frame, Pulley, Gears, and Spares.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 space-y-5">
          {/* Categories */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categoryTabs.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id];
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#1F2B16] text-white shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#A4D233]' : 'text-gray-500'}`} />
                  <span>{cat.label}</span>
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-gray-300' : 'text-gray-500'
                    }`}
                  >
                    ({cat.count})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search input */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Carrying Roller, Head Pulley, J Hooks, Wire Mesh..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
            />
          </div>
        </div>
      </section>

      {/* Grouped Catalog View OR Filtered Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {sectionsToRender ? (
          sectionsToRender.map(({ index, meta, items }) => (
            <div key={meta.id} className="space-y-6">
              {/* Category Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-gray-200">
                <div className="space-y-1">
                  <div className="text-xs font-bold uppercase tracking-widest text-[#588000] tabular-nums">
                    0{index}. Product Category
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1F2B16]">{meta.name}</h2>
                  <p className="text-sm text-gray-600">{meta.tagline}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs font-semibold text-gray-500 tabular-nums">
                    {items.length} {items.length === 1 ? 'Product' : 'Products'}
                  </span>
                  <button
                    onClick={() => handleSelectCategory(meta.id)}
                    className="text-xs font-bold text-[#1F2B16] hover:text-[#588000] flex items-center gap-1 whitespace-nowrap"
                  >
                    <span>Filter {meta.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Cards Grid */}
              <div
                className={`grid grid-cols-1 gap-6 ${
                  items.length === 1
                    ? 'md:grid-cols-1 max-w-2xl'
                    : items.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                }`}
              >
                {items.map((product) => renderProductCard(product))}
              </div>
            </div>
          ))
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 space-y-4">
            <p className="text-gray-600 text-base">No conveyor products found matching your search criteria.</p>
            <button
              onClick={() => {
                handleSelectCategory('all');
                setSearchQuery('');
              }}
              className="bg-[#1F2B16] hover:bg-[#2C3D20] text-white px-6 py-2.5 rounded-xl text-sm font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {selectedCategory !== 'all' && (
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-gray-200">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-black text-[#1F2B16]">
                    {PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory)?.tagline}
                  </p>
                </div>
                <button
                  onClick={() => handleSelectCategory('all')}
                  className="text-xs font-bold text-[#588000] hover:underline whitespace-nowrap"
                >
                  View All Categories
                </button>
              </div>
            )}

            <div
              className={`grid grid-cols-1 gap-6 ${
                filteredProducts.length === 1
                  ? 'md:grid-cols-1 max-w-2xl'
                  : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
              }`}
            >
              {filteredProducts.map((product) => renderProductCard(product))}
            </div>
          </div>
        )}
      </section>

      {/* Product Detail Modal */}
      {activeProductModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 max-h-[90vh] flex flex-col">
            <div className="bg-[#1F2B16] text-white p-6 flex justify-between items-center">
              <div>
                <span className="text-xs text-[#A4D233] font-bold uppercase tracking-wider">
                  {PRODUCT_CATEGORIES.find((c) => c.id === activeProductModal.category)?.name}
                </span>
                <h2 className="text-2xl font-black">{activeProductModal.name}</h2>
              </div>
              <button
                onClick={() => setActiveProductModal(null)}
                className="text-gray-300 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
              <div className="h-64 rounded-xl overflow-hidden bg-gray-100 shadow-inner">
                <img
                  src={activeProductModal.image}
                  alt={activeProductModal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-[#1F2B16] text-lg">Product Description</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{activeProductModal.fullDesc}</p>
              </div>

              {activeProductModal.features && (
                <div className="space-y-3">
                  <h3 className="font-bold text-[#1F2B16] text-lg">Key Features &amp; Advantages</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProductModal.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#588000] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeProductModal.applications && activeProductModal.applications.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-bold text-[#1F2B16] text-lg">Industrial Applications</h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProductModal.applications.map((app, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-semibold text-[#1F2B16] bg-[#F4F6F0] border border-gray-200 px-3 py-1.5 rounded-lg"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {activeProductModal.specifications && (
                <div className="space-y-3">
                  <h3 className="font-bold text-[#1F2B16] text-lg">Technical Specifications</h3>
                  <div className="bg-[#F4F6F0] p-4 rounded-xl space-y-2 border border-gray-200">
                    {Object.entries(activeProductModal.specifications).map(([key, val], idx) => (
                      <div
                        key={idx}
                        className="flex justify-between gap-4 text-xs py-1.5 border-b border-gray-200 last:border-0"
                      >
                        <span className="font-bold text-gray-700">{key}:</span>
                        <span className="text-[#1F2B16] font-semibold text-right">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setActiveProductModal(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const prodName = activeProductModal.name;
                  setActiveProductModal(null);
                  onOpenInquiry(prodName);
                }}
                className="bg-[#588000] hover:bg-[#466600] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                {activeProductModal.ctaLabel || 'Send Inquiry for This Product'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
