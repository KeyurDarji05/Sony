import React from 'react';
import { PageTab } from '../types';
import { ShieldCheck, Award, Users, Wrench, Package, CheckCircle2, Factory, ArrowRight } from 'lucide-react';

interface WhyChooseUsViewProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenInquiry: () => void;
}

export const WhyChooseUsView: React.FC<WhyChooseUsViewProps> = ({ setActiveTab, onOpenInquiry }) => {
  const pillars = [
    {
      icon: ShieldCheck,
      title: '25+ Years of Industry Experience',
      desc: 'Established in 2000, Sony Engineers brings extensive engineering knowledge and proven operational expertise in industrial conveyor manufacturing.'
    },
    {
      icon: Award,
      title: 'Quality-Focused Manufacturing',
      desc: 'We emphasize premium raw materials, robust structural fabrication, and stringent dimensional checks to ensure maximum durability.'
    },
    {
      icon: Wrench,
      title: 'Customized Product Solutions',
      desc: 'We understand that every industrial plant has unique specifications. Our components can be custom-engineered to match exact client requirements.'
    },
    {
      icon: Users,
      title: 'Experienced Technical Workforce',
      desc: 'Led by Mr. Majidkhan Pathan with over 25 years of experience, our skilled team brings practical proficiency to every manufacturing project.'
    },
    {
      icon: Factory,
      title: 'Reliable Product Performance',
      desc: 'Our rollers, idlers, frames and pulleys are engineered for smooth operation, reduced frictional loss, and extended service intervals.'
    },
    {
      icon: Package,
      title: 'Customer Satisfaction & Support',
      desc: 'We believe in building long-term business relationships through transparent communication, prompt delivery, and dependable service.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      
      {/* Header */}
      <section className="bg-[#1F2B16] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-[#A4D233]/15 text-[#A4D233] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Why Sony Engineers
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight">Quality Is Our Commitment. Reliability Is Our Promise.</h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl mx-auto">
            Discover why leading industrial plants and material handling contractors trust Sony Engineers for their conveyor components.
          </p>
        </div>
      </section>

      {/* Grid of Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 space-y-4 group"
              >
                <div className="w-14 h-14 bg-[#1F2B16] group-hover:bg-[#588000] text-white rounded-2xl flex items-center justify-center transition-colors shadow-md">
                  <Icon className="w-7 h-7" />
                </div>
                <div className="text-xs font-bold text-[#588000]">0{idx + 1} / STRENGTH</div>
                <h3 className="text-xl font-bold text-[#1F2B16]">{pillar.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Manufacturing Capacities Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
            <h2 className="text-3xl font-black text-[#1F2B16]">Our Manufacturing Capacities</h2>
            <p className="text-gray-600 text-sm">Robust production output based on established facility benchmarks.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#1F2B16] text-white text-sm">
                  <th className="p-4 rounded-l-xl">Product Category</th>
                  <th className="p-4">Annual Production Capacity</th>
                  <th className="p-4 rounded-r-xl">Quality Standards</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 text-sm">
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-bold text-[#1F2B16]">Conveyor Rollers (Carrying, Impact, Return)</td>
                  <td className="p-4 text-gray-700">300+ Units</td>
                  <td className="p-4 text-gray-600">Precision balanced & sealed bearings</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-bold text-[#1F2B16]">Conveyor Frames (Carrying & Impact Idler Sets)</td>
                  <td className="p-4 text-gray-700">150+ Units</td>
                  <td className="p-4 text-gray-600">Rigid MS structural steel fabrication</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-bold text-[#1F2B16]">Conveyor Pulleys (Head, Tail & Snub)</td>
                  <td className="p-4 text-gray-700">3+ Units</td>
                  <td className="p-4 text-gray-600">Dynamic balancing & rubber lagging</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4 text-center">
            *Production figures reflect core manufacturing capacity. Custom batch production available upon request.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#1F2B16] text-white p-12 rounded-3xl space-y-6 shadow-xl">
          <h2 className="text-3xl font-black">Experience the Sony Engineers Difference</h2>
          <p className="text-gray-300 max-w-xl mx-auto text-sm">
            Contact us today to discuss your industrial conveyor component requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenInquiry}
              className="bg-[#588000] hover:bg-[#466600] text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-lg transition-all"
            >
              Send an Inquiry
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-3.5 rounded-xl font-bold text-sm transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
