import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/productsData';
import { Factory, Eye, X, ZoomIn } from 'lucide-react';

export const GalleryView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<{ title: string; image: string; desc: string } | null>(null);

  const categories = ['All', 'Manufacturing Facility', 'Conveyor Rollers', 'Conveyor Frames', 'Conveyor Pulleys', 'Industrial Applications', 'Team & Workplace'];

  const filteredGallery = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header */}
      <section className="bg-[#142B45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#E56A27]/20 text-[#E56A27] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Visual Showcase
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Our Manufacturing Gallery</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Explore our manufacturing facilities, precision production processes, and high-quality industrial components.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#142B45] text-white shadow-md'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 group cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="bg-white/95 text-[#142B45] p-3 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                    <ZoomIn className="w-6 h-6" />
                  </div>
                </div>
                <div className="absolute top-3 left-3 bg-[#142B45] text-white text-[11px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {item.category}
                </div>
              </div>

              <div className="p-6 space-y-2">
                <h3 className="text-xl font-bold text-[#142B45] group-hover:text-[#E56A27] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden border border-gray-100 relative">
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 z-10 text-white bg-black/60 hover:bg-black p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="h-80 sm:h-96 bg-black">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-6 space-y-2 bg-white">
              <h3 className="text-2xl font-bold text-[#142B45]">{lightboxImage.title}</h3>
              <p className="text-gray-600 text-sm">{lightboxImage.desc}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
