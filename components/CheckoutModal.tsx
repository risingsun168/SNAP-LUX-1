
import React, { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  onSuccess: () => void;
}

const CheckoutModal: React.FC<Props> = ({ isOpen, onClose, total, onSuccess }) => {
  const [method, setMethod] = useState<'card' | 'qr'>('qr');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[210] flex items-center justify-center p-4 sm:p-10">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={onClose}></div>
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-zinc-900 rounded-[4rem] overflow-hidden shadow-2xl animate-fade-in flex flex-col md:flex-row">
        
        {/* Summary Side */}
        <div className="md:w-[40%] p-10 md:p-16 bg-black border-r border-zinc-900">
          <h2 className="text-4xl font-black text-white mb-12 tracking-tighter uppercase italic">Checkout.</h2>
          <div className="space-y-8">
            <div className="flex justify-between items-center border-b border-zinc-900 pb-6">
              <span className="text-zinc-600 uppercase tracking-widest text-[10px] font-black">Subtotal</span>
              <span className="text-white font-light">฿{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center border-b border-zinc-900 pb-6">
              <span className="text-zinc-600 uppercase tracking-widest text-[10px] font-black">VAT (7%)</span>
              <span className="text-zinc-400 font-light italic">Included</span>
            </div>
            <div className="flex justify-between items-end pt-6">
              <span className="text-zinc-500 uppercase tracking-[0.4em] font-black text-[9px]">Grand Total</span>
              <span className="text-5xl font-black text-white leading-none">฿{total.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-20 flex items-center gap-4 p-6 bg-zinc-900/30 rounded-3xl border border-zinc-900">
            <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
            </div>
            <p className="text-[9px] text-zinc-600 uppercase tracking-widest leading-relaxed font-bold">
              Secure SSL Encryption Enabled
            </p>
          </div>
        </div>

        {/* Payment Side */}
        <div className="md:w-[60%] p-10 md:p-16 relative">
          {isProcessing ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-10">
              <div className="w-24 h-24 border-2 border-zinc-800 border-t-white rounded-full animate-spin"></div>
              <div>
                <h3 className="text-white font-black uppercase tracking-[0.5em] text-xs mb-4 animate-pulse">Authenticating Transaction</h3>
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest">กรุณารอสักครู่ ระบบกำลังยืนยันการชำระเงิน...</p>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-zinc-700 uppercase tracking-[0.5em] text-[10px] font-black mb-10">Select Payment Method</h3>
              <div className="grid grid-cols-2 gap-6 mb-12">
                <button 
                  onClick={() => setMethod('qr')}
                  className={`p-8 rounded-[2rem] border transition-all flex flex-col items-center gap-4 ${method === 'qr' ? 'border-white bg-white text-black' : 'border-zinc-900 text-zinc-600 hover:border-zinc-800'}`}
                >
                  <span className="text-3xl">📱</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black">PromptPay QR</span>
                </button>
                <button 
                  onClick={() => setMethod('card')}
                  className={`p-8 rounded-[2rem] border transition-all flex flex-col items-center gap-4 ${method === 'card' ? 'border-white bg-white text-black' : 'border-zinc-900 text-zinc-600 hover:border-zinc-800'}`}
                >
                  <span className="text-3xl">💳</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black">Credit Card</span>
                </button>
              </div>

              {method === 'qr' ? (
                <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[3rem] animate-fade-in shadow-2xl">
                  <div className="w-full flex justify-between items-center mb-6 px-4">
                    <span className="text-black font-black text-xl tracking-tighter uppercase italic">Prompt Pay</span>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c5/PromptPay-logo.png" className="h-6 grayscale brightness-0" alt="PromptPay" />
                  </div>
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=PROMPTPAY-SNAPLUX-${total}`} alt="QR Code" className="w-56 h-56 mb-8" />
                  <div className="text-center space-y-2">
                    <p className="text-zinc-400 text-[10px] font-black tracking-[0.3em] uppercase">Scan QR to pay</p>
                    <p className="text-black text-xs font-bold tracking-widest uppercase">SNAP LUX CO., LTD.</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 animate-fade-in px-4">
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-zinc-600 font-black">Card Number</label>
                    <input type="text" placeholder="XXXX XXXX XXXX XXXX" className="w-full bg-transparent border-b border-zinc-900 py-4 focus:border-white focus:outline-none transition-all text-white text-sm tracking-[0.3em]" />
                  </div>
                  <div className="flex gap-10">
                    <div className="w-1/2 space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-zinc-600 font-black">Expiry</label>
                      <input type="text" placeholder="MM / YY" className="w-full bg-transparent border-b border-zinc-900 py-4 focus:border-white focus:outline-none transition-all text-white text-sm tracking-widest" />
                    </div>
                    <div className="w-1/2 space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-zinc-600 font-black">CVV</label>
                      <input type="password" placeholder="•••" className="w-full bg-transparent border-b border-zinc-900 py-4 focus:border-white focus:outline-none transition-all text-white text-sm tracking-widest" />
                    </div>
                  </div>
                </div>
              )}

              <button 
                onClick={handlePay}
                className="w-full bg-white text-black font-black uppercase tracking-[0.4em] py-8 rounded-3xl hover:bg-zinc-200 transition-all mt-14 text-xs shadow-2xl"
              >
                Confirm Payment
              </button>
            </>
          )}
          
          <button 
            onClick={onClose}
            className="absolute top-10 right-10 text-zinc-800 hover:text-white transition-colors"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
