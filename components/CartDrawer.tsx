
import React from 'react';
import { CartItem } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, q: number) => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<Props> = ({ isOpen, onClose, items, onRemove, onUpdateQuantity, onCheckout }) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800 shadow-2xl transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-8 border-b border-zinc-900 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white tracking-tighter uppercase italic">
              My <span className="text-indigo-500">Collection</span>
            </h2>
            <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                  <span className="text-4xl grayscale opacity-20">🛒</span>
                </div>
                <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold">Your cart is currently empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex gap-6 group">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border border-zinc-800 shrink-0 shadow-lg">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-bold truncate text-lg mb-1 group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                    <p className="text-indigo-500 text-xs uppercase tracking-widest mb-4 font-black">฿{item.price.toLocaleString()}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/50">
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="px-4 py-2 text-zinc-400 hover:bg-zinc-800 transition-colors">-</button>
                        <span className="px-4 py-2 text-white text-xs border-x border-zinc-800 font-bold">{item.quantity}</span>
                        <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="px-4 py-2 text-zinc-400 hover:bg-zinc-800 transition-colors">+</button>
                      </div>
                      <button onClick={() => onRemove(item.id)} className="text-zinc-600 hover:text-pink-500 transition-colors p-2 hover:bg-pink-500/5 rounded-lg">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-8 border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-xl space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-zinc-500 uppercase tracking-[0.3em] text-[10px] font-black">Total Investment</span>
                <span className="text-3xl font-black text-white leading-none tracking-tighter">฿{subtotal.toLocaleString()}</span>
              </div>
              <button 
                onClick={onCheckout}
                className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-black uppercase tracking-widest py-6 rounded-2xl hover:scale-[1.02] transition-all shadow-2xl shadow-indigo-600/20"
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
