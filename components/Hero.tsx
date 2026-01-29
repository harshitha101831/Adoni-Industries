
import React from 'react';
import { ArrowRight, Settings, Droplet } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=2000"
          className="w-full h-full object-cover"
          alt="Industrial Machinery"
        />
        <div className="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="lg:w-2/3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-500 mb-6">
            <Settings size={16} className="animate-spin-slow" />
            <span className="text-xs font-bold tracking-widest uppercase">Since 2019 • Raichur, KA</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Pioneering <span className="text-amber-500">Oil Processing</span> Technology
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Adoni Industries provides world-class oil mill machinery and refinery solutions. From Groundnut seeds to complete Palm Oil refinery units, we empower the edible oil industry.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#products"
              className="flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105"
            >
              Explore Machinery <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/30 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              Contact Specialist
            </a>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="border-l-2 border-amber-500 pl-4">
              <div className="text-white text-3xl font-bold">5+</div>
              <div className="text-slate-400 text-sm">Years Excellence</div>
            </div>
            <div className="border-l-2 border-amber-500 pl-4">
              <div className="text-white text-3xl font-bold">50+</div>
              <div className="text-slate-400 text-sm">Machines Installed</div>
            </div>
            <div className="border-l-2 border-amber-500 pl-4">
              <div className="text-white text-3xl font-bold">100%</div>
              <div className="text-slate-400 text-sm">Quality Assurance</div>
            </div>
            <div className="border-l-2 border-amber-500 pl-4">
              <div className="text-white text-3xl font-bold">24/7</div>
              <div className="text-slate-400 text-sm">Support Service</div>
            </div>
          </div>
        </div>
      </div>

      {/* Industrial Accent Decoration */}
      <div className="absolute right-0 bottom-0 opacity-10 hidden lg:block">
        <Droplet className="w-96 h-96 text-white" />
      </div>
    </section>
  );
};

export default Hero;
