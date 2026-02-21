
import React, { useState, useEffect } from 'react';
import { User } from '../types';

interface Props {
  cartCount: number;
  onCartClick: () => void;
  onAuthClick: () => void;
  user: User;
}

const Navbar: React.FC<Props> = ({ cartCount, onCartClick, onAuthClick, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-[150] transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-2xl border-b border-zinc-900' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="flex justify-between h-24 items-center">
          <div className="flex items-center">
            <span className="text-3xl font-light tracking-[0.3em] text-white uppercase flex items-center gap-2 group cursor-pointer">
              <span className="font-black bg-gradient-to-br from-indigo-500 via-pink-500 to-emerald-500 text-white px-3 py-1 rounded-xl shadow-lg group-hover:rotate-12 transition-transform duration-500">S</span>
              <span className="group-hover:tracking-[0.4em] transition-all duration-500">NAP LUX</span>
            </span>
          </div>
          
          <div className="hidden lg:flex items-center space-x-12">
            <a href="#home" className="text-zinc-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">Home</a>
            <a href="#services" className="text-zinc-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">Services</a>
            <a href="#ai-assistant" className="text-zinc-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">AI Studio</a>
            <a href="#gallery" className="text-zinc-400 hover:text-white transition-all text-xs uppercase tracking-widest font-bold">Gallery</a>
            
            <div className="h-4 w-px bg-zinc-800"></div>
            
            <div className="flex items-center space-x-8">
              <button onClick={onCartClick} className="relative text-zinc-400 hover:text-white transition-all group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-white text-black text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
              
              <button onClick={onAuthClick} className="flex items-center gap-4 text-zinc-400 hover:text-white transition-all">
                <div className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] font-black">
                  {user.isLoggedIn ? user.name : 'Log In'}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:hidden flex items-center gap-6">
            <button onClick={onCartClick} className="relative text-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-white text-black text-[9px] font-black h-4 w-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-white">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-24 bg-black/98 z-[140] flex flex-col p-10 space-y-8 animate-fade-in">
          <a href="#home" onClick={() => setIsOpen(false)} className="text-4xl font-light tracking-tighter text-white border-b border-zinc-900 pb-4 italic">หน้าหลัก / Home</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="text-4xl font-light tracking-tighter text-white border-b border-zinc-900 pb-4 italic">บริการ / Services</a>
          <a href="#ai-assistant" onClick={() => setIsOpen(false)} className="text-4xl font-light tracking-tighter text-white border-b border-zinc-900 pb-4 italic">AI ดีไซน์เนอร์ / AI Studio</a>
          <button onClick={() => { onAuthClick(); setIsOpen(false); }} className="text-left text-4xl font-light tracking-tighter text-zinc-500 italic">
             {user.isLoggedIn ? `บัญชี: ${user.name}` : 'เข้าสู่ระบบ / Authentication'}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
