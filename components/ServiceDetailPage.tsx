
import React, { useEffect } from 'react';
import { Service } from '../types';

interface Props {
  service: Service;
  onBack: () => void;
  onAddToCart: (s: Service) => void;
}

const ServiceDetailPage: React.FC<Props> = ({ service, onBack, onAddToCart }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-black animate-fade-in pb-32">
      {/* Navigation */}
      <div className="fixed top-8 left-8 z-[160]">
        <button 
          onClick={onBack}
          className="flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-zinc-400 hover:text-white hover:border-white transition-all group"
        >
          <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-[10px] uppercase tracking-widest font-black">Back to Studio</span>
        </button>
      </div>

      {/* Hero */}
      <section className="relative h-[80vh] overflow-hidden">
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        <div className="absolute bottom-20 left-10 md:left-20 max-w-4xl">
          <span className="text-indigo-400 uppercase tracking-[0.5em] text-xs font-black mb-6 block bg-indigo-500/10 w-fit px-4 py-1 rounded-full border border-indigo-500/20">Premium Curation</span>
          <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-none mb-10 uppercase italic">
            {service.title.split(' ')[0]} <br />
            <span className="text-gradient">{service.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-zinc-300 text-xl md:text-2xl font-light leading-relaxed max-w-2xl italic">
            "{service.description}"
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-32 px-10 md:px-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-10">
          <h2 className="text-indigo-500 uppercase tracking-[0.4em] text-xs font-black">The Artisan Craft</h2>
          <p className="text-zinc-200 text-2xl font-light leading-relaxed border-l-2 border-indigo-500 pl-10 italic">
            {service.detailDescription || "At SNAP LUX, we don't just print; we immortalize. Every project is handled with a master's touch, ensuring the soul of your vision is captured in every thread and pixel."}
          </p>
          <button 
            onClick={() => onAddToCart(service)}
            className="px-12 py-6 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-black uppercase tracking-[0.3em] text-xs rounded-full hover:scale-105 transition-transform shadow-2xl shadow-indigo-600/20"
          >
            Start Project with {service.title}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {service.exampleImages?.map((img, idx) => (
            <div key={idx} className={`rounded-3xl overflow-hidden border border-zinc-900 ${idx % 3 === 0 ? 'col-span-2 h-80' : 'h-60'}`}>
              <img src={img} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" alt="Work Example" />
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      {service.packages && (
        <section className="py-32 bg-zinc-950/50 px-10 md:px-20">
          <div className="text-center mb-20">
            <span className="text-zinc-700 uppercase tracking-[0.6em] text-[10px] font-black mb-4 block">Curation Tiers</span>
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter uppercase italic">Select Your Package</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {service.packages.map((pkg, idx) => (
              <div key={idx} className="bg-zinc-900/40 border border-zinc-800 p-10 rounded-[3rem] hover:border-zinc-500 transition-all group">
                <h3 className="text-zinc-500 uppercase tracking-widest text-xs font-black mb-4">{pkg.name}</h3>
                <div className="text-4xl font-black text-white mb-10">฿{pkg.price.toLocaleString()}</div>
                <ul className="space-y-4 mb-10">
                  {pkg.features.map((feat, fidx) => (
                    <li key={fidx} className="text-zinc-400 text-sm flex items-center gap-3">
                      <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => onAddToCart({ ...service, title: `${service.title} (${pkg.name})`, price: pkg.price })}
                  className="w-full py-4 bg-zinc-800 border border-zinc-700 rounded-2xl text-[10px] uppercase tracking-widest font-black text-zinc-400 group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-pink-600 group-hover:text-white group-hover:border-transparent transition-all"
                >
                  Book {pkg.name}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials */}
      {service.testimonials && (
        <section className="py-32 px-10 md:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {service.testimonials.map((t, idx) => (
              <div key={idx} className="bg-zinc-950 p-12 rounded-[3rem] border border-zinc-900 italic">
                <p className="text-zinc-300 text-xl font-light leading-relaxed mb-10">"{t.comment}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-zinc-800"></div>
                  <div>
                    <span className="block text-white font-bold text-sm tracking-wide">{t.author}</span>
                    <span className="text-zinc-600 text-[10px] uppercase tracking-widest">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ServiceDetailPage;
