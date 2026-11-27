import React, { useState } from 'react';
import { KnowledgeArticle } from '../types';
import { KNOWLEDGE_ARTICLES } from '../data/knowledgeData';
import { BookOpen, Search, ArrowRight, CheckCircle2, X, FileText, Wrench, Layers, ShieldCheck } from 'lucide-react';

interface KnowledgeViewProps {
  onOpenInquiry: (topic?: string) => void;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({ onOpenInquiry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<KnowledgeArticle | null>(null);

  const categories = [
    { id: 'All', label: 'All Guides', icon: BookOpen },
    { id: 'Sizing & Charts', label: 'Sizing & Charts', icon: Layers },
    { id: 'Selection Guides', label: 'Selection Guides', icon: Wrench },
    { id: 'Manufacturing & QA', label: 'Manufacturing & QA', icon: ShieldCheck },
    { id: 'Maintenance & Industry', label: 'Maintenance & Industry', icon: FileText },
  ];

  const normalized = searchQuery.trim().toLowerCase();
  const filteredArticles = KNOWLEDGE_ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch =
      !normalized ||
      article.title.toLowerCase().includes(normalized) ||
      article.metaDescription.toLowerCase().includes(normalized);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-12 pb-20">
      {/* Header Banner */}
      <section className="bg-[#142B45] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#E56A27]">
            Engineering Resources · {KNOWLEDGE_ARTICLES.length} Technical Guides
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
            Technical Knowledge Centre
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Practical specification guides, size charts, bearing selection notes, and maintenance insights for industrial buyers, EPC contractors, and plant engineers.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-200 space-y-5">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#142B45] text-white shadow-md'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#E56A27]' : 'text-gray-500'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search size charts, load capacity, bearings, HDPE vs MS..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#142B45] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 space-y-4">
            <p className="text-gray-600 text-base">No technical guides match your search query.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="bg-[#142B45] text-white px-6 py-2.5 rounded-xl text-sm font-bold"
            >
              Show All {KNOWLEDGE_ARTICLES.length} Guides
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all p-6 flex flex-col justify-between space-y-5 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-500 font-semibold">
                    <span className="text-[#E56A27]">{article.category}</span>
                    <span className="tabular-nums">Guide {String(idx + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#142B45] group-hover:text-[#E56A27] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{article.metaDescription}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#142B45] group-hover:text-[#E56A27]">
                  <span>Read Technical Summary</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Bottom Engineering CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#142B45] text-white rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl font-black">
              Need Custom Conveyor Roller Drawings or Sizing Help?
            </h2>
            <p className="text-gray-300 text-sm sm:text-base max-w-2xl">
              Share your belt width, material density, roller diameter, or technical drawings. Our Anand, Gujarat engineering team will prepare a tailored quotation.
            </p>
          </div>
          <button
            onClick={() => onOpenInquiry('Technical Consultation & Quotation')}
            className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-7 py-3.5 rounded-xl font-bold text-sm shadow-lg whitespace-nowrap shrink-0 flex items-center gap-2"
          >
            <span>Request Engineering Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 max-h-[90vh] flex flex-col">
            <div className="bg-[#142B45] text-white p-6 flex justify-between items-start gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-[#E56A27]">
                  {activeArticle.category} · Sony Engineers Technical Guide
                </div>
                <h2 className="text-2xl font-black leading-snug">{activeArticle.title}</h2>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="text-gray-300 hover:text-white bg-white/10 p-2 rounded-full shrink-0"
                aria-label="Close guide"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Overview</h3>
                <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {activeArticle.summary}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">
                  Key Engineering Considerations
                </h3>
                <ul className="space-y-2.5">
                  {activeArticle.keyPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-[#F3F5F7] p-3.5 rounded-xl border border-gray-200 text-sm text-gray-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E56A27] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 bg-gray-50 border-t border-gray-200 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-100"
              >
                Close Guide
              </button>
              <button
                onClick={() => {
                  const topic = activeArticle.title;
                  setActiveArticle(null);
                  onOpenInquiry(`Enquiry: ${topic}`);
                }}
                className="bg-[#E56A27] hover:bg-[#d05d1f] text-white px-6 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all"
              >
                Request Quotation Based on This Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
