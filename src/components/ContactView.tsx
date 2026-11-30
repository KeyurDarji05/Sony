import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Factory, Send, CheckCircle2 } from 'lucide-react';
import { GUJARAT_LOCATIONS, INDIA_STATES_SERVED } from '../data/knowledgeData';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#A4D233]/15 text-[#A4D233] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Connect With Us
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Contact Sony Engineers</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Get in touch with our team for inquiries, custom conveyor solutions, and technical support.
          </p>
        </div>
      </section>

      {/* Info & Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center">
                  <Factory className="w-6 h-6 text-[#A4D233]" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#1F2B16]">Sony Engineers</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Believe in Quality – Since 2000</p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-gray-100 text-sm">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F6E6] text-[#588000] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1F2B16]">Office & Works Address</h4>
                    <p className="text-gray-600 text-xs mt-1 leading-relaxed">
                      Plot No. 131/C, Near Krimy Biscuit, Opp. Uma Marbles, GIDC, V.U. Nagar, Anand – 388121, Gujarat, India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F6E6] text-[#588000] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1F2B16]">Phone Number</h4>
                    <a href="tel:+919426406311" className="text-gray-600 text-xs mt-1 hover:text-[#588000] font-semibold block">
                      +91 94264 06311
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F6E6] text-[#588000] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1F2B16]">Email Address</h4>
                    <a href="mailto:sonyengineers11@gmail.com" className="text-gray-600 text-xs mt-1 hover:text-[#588000] block">
                      sonyengineers11@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#F1F6E6] text-[#588000] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1F2B16]">Business Hours</h4>
                    <p className="text-gray-600 text-xs mt-1">
                      Monday – Saturday: 9:00 AM – 6:30 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-8 sm:p-12">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1F2B16]">Message Sent Successfully!</h3>
                  <p className="text-gray-600 text-sm max-w-md mx-auto">
                    Thank you for contacting Sony Engineers. We will review your message and get back to you promptly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-[#1F2B16] text-white px-6 py-2.5 rounded-xl text-sm font-bold shadow-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-black text-[#1F2B16]">Send Us a Message</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                      />
                    </div>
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 94264 06311"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Subject *</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Inquiry about rollers / pulleys"
                        className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1F2B16] uppercase mb-1.5">Your Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#1F2B16] focus:outline-none text-sm text-gray-900 bg-gray-50/50 resize-none"
                    ></textarea>
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="w-full bg-[#588000] hover:bg-[#466600] text-white py-3.5 rounded-xl font-bold text-base shadow-lg transition-all flex items-center justify-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* Gujarat & Anand Regional SEO Coverage */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
              Anand &amp; Gujarat Industrial Hub
            </div>
            <h2 className="text-2xl font-black text-[#1F2B16]">
              Industrial Conveyor Roller Manufacturer in Anand, Gujarat
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Based in GIDC, V.U. Nagar, Anand, Sony Engineers manufactures and supplies MS conveyor rollers, carrying idlers, impact idlers, return idlers, conveyor frames and industrial pulleys across Anand and Gujarat’s industrial centers.
            </p>
            <p className="text-xs font-semibold text-[#1F2B16] pt-1">
              Gujarat Coverage: {GUJARAT_LOCATIONS.join(' · ')}
            </p>
          </div>
          <div className="space-y-3 lg:border-l lg:border-gray-200 lg:pl-8">
            <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
              Nationwide Supply
            </div>
            <h2 className="text-2xl font-black text-[#1F2B16]">
              Serving Industrial Procurement Across India
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              We welcome enquiries from cement manufacturers, mining companies, stone crusher operators, engineering contractors, OEMs and industrial procurement teams across India.
            </p>
            <p className="text-xs font-semibold text-[#1F2B16] pt-1">
              Key States Served: {INDIA_STATES_SERVED.join(' · ')} &amp; Pan-India
            </p>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden p-4">
          <div className="bg-[#1F2B16] text-white p-4 rounded-2xl mb-4 flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#A4D233]" />
              <span className="font-bold text-sm sm:text-base">GIDC, Vallabh Vidyanagar, Anand – 388121, Gujarat, India</span>
            </div>
            <a
              href="https://maps.google.com/?q=GIDC+Vallabh+Vidyanagar+Anand+Gujarat"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#588000] hover:bg-[#466600] text-white px-4 py-2 rounded-xl text-xs font-bold shadow transition-all"
            >
              Open in Google Maps
            </a>
          </div>
          <div className="h-96 w-full rounded-2xl overflow-hidden bg-gray-200 relative border border-gray-200">
            <iframe
              title="Sony Engineers Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.123456789!2d72.92!3d22.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMzJzAwLjAiTiA3MsKwNTUnMTIuMCJF!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

    </div>
  );
};
