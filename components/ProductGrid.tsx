
import React from 'react';
import { PRODUCTS } from '../constants';

const ProductGrid: React.FC = () => {
  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-amber-600 font-bold uppercase tracking-widest text-sm mb-2">Our Catalog</h2>
            <h3 className="text-4xl font-extrabold text-slate-900">Industrial Solutions</h3>
            <p className="mt-4 text-lg text-slate-600">
              High-precision machinery and premium agricultural products tailored for bulk industrial requirements.
            </p>
          </div>
          <div className="flex gap-4">
            <span className="bg-white px-4 py-2 rounded-lg border text-sm font-semibold text-slate-600 shadow-sm">All Products</span>
            <span className="bg-slate-200 px-4 py-2 rounded-lg text-sm font-semibold text-slate-400 cursor-not-allowed">Export Quality</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100">
              <div className="h-64 overflow-hidden relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase shadow-lg">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h4>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {product.description}
                </p>
                <button className="mt-6 flex items-center gap-2 text-blue-900 font-bold text-sm hover:gap-3 transition-all">
                  View Technical Specs <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
