
import React from 'react';

const Gallery: React.FC = () => {
  // Updated with descriptions matching the user's provided facility images
  const images = [
    { 
      url: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1200', 
      title: 'Groundnut Seed Processing & Packaging' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=1200', 
      title: 'Integrated Oil Extraction Unit' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1590633717141-860f777e923e?auto=format&fit=crop&q=80&w=800', 
      title: 'Bulk Storage Facility' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800', 
      title: 'Refining Process Line' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?auto=format&fit=crop&q=80&w=800', 
      title: 'Heavy Duty Machinery' 
    },
    { 
      url: 'https://images.unsplash.com/photo-1495576775051-8af0ef1441cc?auto=format&fit=crop&q=80&w=800', 
      title: 'Finished Product Area' 
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Our Infrastructure</h2>
          <h3 className="text-4xl font-extrabold text-slate-900">Manufacturing Facility</h3>
          <p className="mt-4 max-w-2xl mx-auto text-slate-600 text-lg">
            Inside Adoni Industries: Our Raichur facility features specialized units for groundnut processing and advanced oil refinery equipment.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          {images.map((img, idx) => (
            <div 
              key={idx} 
              className={`relative group overflow-hidden rounded-2xl shadow-md ${
                idx === 0 ? 'md:col-span-2 md:row-span-2' : 
                idx === 1 ? 'md:col-span-2' : ''
              }`}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-bold text-xl mb-1">{img.title}</p>
                  <p className="text-amber-400 text-xs font-semibold uppercase tracking-widest">Adoni Industries Facility</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
