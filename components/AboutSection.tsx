
import React from 'react';
import { Briefcase, Gavel, TrendingUp, Calendar, FileText } from 'lucide-react';
import { BUSINESS_DATA } from '../constants';

const AboutSection: React.FC = () => {
  const stats = [
    { label: 'Nature of Business', value: BUSINESS_DATA.natureOfBusiness, icon: <Briefcase className="w-6 h-6" /> },
    { label: 'Legal Status', value: 'Proprietorship', icon: <Gavel className="w-6 h-6" /> },
    { label: 'Annual Turnover', value: BUSINESS_DATA.turnover, icon: <TrendingUp className="w-6 h-6" /> },
    { label: 'Registration Date', value: '01-07-2017', icon: <Calendar className="w-6 h-6" /> },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Corporate Profile</h2>
          <h3 className="text-4xl font-extrabold text-slate-900 sm:text-5xl">About Adoni Industriees</h3>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500">
            A leader in industrial oil processing solutions, located in the heart of Raichur's industrial hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="bg-amber-100 absolute -top-4 -left-4 w-24 h-24 rounded-full z-0 opacity-50"></div>
            <p className="text-lg text-slate-700 leading-relaxed relative z-10 mb-6">
              Established in 2019, <strong>Adoni Industries</strong> has gained immense expertise in supplying and trading high-end refinery equipment. We specialize in Edible Oil refineries, Palm Oil refineries, and Crude Oil systems.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Our proprietorship, led by <strong>{BUSINESS_DATA.proprietor}</strong>, focuses on delivering best-in-class industrial machinery that meets the rigorous demands of the modern oil processing industry. We are one of Raichur's leading sellers of listed industrial products.
            </p>
            <div className="flex items-center gap-4 bg-slate-50 p-6 rounded-xl border-l-4 border-blue-900">
               <FileText className="text-blue-900 w-8 h-8 flex-shrink-0" />
               <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">GST Number</div>
                  <div className="text-lg font-mono font-bold text-slate-800">{BUSINESS_DATA.gstNumber}</div>
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-all border border-slate-100 group">
                <div className="text-amber-500 mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <div className="text-sm font-semibold text-slate-400 uppercase mb-1">{stat.label}</div>
                <div className="text-lg font-bold text-slate-800">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
