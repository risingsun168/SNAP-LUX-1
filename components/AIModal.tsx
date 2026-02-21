
import React, { useState } from 'react';
import { getDesignIdeas, generateImage, getNearbyServices } from '../services/geminiService';
import { DesignIdea } from '../types';
import { 
  Sparkles, 
  Image as ImageIcon, 
  MapPin, 
  Search, 
  Globe, 
  Maximize2, 
  Loader2,
  AlertCircle,
  Key
} from 'lucide-react';

type AIType = 'design' | 'image' | 'maps';

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

const AIModal: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AIType>('design');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  
  // Design Idea State
  const [designResult, setDesignResult] = useState<DesignIdea | null>(null);
  const [useSearch, setUseSearch] = useState(false);
  
  // Image Generation State
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<"1K" | "2K" | "4K">("1K");
  const [hasKey, setHasKey] = useState(false);

  // Maps State
  const [mapsResult, setMapsResult] = useState<string | null>(null);

  const checkApiKey = async () => {
    if (typeof window.aistudio !== 'undefined') {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
      return selected;
    }
    return false;
  };

  const handleOpenKeySelector = async () => {
    if (typeof window.aistudio !== 'undefined') {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const handleAction = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setDesignResult(null);
    setGeneratedImageUrl(null);
    setMapsResult(null);

    try {
      if (activeTab === 'design') {
        const idea = await getDesignIdeas(prompt, useSearch);
        setDesignResult(idea);
      } else if (activeTab === 'image') {
        const isKeySelected = await checkApiKey();
        if (!isKeySelected) {
          await handleOpenKeySelector();
        }
        const url = await generateImage(prompt, imageSize);
        setGeneratedImageUrl(url);
      } else if (activeTab === 'maps') {
        let location = undefined;
        if (navigator.geolocation) {
          try {
            const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
              navigator.geolocation.getCurrentPosition(resolve, reject);
            });
            location = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
          } catch (e) {
            console.warn("Geolocation denied, using general search");
          }
        }
        const result = await getNearbyServices(prompt, location);
        setMapsResult(result);
      }
    } catch (error: any) {
      console.error(error);
      if (error.message?.includes("Requested entity was not found")) {
        alert('กรุณาเลือก API Key อีกครั้ง');
        await handleOpenKeySelector();
      } else {
        alert('เกิดข้อผิดพลาดในการดึงข้อมูล');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-assistant" className="py-32 relative overflow-hidden max-w-7xl mx-auto px-4">
      <div className="absolute inset-0 bg-zinc-900/60 backdrop-blur-3xl border border-zinc-800 rounded-[4rem]"></div>
      
      <div className="relative z-10 text-center px-6 md:px-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400 text-[10px] font-black uppercase tracking-[0.3em] mb-10">
          <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
          SNAP LUX AI Studio
        </div>
        
        <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
          {activeTab === 'design' && "คิดไอเดียไม่ออก?"}
          {activeTab === 'image' && "สร้างภาพจากจินตนาการ"}
          {activeTab === 'maps' && "ค้นหาบริการใกล้คุณ"}
          <br />
          <span className="text-zinc-500 italic">ให้ปัญญาประดิษฐ์ช่วย.</span>
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('design')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'design' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}
          >
            <Sparkles className="w-4 h-4" /> Design Idea
          </button>
          <button 
            onClick={() => setActiveTab('image')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'image' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}
          >
            <ImageIcon className="w-4 h-4" /> Image Gen
          </button>
          <button 
            onClick={() => setActiveTab('maps')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'maps' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500 hover:text-white'}`}
          >
            <MapPin className="w-4 h-4" /> Nearby Services
          </button>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-6 mb-20">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder={
                  activeTab === 'design' ? "ลองพิมพ์: ป้ายร้านกาแฟแนววินเทจโทนสีเขียว..." :
                  activeTab === 'image' ? "บรรยายภาพที่ต้องการ: หุ่นยนต์ถือสเก็ตบอร์ดสีแดง..." :
                  "ค้นหา: ร้านอัดรูปใกล้ฉัน หรือ ร้านทำป้าย..."
                }
                className="w-full px-8 py-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-white placeholder-zinc-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all text-sm tracking-wide"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAction()}
              />
              {activeTab === 'design' && (
                <button 
                  onClick={() => setUseSearch(!useSearch)}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-all ${useSearch ? 'text-indigo-500 bg-indigo-500/10' : 'text-zinc-600 hover:text-zinc-400'}`}
                  title="Use Google Search"
                >
                  <Globe className="w-5 h-5" />
                </button>
              )}
            </div>
            <button 
              onClick={handleAction}
              disabled={loading}
              className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/20"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                activeTab === 'image' ? "Generate Image" : "Ask AI"
              )}
            </button>
          </div>

          {/* Configuration Options */}
          <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-600">
            {activeTab === 'design' && (
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${useSearch ? 'bg-indigo-500' : 'bg-zinc-800'}`}></div>
                Google Search: {useSearch ? 'ON' : 'OFF'}
              </div>
            )}
            {activeTab === 'image' && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Maximize2 className="w-3 h-3" /> Size:
                  <select 
                    value={imageSize} 
                    onChange={(e) => setImageSize(e.target.value as any)}
                    className="bg-transparent border-none focus:ring-0 text-zinc-400 cursor-pointer hover:text-white transition-colors"
                  >
                    <option value="1K">1K (Standard)</option>
                    <option value="2K">2K (High Res)</option>
                    <option value="4K">4K (Ultra HD)</option>
                  </select>
                </div>
                <button 
                  onClick={handleOpenKeySelector}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Key className="w-3 h-3" /> {hasKey ? 'Key Selected' : 'Select API Key'}
                </button>
              </div>
            )}
            {activeTab === 'maps' && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Geolocation Enabled
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-w-5xl mx-auto">
          {designResult && (
            <div className="bg-zinc-950/80 border border-zinc-800 rounded-3xl p-10 md:p-16 text-left animate-fade-in relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-[100px]"></div>
              
              <h3 className="text-3xl font-bold mb-10 text-white flex items-center gap-4">
                <span className="w-1 h-8 bg-indigo-500 rounded-full"></span>
                {designResult.title}
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                <div className="space-y-10">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black mb-4">The Concept</h4>
                    <p className="text-zinc-300 leading-relaxed text-lg font-light italic">"{designResult.concept}"</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black mb-6">Expert Tips</h4>
                    <ul className="space-y-4">
                      {designResult.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-4 text-zinc-400 text-sm leading-relaxed">
                          <span className="text-indigo-500 font-bold">0{idx + 1}</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="bg-zinc-900/50 p-10 rounded-3xl border border-zinc-800/50">
                  <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black mb-8">Atmospheric Palette</h4>
                  <div className="flex flex-wrap gap-6">
                    {designResult.colorPalette.map((color, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-3 group/color">
                        <div 
                          className="w-16 h-24 rounded-2xl shadow-2xl transition-transform duration-500 group-hover/color:-translate-y-2 border border-white/10" 
                          style={{ backgroundColor: color }}
                        ></div>
                        <span className="text-[10px] font-mono text-zinc-600 group-hover/color:text-zinc-300 transition-colors">{color.toUpperCase()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {generatedImageUrl && (
            <div className="animate-fade-in space-y-8">
              <div className="relative group rounded-[3rem] overflow-hidden border border-zinc-800 shadow-2xl">
                <img src={generatedImageUrl} alt="Generated Design" className="w-full h-auto" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-12">
                  <p className="text-white text-sm font-light italic">"{prompt}"</p>
                </div>
              </div>
              <div className="flex justify-center gap-6">
                <a 
                  href={generatedImageUrl} 
                  download="snap-lux-ai-design.png"
                  className="px-8 py-4 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
                >
                  Download Design
                </a>
              </div>
            </div>
          )}

          {mapsResult && (
            <div className="bg-zinc-950/80 border border-zinc-800 rounded-3xl p-10 md:p-16 text-left animate-fade-in">
              <div className="flex items-center gap-4 mb-10">
                <MapPin className="text-indigo-500 w-8 h-8" />
                <h3 className="text-3xl font-bold text-white tracking-tighter">Nearby Locations & Info</h3>
              </div>
              <div className="prose prose-invert max-w-none text-zinc-400 font-light leading-relaxed">
                {mapsResult.split('\n').map((line, i) => (
                  <p key={i} className="mb-4">{line}</p>
                ))}
              </div>
              <div className="mt-10 pt-8 border-t border-zinc-900 flex items-center gap-3 text-zinc-600 text-[10px] font-black uppercase tracking-widest">
                <AlertCircle className="w-4 h-4" />
                Powered by Google Maps Grounding
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIModal;
