import React, { useState } from 'react';
import { PageTab, ProductCategory, SeoLandingPageData } from '../types';
import { PRODUCTS_DATA } from '../data/productsData';
import { SEO_LANDING_PAGES } from '../data/seoPagesData';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Factory,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';

interface SeoLandingViewProps {
  page: SeoLandingPageData;
  setActiveTab: (tab: PageTab) => void;
  onSelectSeoPage: (slug: string) => void;
  onSelectProductCategory: (category: 'all' | ProductCategory) => void;
  onOpenInquiry: (productName?: string) => void;
}

export const SeoLandingView: React.FC<SeoLandingViewProps> = ({
  page,
  setActiveTab,
  onSelectSeoPage,
  onSelectProductCategory,
  onOpenInquiry,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const matchedProducts = page.linkedProductIds
    .map((id) => PRODUCTS_DATA.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const productPages = SEO_LANDING_PAGES.filter((p) => p.kind === 'product');
  const industryPages = SEO_LANDING_PAGES.filter((p) => p.kind === 'industry');

  const whatsappText = encodeURIComponent(
    `Hello Sony Engineers, I would like a quotation for ${page.breadcrumbLabel}.`
  );

  return (
    <div className="pb-20">
      {/* Hero Banner */}
      <section className="relative bg-[#1F2B16] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={page.heroImage}
            alt={page.h1}
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F2B16]/95 via-[#1F2B16]/85 to-[#1F2B16]/65" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 sm:py-20">
          <div className="max-w-3xl space-y-5">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-300"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('home');
                }}
                className="hover:text-[#A4D233] transition-colors"
              >
                Home
              </a>
              <span className="text-white/40">/</span>
              {page.kind === 'product' ? (
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProductCategory('all');
                  }}
                  className="hover:text-[#A4D233] transition-colors"
                >
                  Products
                </a>
              ) : (
                <span className="text-gray-300">Industries</span>
              )}
              <span className="text-white/40">/</span>
              <span className="text-[#A4D233]">{page.breadcrumbLabel}</span>
            </nav>

            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#A4D233]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{page.heroEyebrow}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-[1.12] text-balance">
              {page.h1}
            </h1>

            <p className="text-gray-200 text-base sm:text-lg leading-relaxed max-w-2xl">
              {page.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onOpenInquiry(page.inquirySubject)}
                className="bg-[#588000] hover:bg-[#466600] text-white px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-xl transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <span>{page.ctaButtonLabel}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button
                onClick={() => onSelectProductCategory(page.linkedCategory)}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/30 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all backdrop-blur-md whitespace-nowrap"
              >
                <span>Explore Full Catalog</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="space-y-16 pt-14">
        {/* Intro + Quick Specs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                Sony Engineers · Anand, Gujarat
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1F2B16] leading-tight">
                {page.introHeading}
              </h2>
              {page.introParagraphs.map((para, idx) => (
                <p key={idx} className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>

            <div className="lg:col-span-5 bg-[#F4F6F0] rounded-2xl p-6 border border-gray-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#588000]">
                <Wrench className="w-4 h-4" />
                <span>Technical Overview</span>
              </div>
              <dl className="divide-y divide-gray-200/80">
                {page.specs.map((spec, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#1F2B16]">
                      {spec.label}
                    </dt>
                    <dd className="text-sm text-gray-700 mt-0.5">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Product Range + Matched Product Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                Manufacturing Portfolio
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#1F2B16]">
                {page.rangeHeading}
              </h2>
            </div>
            <button
              onClick={() => onSelectProductCategory(page.linkedCategory)}
              className="text-sm font-bold text-[#588000] hover:text-[#1F2B16] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>View All Products in Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {page.rangeItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl px-5 py-4 border border-gray-200 flex items-center gap-3 shadow-xs"
              >
                <CheckCircle2 className="w-5 h-5 text-[#588000] shrink-0" />
                <span className="text-sm font-bold text-[#1F2B16]">{item}</span>
              </div>
            ))}
          </div>

          {matchedProducts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {matchedProducts.slice(0, 8).map((prod) => (
                <article
                  key={prod.id}
                  className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="h-44 overflow-hidden bg-gray-100">
                    <img
                      src={prod.image}
                      alt={`${prod.name} – Sony Engineers`}
                      loading="lazy"
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-base font-black text-[#1F2B16]">{prod.name}</h3>
                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                        {prod.shortDesc}
                      </p>
                    </div>
                    <button
                      onClick={() => onOpenInquiry(prod.name)}
                      className="w-full bg-[#588000] hover:bg-[#466600] text-white py-2.5 rounded-lg text-xs font-bold transition-colors"
                    >
                      Inquire for {prod.name}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Materials & Customization + Industrial Applications */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#588000]">
                <Layers className="w-4 h-4" />
                <span>Engineering Specifications</span>
              </div>
              <h2 className="text-2xl font-black text-[#1F2B16]">{page.materialsHeading}</h2>
              {page.materialsParagraphs.map((para, idx) => (
                <p key={idx} className="text-sm text-gray-600 leading-relaxed">
                  {para}
                </p>
              ))}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {page.materialTags.map((tag, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F4F6F0] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-[#1F2B16] flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#588000] shrink-0" />
                    <span>{tag}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200 p-8 space-y-5 shadow-xs flex flex-col justify-between">
              <div className="space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#588000]">
                  <Factory className="w-4 h-4" />
                  <span>Industry Usage</span>
                </div>
                <h2 className="text-2xl font-black text-[#1F2B16]">{page.applicationsHeading}</h2>
                <ul className="space-y-3">
                  {page.applications.map((app, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm font-semibold text-[#1F2B16] bg-[#F4F6F0] px-4 py-3 rounded-xl border border-gray-200/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#588000] shrink-0 mt-0.5" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-gray-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-gray-500 mr-1">Industry Pages:</span>
                {industryPages.map((ind) => (
                  <a
                    key={ind.slug}
                    href={ind.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSeoPage(ind.slug);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      ind.slug === page.slug
                        ? 'bg-[#1F2B16] text-white border-[#1F2B16]'
                        : 'bg-[#F4F6F0] text-[#1F2B16] border-gray-200 hover:border-[#588000] hover:text-[#588000]'
                    }`}
                  >
                    {ind.breadcrumbLabel}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Sony Engineers + FAQ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-200 p-8 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#588000]">
                <ShieldCheck className="w-4 h-4" />
                <span>Believe in Quality</span>
              </div>
              <h2 className="text-2xl font-black text-[#1F2B16]">{page.whyChooseHeading}</h2>
              <ul className="space-y-3">
                {page.whyChoosePoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#588000] shrink-0 mt-1" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl border border-gray-200 p-8 space-y-5 shadow-xs">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                Technical FAQs
              </div>
              <h2 className="text-2xl font-black text-[#1F2B16]">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {page.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-gray-200 bg-[#F4F6F0] overflow-hidden"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-3 font-bold text-sm text-[#1F2B16]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#588000] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-200/80 pt-3 bg-white">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Internal Linking Strip across All Priority Product SEO Pages */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 space-y-4">
            <h2 className="text-lg font-black text-[#1F2B16]">
              Explore More Conveyor Component Solutions
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {productPages.map((item) => (
                <a
                  key={item.slug}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectSeoPage(item.slug);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    item.slug === page.slug
                      ? 'bg-[#588000] text-white border-[#588000]'
                      : 'bg-[#F4F6F0] text-[#1F2B16] border-gray-200 hover:border-[#588000] hover:text-[#588000]'
                  }`}
                >
                  {item.breadcrumbLabel}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Quotation CTA Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1F2B16] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
                  Direct Factory Quotation Desk · Sony Engineers
                </div>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                  {page.ctaHeading}
                </h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                  {page.ctaDescription}
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm font-semibold">
                  <a
                    href="tel:+919426406311"
                    className="flex items-center gap-2 text-white hover:text-[#A4D233] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#A4D233]" />
                    <span>+91 94264 06311</span>
                  </a>
                  <a
                    href="mailto:sonyengineers11@gmail.com"
                    className="flex items-center gap-2 text-white hover:text-[#A4D233] transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#A4D233]" />
                    <span>sonyengineers11@gmail.com</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  onClick={() => onOpenInquiry(page.inquirySubject)}
                  className="bg-[#588000] hover:bg-[#466600] text-white px-7 py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <span>{page.ctaButtonLabel}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href={`https://wa.me/919426406311?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366]/90 hover:bg-[#25D366] text-white px-5 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
