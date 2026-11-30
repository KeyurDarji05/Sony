import React, { useState } from 'react';
import { PRODUCTS_DATA, PRODUCT_CATEGORIES } from '../data/productsData';
import { Send, CheckCircle2, Factory, ShieldCheck, Phone } from 'lucide-react';

export const InquiryView: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    mobile: '',
    productInterested: PRODUCTS_DATA[0].name,
    quantity: '25',
    specifications: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* Header */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#A4D233]/15 text-[#A4D233] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Request a Product Inquiry</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Let's discuss your conveyor requirements. Share your specifications for prompt quotation and technical consultation.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 sm:p-12">
          {submitted ? (
            <div className="text-center py-12 space-y-6">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h2 className="text-3xl font-black text-[#1F2B16]">Inquiry Submitted Successfully!</h2>
              <p className="text-gray-600 text-base max-w-lg mx-auto">
                Thank you, <strong className="text-[#1F2B16]">{formData.fullName}</strong>. Our engineering team has received your requirement for <strong className="text-[#588000]">{formData.productInterested}</strong> and will get back to you within 24 hours.
              </p>
              <div className="bg-gray-50 p-6 rounded-2xl text-left text-sm text-gray-700 space-y-2 border border-gray-200 max-w-md mx-auto">
                <div><strong>Company:</strong> {formData.companyName}</div>
                <div><strong>Mobile:</strong> {formData.mobile}</div>
                <div><strong>Email:</strong> {formData.email}</div>
                <div><strong>Quantity:</strong> {formData.quantity}</div>
                <div><strong>Specifications:</strong> {formData.specifications || 'Standard'}</div>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-[#1F2B16] hover:bg-[#2C3D20] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-b border-gray-200 pb-4 mb-6">
                <h3 className="text-xl font-bold text-[#1F2B16] flex items-center gap-2">
                  <Factory className="w-5 h-5 text-[#588000]" /> Conveyor Inquiry Form
                </h3>
                <p className="text-xs text-gray-500 mt-1">Please provide your precise requirements for accurate quotation and engineering details.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Company Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Your company name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="+91 94264 06311"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Product Interested In *</label>
                  <select
                    value={formData.productInterested}
                    onChange={(e) => setFormData({ ...formData, productInterested: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <optgroup key={cat.id} label={cat.name}>
                        {PRODUCTS_DATA.filter((p) => p.category === cat.id).map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Custom Conveyor System">Custom Conveyor System</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Required Quantity *</label>
                  <input
                    type="text"
                    required
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="e.g. 50 units"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Product Specifications / Dimensions</label>
                <input
                  type="text"
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  placeholder="e.g. Roller Diameter 159mm, Length 1400mm, Bearing 6204"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Message / Application Details</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details regarding your conveyor application, delivery timeframe or special requirements..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50 resize-none"
                ></textarea>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#588000] hover:bg-[#466600] text-white py-4 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Submitting Inquiry...
                    </span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Submit Inquiry to Sony Engineers</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-6 text-xs text-gray-500 pt-2">
                <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-[#588000]" /> Secure & Confidential</span>
                <span className="flex items-center gap-1"><Phone className="w-4 h-4 text-[#588000]" /> Direct Call: +91 94264 06311</span>
              </div>
            </form>
          )}
        </div>
      </section>

    </div>
  );
};
