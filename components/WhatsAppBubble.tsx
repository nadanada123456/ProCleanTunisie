
import React from 'react';
import { WHATSAPP_NUMBER } from '../constants';

const WhatsAppBubble: React.FC = () => {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\s/g, '')}`;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3">
      <a 
        href={`tel:${WHATSAPP_NUMBER}`}
        className="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group relative"
        title="Appelez-nous"
      >
        <i className="fas fa-phone text-2xl"></i>
        <span className="absolute right-16 bg-white text-slate-800 px-3 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium border border-slate-100">
          Appelez-nous
        </span>
      </a>
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-95 group relative"
        title="WhatsApp"
      >
        <i className="fab fa-whatsapp text-3xl"></i>
        <span className="absolute right-16 bg-white text-slate-800 px-3 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-medium border border-slate-100">
          Contact WhatsApp
        </span>
      </a>
    </div>
  );
};

export default WhatsAppBubble;
