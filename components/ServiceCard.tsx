
import React from 'react';
import { Service } from '../types';

interface Props {
  service: Service;
  onAddToCart: (e: React.MouseEvent) => void;
}

const ServiceCard: React.FC<Props> = ({ service, onAddToCart }) => {
  return (
    <div className="group relative bg-zinc-900/20 border border-zinc-800/50 rounded-[2.5rem] overflow-hidden hover:border-indigo-500/50 transition-all duration-700 backdrop-blur-md shadow-2xl">
      <div className="h-80 overflow-hidden relative">
        <img 
          src={service.imageUrl} 
          alt={service.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/10 group-hover:bg-indigo-600 group-hover:border-indigo-500 transition-all duration-700">
              <span className="inline-block transform group-hover:scale-110 group-hover:rotate-[12deg] transition-all duration-700 ease-in-out origin-center text-white">
                {service.icon}
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-indigo-400 font-black">Premium Service</span>
          </div>
          <h3 className="text-3xl font-black text-white leading-tight tracking-tighter uppercase italic">{service.title}</h3>
        </div>
      </div>
      <div className="p-10">
        <p className="text-zinc-400 text-sm leading-relaxed mb-8 group-hover:text-zinc-300 transition-colors line-clamp-2 font-light">
          {service.description}
        </p>
        <div className="flex justify-between items-center border-t border-zinc-800/50 pt-8">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-500 font-black mb-1">Investment</span>
            <span className="text-2xl font-black text-white tracking-tighter">฿{service.price.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={onAddToCart}
              className="h-14 px-8 rounded-2xl bg-white text-black text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-all duration-500 shadow-xl shadow-white/5"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
