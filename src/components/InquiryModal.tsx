import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Send } from 'lucide-react';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProduct?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ isOpen, onClose, preselectedProduct = '' }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    mobile: '',
    productInterested: preselectedProduct || PRODUCTS_DATA[0].name,
    quantity: '10',
    specifications: '',
    message: ''
  });

  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        productInterested: preselectedProduct || PRODUCTS_DATA[0].name,
      }));
    }
  }, [isOpen, preselectedProduct]);

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-gray-100">
        
        {/* Header */}
        <div className="bg-[#1F2B16] text-white p-6 relative">
          <div className="space-y-2.5 pr-10">
            <div className="inline-flex items-center bg-white rounded-lg px-3 py-1.5 shadow-sm">
              <img
                src="/assets/aistudio/Logo-2-e1729329160559-2048x470_9e569147.png"
                alt="Sony Engineers Logo"
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl font-black">Request a Product Inquiry</h2>
              <p className="text-xs text-gray-300">Sony Engineers – Believe in Quality Since 2000</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-gray-300 hover:text-white bg-white/10 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-[#1F2B16]">Inquiry Submitted Successfully!</h3>
              <p className="text-gray-600 text-sm max-w-md mx-auto">
                Thank you, <strong className="text-[#1F2B16]">{formData.fullName}</strong>. Our engineering team at Sony Engineers has received your requirement for <strong className="text-[#588000]">{formData.productInterested}</strong> and will contact you within 24 hours.
              </p>
              <div className="bg-gray-50 p-4 rounded-xl text-left text-xs text-gray-700 space-y-1 border border-gray-200">
                <div><strong>Company:</strong> {formData.companyName || 'N/A'}</div>
                <div><strong>Mobile:</strong> {formData.mobile}</div>
                <div><strong>Email:</strong> {formData.email}</div>
                <div><strong>Quantity:</strong> {formData.quantity}</div>
              </div>
              <button
                onClick={handleReset}
                className="bg-[#1F2B16] hover:bg-[#2C3D20] text-white px-8 py-3 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                Close & Return
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Your company name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Mobile / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="+968 / +91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Product Interested In *</label>
                  <select
                    value={formData.productInterested}
                    onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  >
                    {preselectedProduct &&
                      preselectedProduct !== 'Custom Conveyor System' &&
                      !PRODUCT_CATEGORIES.some((cat) => cat.name === preselectedProduct) &&
                      !PRODUCTS_DATA.some((p) => p.name === preselectedProduct) && (
                        <option value={preselectedProduct}>{preselectedProduct}</option>
                      )}
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <optgroup key={cat.id} label={cat.name}>
                        <option value={cat.name}>All {cat.name} Products</option>
                        {PRODUCTS_DATA.filter((p) => p.category === cat.id).map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Custom Conveyor System">Custom Conveyor System</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Required Quantity *</label>
                  <input
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g. 50 pieces / units"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Product Specifications / Dimensions</label>
                <input
                  type="text"
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  placeholder="e.g. Dia 159mm, Length 1400mm, MS Shell"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1">Additional Message / Requirements</label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details regarding application, delivery timeline or custom drawing requirements..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50 resize-none"
                ></textarea>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#588000] hover:bg-[#466600] text-white py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing Inquiry...
                    </span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Product Inquiry</span>
                    </>
                  )}
                </button>
              </div>

              <p className="text-center text-[11px] text-gray-500 pt-1">
                🔒 Your information is secure. We respond to all RFQs within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
