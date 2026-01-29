
import React from 'react';
import { MapPin, Phone, Mail, Clock, Send, ExternalLink } from 'lucide-react';
import { BUSINESS_DATA } from '../constants';

const ContactSection: React.FC = () => {
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_API_KEY&q=${encodeURIComponent(BUSINESS_DATA.location)}`;
  // Note: For a real application, a Google Maps API key would be required in the URL above.
  // For this demonstration, we use a standard search link iframe which is more robust for demo purposes without keys.
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS_DATA.location)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS_DATA.location)}`;

  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Abstract Decorations */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-900/20 skew-x-12 -mr-32"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-2">Get in Touch</h2>
            <h3 className="text-4xl font-extrabold mb-6">Let's Discuss Your Project</h3>
            <p className="text-slate-400 text-lg mb-12">
              Ready to upgrade your oil refinery or need premium industrial seeds? Our experts are here to provide tailored solutions for your business.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="bg-amber-600/20 p-3 rounded-lg text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Location</h4>
                  <p className="text-slate-400 max-w-xs">{BUSINESS_DATA.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-600/20 p-3 rounded-lg text-amber-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Contact Number</h4>
                  <p className="text-slate-400">+91 9449800767 <br/> +91 9449800765</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-amber-600/20 p-3 rounded-lg text-amber-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email Address</h4>
                  <p className="text-slate-400">ayadoni@gamil.com</p>
                </div>
              </div>
            </div>

            {/* Location Description & Interactive Map */}
            <div className="bg-slate-800/40 rounded-3xl p-1 border border-slate-700/50 overflow-hidden shadow-2xl">
              <div className="p-6">
                <h4 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <MapPin className="text-amber-500" size={20} />
                  Visit Our Facility
                </h4>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  Located in the industrial hub of Raichur on Manchalapur Road, our facility is easily accessible for heavy transport and client visits. We are situated at <strong>12-7-136/7</strong>, precisely positioned to serve both local and interstate trade routes.
                </p>
                <a 
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 text-sm font-bold transition-colors mb-4"
                >
                  Get Directions on Google Maps <ExternalLink size={14} />
                </a>
              </div>
              
              <div className="w-full h-80 rounded-b-2xl overflow-hidden grayscale-[0.2] hover:grayscale-0 transition-all duration-500">
                <iframe
                  title="Adoni Industries Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight={0}
                  marginWidth={0}
                  src={embedUrl}
                  style={{ border: 0 }}
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="bg-white rounded-3xl p-8 md:p-12 text-slate-900 shadow-2xl">
              <h4 className="text-2xl font-bold mb-8 text-blue-900 text-center">Inquiry Form</h4>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Company Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Acme Corp" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Select Interest</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none transition-all">
                    <option>Oil Mill Machinery</option>
                    <option>Refinery Equipment</option>
                    <option>Seeds Procurement</option>
                    <option>Import/Export Service</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Your Message</label>
                  <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none transition-all" placeholder="Tell us about your requirements..."></textarea>
                </div>
                <button className="w-full bg-blue-900 hover:bg-blue-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl active:scale-95">
                  Send Inquiry <Send size={18} />
                </button>
              </form>
            </div>

            <div className="p-8 bg-slate-800/50 rounded-3xl border border-slate-700">
              <div className="flex items-center gap-2 text-amber-500 mb-2">
                <Clock size={20} />
                <span className="font-bold text-lg">Business Hours</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div>
                  <p className="text-slate-300 font-semibold">Mon - Sat</p>
                  <p className="text-slate-500 text-sm">9:00 AM - 8:00 PM</p>
                </div>
                <div>
                  <p className="text-slate-300 font-semibold">Sunday</p>
                  <p className="text-slate-500 text-sm">Closed / Appointment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
