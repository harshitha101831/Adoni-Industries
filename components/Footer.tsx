
import React from 'react';
import { Factory, Linkedin, Facebook, Twitter, Instagram } from 'lucide-react';
import { BUSINESS_DATA } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-white mb-6">
              <Factory className="w-6 h-6 text-amber-500" />
              <span className="text-lg font-bold">ADONI INDUSTRIES</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Empowering the edible oil industry with high-quality machinery and refinery solutions since 2019. Leading manufacturer in Raichur, Karnataka.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Our Products</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Facility Tour</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Products</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Oil Mill Plants</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Refinery Units</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Palm Oil Fractionation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seed Processing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Crude Oil Trading</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Headquarters</h4>
            <p className="text-sm mb-4 leading-relaxed">
              {BUSINESS_DATA.location}
            </p>
            <div className="p-4 bg-slate-900 rounded-lg border border-slate-800">
               <span className="text-xs text-slate-500 uppercase block mb-1">GST Registration</span>
               <span className="text-white font-mono font-bold">{BUSINESS_DATA.gstNumber}</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2024 Adoni Industriees. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies Settings</a>
          </div>
          <p>Designed for Industrial Excellence</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
