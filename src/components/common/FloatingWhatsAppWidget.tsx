import React, { useState } from 'react';
import { MessageSquare, X, Send, PhoneCall, CheckCircle2 } from 'lucide-react';

export const FloatingWhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const kmzWhatsAppNumber = '923018647596';
  const kmzDisplayPhone = '03018647596';

  const quickMessages = [
    'Assalamu Alaikum! I would like to inquire about Umrah Package prices.',
    'Assalamu Alaikum! I need an update on my Saudi Nusuk Visa processing status.',
    'Assalamu Alaikum! Please send me the hotel voucher and flight tickets for my booking.',
    'Assalamu Alaikum! I would like to schedule a consultation with Toheed Asghar Shahid.',
  ];

  const handleSendWhatsApp = (msg: string) => {
    const encoded = encodeURIComponent(msg);
    window.open(`https://wa.me/${kmzWhatsAppNumber}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded WhatsApp Modal / Drawer */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-zinc-950 border-2 border-amber-500/40 rounded-2xl shadow-2xl shadow-amber-500/20 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-zinc-950 p-4 border-b border-amber-500/30 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-zinc-950 font-bold shadow-md">
                <MessageSquare className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white font-serif">KMZ Travels WhatsApp</h3>
                <p className="text-[10px] text-emerald-300 font-medium flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Official Support • {kmzDisplayPhone}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg bg-zinc-900/50 text-zinc-300 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-zinc-900/90 space-y-3 text-xs">
            <div className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 text-zinc-300 space-y-1">
              <div className="font-bold text-amber-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                KMZ Travels & Tours Faisalabad
              </div>
              <p className="text-[11px] text-zinc-400">
                Welcome to KMZ Travels! Connect directly with our Senior Tour Consultants on WhatsApp for instant booking, visa updates, or payment receipts.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-extrabold text-amber-400 uppercase tracking-wider">
                Select Quick Message:
              </label>
              {quickMessages.map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendWhatsApp(msg)}
                  className="w-full text-left p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-amber-500/40 text-[11px] text-zinc-300 hover:text-amber-300 transition-all flex items-center justify-between group"
                >
                  <span className="truncate pr-2">{msg}</span>
                  <Send className="w-3.5 h-3.5 text-emerald-400 opacity-60 group-hover:opacity-100 shrink-0" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2 border-t border-zinc-800 space-y-2">
              <textarea
                value={customMsg}
                onChange={(e) => setCustomMsg(e.target.value)}
                placeholder="Type your custom query here..."
                rows={2}
                className="w-full p-2.5 bg-zinc-950 border border-amber-500/20 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={() => {
                  if (customMsg.trim()) {
                    handleSendWhatsApp(customMsg);
                    setCustomMsg('');
                  }
                }}
                disabled={!customMsg.trim()}
                className="w-full py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Custom Message on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Footer Contact */}
          <div className="px-4 py-2.5 bg-zinc-950 border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-400">
            <span>Direct Call: 03147861122</span>
            <span className="text-amber-400 font-bold">KMZ Faisalabad HQ</span>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-zinc-950 font-black rounded-full shadow-2xl shadow-emerald-500/50 border-2 border-amber-400/80 transition-all transform hover:scale-105 active:scale-95"
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        <span className="text-xs tracking-wide">WhatsApp Support</span>
      </button>
    </div>
  );
};
