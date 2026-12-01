import React from 'react';
import { PageTab } from '../types';
import { Target, Compass, CheckCircle2, Users, Wrench } from 'lucide-react';

interface AboutViewProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenInquiry: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ setActiveTab, onOpenInquiry }) => {
  const expertiseItems = [
    'Fixed Carrying Idlers',
    'Fixed Return Idlers',
    'Impact Idlers',
    'Garland-Type Idlers',
    'Self-Aligning Carrying Idlers',
    'Self-Aligning Return Idlers',
    'Conveyor Drive Drums',
    'Head and Tail Pulleys',
  ];

  const objectives = [
    'Maintain consistent product quality and manufacturing standards.',
    'Improve production processes through technological advancement.',
    'Develop durable products for demanding industrial applications.',
    'Build long-term relationships with customers and business partners.',
    'Expand our domestic and international market presence.',
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Header Banner */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
            Established in 2000 · Believe in Quality
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
            About Sony Engineers – Industrial Conveyor Component Manufacturer
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-3xl mx-auto">
            Over two decades of experience manufacturing and supplying MS conveyor rollers, conveyor idlers, frames, pulleys, industrial gears and conveyor spare parts from Anand, Gujarat.
          </p>
        </div>
      </section>

      {/* Founder Portrait, Story & Particulars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 lg:p-14 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Proprietor Portrait */}
            <div className="lg:col-span-5">
              <div className="max-w-sm mx-auto lg:max-w-none bg-[#F4F6F0] rounded-2xl p-3 border border-gray-200 shadow-sm">
                <div className="aspect-[3/4] rounded-xl overflow-hidden bg-gray-100">
                  <img
                    src="/assets/aistudio/WhatsApp-Image-2024-10-30-at-13.18.14_22e91c37-768x1024_fc2a53db.jpg"
                    alt="Mr. Majidkhan Pathan – Proprietor & Founder of Sony Engineers"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="pt-4 pb-2 px-2 text-center space-y-1">
                  <h3 className="text-xl font-black text-[#1F2B16]">Mr. Majidkhan Pathan</h3>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#588000]">
                    Founder &amp; Proprietor · B.E. Mechanical
                  </p>
                  <p className="text-xs text-gray-600">
                    Leading Sony Engineers since 2000 · Anand, Gujarat
                  </p>
                </div>
              </div>
            </div>

            {/* Company Profile Story */}
            <div className="lg:col-span-7 space-y-5">
              <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
                Company Profile &amp; Leadership
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#1F2B16] leading-tight">
                Believe in Quality – Since 2000
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Sony Engineers was established in 2000 by <strong>Mr. Majidkhan Pathan</strong>, a Bachelor of Mechanical Engineering with extensive hands-on experience in industrial production and manufacturing operations.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                Based in GIDC, V.U. Nagar, Anand, Gujarat, Sony Engineers is engaged in manufacturing, supplying and trading industrial conveyor components and material handling equipment.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                We specialize in conveyor rollers, mild steel rollers, conveyor idlers, conveyor frames, industrial pulleys, gearboxes and conveyor accessories. With more than two decades of business experience, we understand the importance of product quality, engineering requirements, manufacturing consistency and customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Manufacturing Expertise (8 exact SEO items in 4x2 balanced grid) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-8 sm:p-12 space-y-8">
          <div className="max-w-3xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-widest text-[#588000]">
              Engineering Capabilities
            </div>
            <h2 className="text-3xl font-black text-[#1F2B16]">Our Manufacturing Expertise</h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Sony Engineers manufactures conveyor idlers in different configurations and troughing arrangements for various belt conveyor applications, with a focus on robust construction, smooth conveyor operation and dependable performance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {expertiseItems.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#F4F6F0] rounded-2xl p-5 border border-gray-200 flex items-center gap-3"
              >
                <div className="w-9 h-9 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4 text-[#A4D233]" />
                </div>
                <span className="text-sm font-bold text-[#1F2B16]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* One Source Complete Responsibility */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-xs font-bold uppercase tracking-widest text-[#A4D233]">
            Our Team &amp; Commitment
          </div>
          <h2 className="text-3xl sm:text-4xl font-black">One Source. Complete Responsibility.</h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            Our team consists of experienced professionals with more than 20 years of industry experience in conveyor manufacturing and material handling applications, combining technical knowledge with practical manufacturing expertise.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 max-w-4xl mx-auto">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="text-2xl font-black text-[#A4D233] mb-2 tabular-nums">01</div>
              <h3 className="font-bold text-lg mb-1">One Source for Products</h3>
              <p className="text-xs text-gray-300">Complete range of rollers, idlers, frames, pulleys, gears and spares.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="text-2xl font-black text-[#A4D233] mb-2 tabular-nums">02</div>
              <h3 className="font-bold text-lg mb-1">20+ Years Team Expertise</h3>
              <p className="text-xs text-gray-300">Experienced technical professionals supporting OEM and EPC requirements.</p>
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
              <div className="text-2xl font-black text-[#A4D233] mb-2 tabular-nums">03</div>
              <h3 className="font-bold text-lg mb-1">Complete Responsibility</h3>
              <p className="text-xs text-gray-300">Accountable manufacturing quality and long-term customer relationships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Objectives */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 space-y-4">
            <div className="w-12 h-12 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-[#A4D233]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1F2B16]">Our Mission</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To manufacture high-quality, durable and efficient mild steel conveyor rollers and industrial conveyor components that improve productivity, operational reliability and safety in material handling applications.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 space-y-4">
            <div className="w-12 h-12 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center">
              <Compass className="w-6 h-6 text-[#A4D233]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1F2B16]">Our Vision</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              To become a recognized provider of reliable and innovative conveyor solutions, known for manufacturing quality, engineering expertise and customer satisfaction.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 space-y-4">
            <div className="w-12 h-12 bg-[#1F2B16] text-white rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-[#A4D233]" />
            </div>
            <h3 className="text-2xl font-bold text-[#1F2B16]">Our Objectives</h3>
            <ul className="space-y-2 text-xs text-gray-600">
              {objectives.map((obj, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#588000] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#1F2B16] text-white p-12 rounded-3xl space-y-6 shadow-xl">
          <h2 className="text-3xl font-black">Partner with Sony Engineers Since 2000</h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm">
            Share your conveyor roller, idler, frame or pulley requirements with our Anand, Gujarat engineering team for a prompt quotation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenInquiry}
              className="bg-[#588000] hover:bg-[#466600] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all"
            >
              Request a Quote
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold text-sm transition-all"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
