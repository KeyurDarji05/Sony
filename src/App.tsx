import React, { useState, useEffect } from 'react';
import { PageTab, ProductCategory, SelectedExportTarget, SelectedLocation } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { OmanHomeView } from './components/OmanHomeView';
import { LocationHomeView } from './components/LocationHomeView';
import { InternationalExportView } from './components/InternationalExportView';
import { SeoLandingView } from './components/SeoLandingView';
import { AboutView } from './components/AboutView';
import { ProductsView } from './components/ProductsView';
import { WhyChooseUsView } from './components/WhyChooseUsView';
import { KnowledgeView } from './components/KnowledgeView';
import { GalleryView } from './components/GalleryView';
import { InquiryView } from './components/InquiryView';
import { ContactView } from './components/ContactView';
import { InquiryModal } from './components/InquiryModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { getSeoLandingPageBySlug } from './data/seoPagesData';
import {
  applyPageSEO,
  getExportPath,
  getLocationPath,
  getTabFromPath,
  PAGE_SEO_MAP,
} from './utils/seo';

export default function App() {
  const initialRoute = getTabFromPath(window.location.pathname);
  const [activeTab, setActiveTabState] = useState<PageTab>(initialRoute.tab);
  const [selectedProductCategory, setSelectedProductCategory] = useState<'all' | ProductCategory>(
    initialRoute.category
  );
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(
    initialRoute.location
  );
  const [selectedExport, setSelectedExport] = useState<SelectedExportTarget | null>(
    initialRoute.exportTarget
  );
  const [selectedSeoPageSlug, setSelectedSeoPageSlug] = useState<string | null>(
    initialRoute.seoPageSlug
  );
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [preselectedProduct, setPreselectedProduct] = useState('');

  const syncUrl = (
    tab: PageTab,
    category: 'all' | ProductCategory = 'all',
    location: SelectedLocation | null = null,
    exportTarget: SelectedExportTarget | null = null,
    seoPageSlug: string | null = null
  ) => {
    let targetPath = '/';
    if (tab === 'seo-page' && seoPageSlug) {
      const seoPage = getSeoLandingPageBySlug(seoPageSlug);
      targetPath = seoPage ? seoPage.path : '/';
    } else if (tab === 'location' && location) {
      targetPath = getLocationPath(location);
    } else if (tab === 'export' && exportTarget) {
      targetPath = getExportPath(exportTarget);
    } else if (tab === 'products' && category !== 'all') {
      targetPath = `/products/${category}`;
    } else if (tab !== 'location' && tab !== 'export' && tab !== 'seo-page') {
      targetPath = PAGE_SEO_MAP[tab].path;
    }

    if (window.location.pathname !== targetPath) {
      try {
        window.history.pushState({ tab, category, location, exportTarget, seoPageSlug }, '', targetPath);
      } catch {
        // Ignore history errors in restricted preview frames
      }
    }
  };

  const setActiveTab = (tab: PageTab) => {
    const nextCat = tab === 'products' ? selectedProductCategory : 'all';
    const nextLoc = tab === 'location' ? selectedLocation : null;
    const nextExp = tab === 'export' ? selectedExport || {} : null;
    const nextSeo = tab === 'seo-page' ? selectedSeoPageSlug : null;
    setActiveTabState(tab);
    if (tab !== 'location') setSelectedLocation(null);
    if (tab !== 'export') setSelectedExport(null);
    if (tab !== 'seo-page') setSelectedSeoPageSlug(null);
    syncUrl(tab, nextCat, nextLoc, nextExp, nextSeo);
  };

  const handleSelectSeoPage = (slug: string) => {
    setSelectedSeoPageSlug(slug);
    setSelectedLocation(null);
    setSelectedExport(null);
    setActiveTabState('seo-page');
    syncUrl('seo-page', 'all', null, null, slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectLocation = (location: SelectedLocation) => {
    setSelectedLocation(location);
    setSelectedExport(null);
    setSelectedSeoPageSlug(null);
    setActiveTabState('location');
    syncUrl('location', 'all', location, null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectExport = (target: SelectedExportTarget) => {
    setSelectedSeoPageSlug(null);
    if (target.regionSlug === 'middle-east' && target.countrySlug === 'oman') {
      setSelectedLocation(null);
      setSelectedExport(null);
      setActiveTabState('oman');
      syncUrl('oman', 'all', null, null, null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setSelectedExport(target);
    setSelectedLocation(null);
    setActiveTabState('export');
    syncUrl('export', 'all', null, target, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onPopState = () => {
      const route = getTabFromPath(window.location.pathname);
      setActiveTabState(route.tab);
      setSelectedProductCategory(route.category);
      setSelectedLocation(route.location);
      setSelectedExport(route.exportTarget);
      setSelectedSeoPageSlug(route.seoPageSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyPageSEO(
      activeTab,
      selectedProductCategory,
      selectedLocation,
      selectedExport,
      selectedSeoPageSlug
    );
  }, [activeTab, selectedProductCategory, selectedLocation, selectedExport, selectedSeoPageSlug]);

  const handleOpenInquiry = (productName?: string) => {
    if (productName) {
      setPreselectedProduct(productName);
    } else {
      setPreselectedProduct('');
    }
    setInquiryModalOpen(true);
  };

  const handleSelectProductCategory = (category: 'all' | ProductCategory) => {
    setSelectedProductCategory(category);
    setSelectedLocation(null);
    setSelectedExport(null);
    setSelectedSeoPageSlug(null);
    setActiveTabState('products');
    syncUrl('products', category, null, null, null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSeoPage = selectedSeoPageSlug ? getSeoLandingPageBySlug(selectedSeoPageSlug) : undefined;

  return (
    <div className="min-h-screen bg-[#F4F6F0] text-gray-900 flex flex-col font-sans selection:bg-[#588000] selection:text-white">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onSelectProductCategory={handleSelectProductCategory}
        onRequestQuote={() => handleOpenInquiry()}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            onSelectLocation={handleSelectLocation}
            onOpenInquiry={handleOpenInquiry}
            onSelectProductCategory={handleSelectProductCategory}
          />
        )}
        {activeTab === 'oman' && (
          <OmanHomeView
            setActiveTab={setActiveTab}
            onOpenInquiry={handleOpenInquiry}
            onSelectProductCategory={handleSelectProductCategory}
          />
        )}
        {activeTab === 'location' && selectedLocation && (
          <LocationHomeView
            location={selectedLocation}
            setActiveTab={setActiveTab}
            onSelectLocation={handleSelectLocation}
            onOpenInquiry={handleOpenInquiry}
            onSelectProductCategory={handleSelectProductCategory}
          />
        )}
        {activeTab === 'export' && (
          <InternationalExportView
            target={selectedExport || {}}
            setActiveTab={setActiveTab}
            onSelectExport={handleSelectExport}
            onOpenInquiry={handleOpenInquiry}
            onSelectProductCategory={handleSelectProductCategory}
          />
        )}
        {activeTab === 'seo-page' && activeSeoPage && (
          <SeoLandingView
            page={activeSeoPage}
            setActiveTab={setActiveTab}
            onSelectSeoPage={handleSelectSeoPage}
            onSelectProductCategory={handleSelectProductCategory}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {activeTab === 'about' && (
          <AboutView
            setActiveTab={setActiveTab}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {activeTab === 'products' && (
          <ProductsView
            onOpenInquiry={handleOpenInquiry}
            initialCategory={selectedProductCategory}
            onCategoryChange={(cat) => {
              setSelectedProductCategory(cat);
              syncUrl('products', cat, null, null, null);
            }}
          />
        )}
        {activeTab === 'why-us' && (
          <WhyChooseUsView
            setActiveTab={setActiveTab}
            onOpenInquiry={() => handleOpenInquiry()}
          />
        )}
        {activeTab === 'knowledge' && <KnowledgeView onOpenInquiry={handleOpenInquiry} />}
        {activeTab === 'gallery' && <GalleryView />}
        {activeTab === 'inquiry' && <InquiryView />}
        {activeTab === 'contact' && <ContactView />}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onSelectLocation={handleSelectLocation}
        onSelectExport={handleSelectExport}
        onSelectProductCategory={handleSelectProductCategory}
        onSelectSeoPage={handleSelectSeoPage}
      />

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        preselectedProduct={preselectedProduct}
      />

      {/* Floating WhatsApp Button */}
      <WhatsAppFloat />
    </div>
  );
}
