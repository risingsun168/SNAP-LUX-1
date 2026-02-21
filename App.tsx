
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ServiceCard from './components/ServiceCard';
import AIModal from './components/AIModal';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import CheckoutModal from './components/CheckoutModal';
import ServiceDetailPage from './components/ServiceDetailPage';
import { 
  Camera, 
  User, 
  Calendar, 
  Flag, 
  Image as ImageIcon, 
  Frame, 
  CreditCard, 
  Layers, 
  Printer,
  Sparkles
} from 'lucide-react';
import { Service, CartItem, User as UserType } from './types';

const SERVICES: Service[] = [
  {
    id: '1',
    title: 'ถ่ายรูปด่วน & รูปติดบัตร',
    description: 'บริการถ่ายรูปด่วนคุณภาพสูง รอรับได้ทันที ถูกต้องตามระเบียบราชการและสถานทูตทั่วโลก',
    detailDescription: 'รูปติดบัตรที่เป็นคุณในเวอร์ชันที่ดูดีที่สุด เราใส่ใจเรื่องแสงและสีผิวที่เป็นธรรมชาติ พร้อมรีทัชแบบประณีตที่ไม่ทำให้สัดส่วนใบหน้าเพี้ยน ถูกต้องตามกฎระเบียบของสถานทูตและหน่วยงานราชการทุกแห่ง',
    icon: <Camera className="w-6 h-6" />,
    price: 350,
    imageUrl: 'https://images.unsplash.com/photo-1551584857-8178877074ba?auto=format&fit=crop&q=80&w=1200',
    packages: [
      { name: 'Passport Basic', price: 350, features: ['รูป 1 โหล (1.5 นิ้ว/2 นิ้ว)', 'รีทัชพื้นฐาน', 'รับงานใน 20 นาที'] },
      { name: 'Global Visa Pro', price: 550, features: ['รูปตามขนาดเฉพาะประเทศ', 'ไฟล์ดิจิทัลความละเอียดสูง', 'ส่งไฟล์ทางอีเมลทันที'] }
    ]
  },
  {
    id: '2',
    title: 'ถ่ายรูปโปรไฟล์ (Portrait)',
    description: 'ยกระดับภาพลักษณ์ของคุณด้วยการถ่ายรูปโปรไฟล์ระดับพรีเมียม สำหรับใช้ในงานธุรกิจหรือโซเชียลมีเดีย',
    detailDescription: 'สร้าง First Impression ที่น่าประทับใจด้วยภาพถ่ายพอร์ตเทรตระดับมืออาชีพ เราจัดแสงและองค์ประกอบภาพให้ดึงเสน่ห์และความเป็นตัวตนของคุณออกมาให้มากที่สุด',
    icon: <User className="w-6 h-6" />,
    price: 1500,
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=1200',
    packages: [
      { name: 'Starter Profile', price: 1500, features: ['ถ่าย 30 นาที', 'เลือกได้ 3 รูป (รีทัชละเอียด)', 'ไฟล์ดิจิทัลความละเอียดสูง'] },
      { name: 'Executive Look', price: 3500, features: ['ถ่าย 1 ชม.', 'เปลี่ยนได้ 2 ชุด', 'เลือกได้ 10 รูป (รีทัชละเอียด)', 'ไฟล์ทั้งหมด'] }
    ]
  },
  {
    id: '3',
    title: 'ถ่ายรูปงานอีเว้นท์',
    description: 'บันทึกความทรงจำในวันสำคัญ งานแต่ง งานบวช งานรับปริญญา หรืองานสัมมนาบริษัท',
    icon: <Calendar className="w-6 h-6" />,
    price: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '4',
    title: 'ป้ายไวนิล & สื่อโฆษณา',
    description: 'รับทำป้ายไวนิลเกรดพรีเมียม สีสด ทนแดด ทนฝน พร้อมบริการออกแบบโดยทีมงานมืออาชีพ',
    icon: <Flag className="w-6 h-6" />,
    price: 500,
    imageUrl: 'https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '5',
    title: 'อัดรูปพร้อมกรอบรูป',
    description: 'บริการอัดรูปคุณภาพสูงด้วยระบบ 12 สี พร้อมเลือกกรอบรูปที่ใช่สำหรับตกแต่งบ้านหรือเป็นของขวัญ',
    icon: <ImageIcon className="w-6 h-6" />,
    price: 890,
    imageUrl: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '6',
    title: 'จำหน่ายกรอบรูปดีไซน์หรู',
    description: 'มีกรอบรูปขายหลากหลายสไตล์ ทั้งแบบโมเดิร์น มินิมอล และคลาสสิก หลายขนาดให้เลือก',
    icon: <Frame className="w-6 h-6" />,
    price: 250,
    imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '7',
    title: 'นามบัตร & บัตรสะสมแต้ม',
    description: 'ออกแบบและผลิตนามบัตร บัตรสะสมแต้ม กระดาษคุณภาพดี งานพิมพ์คมชัด ช่วยสร้างแบรนด์ให้จดจำ',
    icon: <CreditCard className="w-6 h-6" />,
    price: 450,
    imageUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '8',
    title: 'สติกเกอร์ไดคัท',
    description: 'สติกเกอร์กันน้ำ 100% ไดคัทตามทรงเนี๊ยบทุกมุมมอง เพิ่มมูลค่าให้สินค้าของคุณ',
    icon: <Layers className="w-6 h-6" />,
    price: 300,
    imageUrl: 'https://images.unsplash.com/photo-1572375927902-1c09e2d5353b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: '9',
    title: 'ปริ้นรูป & เคลือบรูป',
    description: 'บริการปริ้นรูปสีสวยคมชัด พร้อมเคลือบกันรอย เคลือบด้าน หรือเคลือบเงา เพื่อความคงทน',
    icon: <Printer className="w-6 h-6" />,
    price: 150,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1200'
  }
];

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [user, setUser] = useState<UserType>({ name: '', email: '', isLoggedIn: false });
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

  const selectedService = SERVICES.find(s => s.id === selectedServiceId);

  const addToCart = (service: Service) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id && item.title === service.title);
      if (existing) {
        return prev.map(item => (item.id === service.id && item.title === service.title) ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...service, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, q: number) => {
    if (q < 1) return removeFromCart(id);
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: q } : item));
  };

  const handleLogin = (name: string) => {
    setUser({ name, email: `${name.toLowerCase()}@snaplux.com`, isLoggedIn: true });
  };

  const handleCheckoutSuccess = () => {
    setCart([]);
    setIsCheckoutOpen(false);
    alert('ขอบคุณที่ไว้วางใจ SNAP LUX ทีมงานจะติดต่อกลับไปเพื่อยืนยันไฟล์งานภายใน 15 นาที');
  };

  if (selectedService) {
    return (
      <div className="bg-black">
        <Navbar 
          cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
          onCartClick={() => setIsCartOpen(true)}
          onAuthClick={() => setIsAuthOpen(true)}
          user={user}
        />
        <ServiceDetailPage 
          service={selectedService} 
          onBack={() => setSelectedServiceId(null)} 
          onAddToCart={addToCart}
        />
        <CartDrawer 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cart}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
          onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
          }}
        />
        <AuthModal 
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
        />
        <CheckoutModal 
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          total={cart.reduce((sum, i) => sum + (i.price * i.quantity), 0)}
          onSuccess={handleCheckoutSuccess}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-snap-lux transition-all duration-1000">
      <Navbar 
        cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
        onCartClick={() => setIsCartOpen(true)}
        onAuthClick={() => setIsAuthOpen(true)}
        user={user}
      />

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLogin}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        total={cart.reduce((sum, i) => sum + (i.price * i.quantity), 0)}
        onSuccess={handleCheckoutSuccess}
      />

      {/* Hero Section */}
      <header id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-10 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-10 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[150px] animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-600/5 rounded-full blur-[180px] animate-pulse delay-1000"></div>
          
          <div className="absolute top-32 left-1/4 w-40 h-56 border border-white/5 rounded-2xl overflow-hidden rotate-[-8deg] opacity-30 float-animation pointer-events-none hidden lg:block shadow-2xl">
            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-32 right-1/4 w-56 h-40 border border-white/5 rounded-2xl overflow-hidden rotate-[12deg] opacity-30 float-animation pointer-events-none hidden lg:block shadow-2xl" style={{animationDelay: '2s'}}>
            <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=400" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <span className="inline-block text-indigo-400 uppercase tracking-[0.8em] mb-8 text-[10px] font-black animate-fade-in bg-indigo-500/10 px-4 py-1 rounded-full border border-indigo-500/20">Established 2024 • Bangkok</span>
          <h1 className="text-7xl md:text-[11rem] font-black text-white mb-8 tracking-tighter leading-[0.85] uppercase">
            Snap <br />
            <span className="text-gradient italic">Studio.</span>
          </h1>
          <p className="text-lg md:text-2xl text-zinc-400 mb-14 max-w-2xl mx-auto font-light leading-relaxed tracking-tight">
            บริการถ่ายรูปด่วน โปรไฟล์ งานอีเว้นท์ และงานพิมพ์ครบวงจร <br />
            <span className="text-zinc-500">เปลี่ยนทุกความทรงจำให้เป็นงานศิลปะที่สมบูรณ์แบบด้วยสีสันที่แท้จริง</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <a href="#services" className="group relative px-12 py-5 bg-gradient-to-r from-indigo-600 to-pink-600 text-white font-black text-[11px] tracking-[0.3em] uppercase transition-all duration-700 hover:tracking-[0.4em] hover:scale-105 rounded-full shadow-[0_20px_50px_rgba(99,102,241,0.3)]">
              Our Services
            </a>
            <a href="#ai-assistant" className="text-zinc-400 hover:text-white transition-all text-[11px] tracking-[0.3em] uppercase font-black border-b border-zinc-800 hover:border-indigo-500 pb-3">
              Consult AI Studio
            </a>
          </div>
        </div>
      </header>

      {/* Services */}
      <section id="services" className="py-40 relative px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
            <div className="max-w-3xl">
              <span className="text-indigo-400 uppercase tracking-[0.5em] text-[10px] font-black mb-6 block">Capabilities</span>
              <h2 className="text-5xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9] uppercase italic">
                Crafted <br />
                <span className="text-indigo-500">Services.</span>
              </h2>
              <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-xl">
                เราดูแลทุกขั้นตอนด้วยความประณีต ตั้งแต่การถ่ายภาพไปจนถึงงานพิมพ์และงานออกแบบ ด้วยมาตรฐานระดับสากล
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map(service => (
              <div key={service.id} onClick={() => setSelectedServiceId(service.id)} className="cursor-pointer transform hover:-translate-y-2 transition-transform duration-500">
                <ServiceCard service={service} onAddToCart={(e) => { e.stopPropagation(); addToCart(service); }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <AIModal />

      {/* Gallery Section */}
      <section id="gallery" className="py-40 bg-zinc-950/30">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-32 border-b border-zinc-900 pb-10">
            <h2 className="text-6xl md:text-9xl font-black text-white tracking-tighter uppercase leading-none">Archives</h2>
            <p className="text-indigo-500 text-xs tracking-[0.4em] uppercase font-bold mt-6 md:mt-0">Selected Projects 2024</p>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-8 space-y-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
              <div key={i} className="relative rounded-2xl overflow-hidden group cursor-none break-inside-avoid border border-zinc-900 shadow-xl">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + (i * 1234567)}?auto=format&fit=crop&q=80&w=600`} 
                  alt={`Project ${i}`} 
                  className="w-full h-auto opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-40 relative px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="bg-zinc-950 border border-zinc-900 rounded-[5rem] p-12 md:p-32 flex flex-col xl:flex-row gap-32 items-start shadow-2xl">
            <div className="xl:w-1/2">
              <h2 className="text-6xl md:text-9xl font-black text-white mb-12 tracking-tighter leading-[0.8] uppercase italic">Let's <br />Talk.</h2>
              <p className="text-zinc-500 text-xl mb-16 font-light leading-relaxed">
                ก้าวข้ามขีดจำกัดของงานออกแบบพิกเซล ให้กลายเป็นผลงานที่จับต้องได้ ปรึกษาและเริ่มโปรเจกต์ของคุณวันนี้
              </p>
              
              <div className="space-y-12">
                <div className="flex items-center gap-10 group">
                  <div className="w-20 h-20 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-100 group-hover:bg-white group-hover:text-black transition-all duration-700">
                    <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-black mb-2">Support</span>
                    <span className="text-3xl text-white font-light tracking-tighter">02-XXX-XXXX</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-10 group">
                  <div className="w-20 h-20 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-100 group-hover:bg-[#00B900] group-hover:border-[#00B900] transition-all duration-700">
                     <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.121.303.079.778.039 1.085l-.171 1.047c-.052.312-.252 1.222 1.087.667 1.339-.555 7.214-4.25 9.845-7.276 1.838-2.11 2.107-4.027 2.107-5.732z" /></svg>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.4em] text-zinc-600 font-black mb-2">Line OA</span>
                    <span className="text-3xl text-white font-light tracking-tighter">@SNAPLUX</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="xl:w-1/2 w-full bg-black/50 p-12 md:p-20 rounded-[4rem] border border-zinc-900 backdrop-blur-3xl shadow-2xl">
              <form className="space-y-10">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black px-2">Identity / แบรนด์ของคุณ</label>
                  <input type="text" placeholder="NAME / BRAND" className="w-full bg-transparent border-b border-zinc-800 py-6 focus:border-white focus:outline-none transition-all text-white placeholder-zinc-800 uppercase tracking-widest text-sm" />
                </div>
                <div className="space-y-4">
                   <label className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black px-2">Contact / ข้อมูลติดต่อ</label>
                   <input type="text" placeholder="EMAIL / PHONE" className="w-full bg-transparent border-b border-zinc-800 py-6 focus:border-white focus:outline-none transition-all text-white placeholder-zinc-800 uppercase tracking-widest text-sm" />
                </div>
                <div className="space-y-4 pt-4">
                   <label className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black px-2">The Vision / รายละเอียดงาน</label>
                   <textarea placeholder="DESCRIBE YOUR PROJECT..." rows={4} className="w-full bg-transparent border-b border-zinc-800 py-6 focus:border-white focus:outline-none transition-all text-white placeholder-zinc-800 uppercase tracking-widest text-sm resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-white text-black font-black uppercase tracking-[0.3em] py-8 rounded-3xl hover:bg-zinc-200 transition-all mt-10 shadow-2xl shadow-white/5 text-xs">
                  Send Brief
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 bg-black text-center px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-5xl md:text-8xl font-black text-white mb-20 tracking-[0.4em] uppercase opacity-20 italic">SNAP LUX</p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-12 mb-32">
            {['Facebook', 'Instagram', 'TikTok', 'YouTube', 'Line', 'X / Twitter'].map(social => (
              <a key={social} href="#" className="group flex flex-col items-center gap-4 transition-all">
                <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black group-hover:text-white transition-colors">{social}</span>
                <div className="h-0.5 w-0 group-hover:w-full bg-white transition-all duration-700"></div>
              </a>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-10 pt-10 border-t border-zinc-900">
            <p className="text-[10px] uppercase tracking-[0.5em] font-black text-zinc-700">
              © 2024 SNAP LUX STUDIO • BANGKOK • THAILAND
            </p>
            <div className="flex gap-12 text-[10px] uppercase tracking-[0.5em] text-zinc-600 font-black">
              <a href="#" className="hover:text-white transition-colors">Art Terms</a>
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
