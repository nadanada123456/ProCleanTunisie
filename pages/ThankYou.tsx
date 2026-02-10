
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ThankYou: React.FC = () => {
  const [userName, setUserName] = useState<string>('');
  const [serviceName, setServiceName] = useState<string>('');

  useEffect(() => {
    const savedName = sessionStorage.getItem('lastBookingName');
    const savedService = sessionStorage.getItem('lastBookingService');
    if (savedName) setUserName(savedName);
    if (savedService) setServiceName(savedService);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 bg-white text-center">
      <div className="max-w-xl w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
        
        {/* L'icône du screenshot (Cercle vert très clair) */}
        <div className="flex justify-center mb-10">
          <div className="w-32 h-32 bg-[#effaf5] rounded-full flex items-center justify-center">
            <div className="w-12 h-12 bg-[#22c55e] rounded-full flex items-center justify-center">
              <i className="fas fa-check text-white text-xl"></i>
            </div>
          </div>
        </div>

        {/* Titre style Screenshot */}
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#111827] mb-8">
          Demande de service bien reçue !
        </h1>

        {/* Message personnalisé style Screenshot */}
        <div className="space-y-6 text-xl text-[#4b5563] leading-relaxed">
          <p>
            Merci <span className="font-bold text-[#111827]">{userName || 'à vous'}</span>. 
            Votre demande pour un <span className="font-bold text-[#111827]">{serviceName || 'service de nettoyage'}</span> a été transmise à notre équipe commerciale.
          </p>
          
          <div className="mt-8 pt-6 border-t border-slate-100">
            <p className="text-[#111827] font-semibold text-lg">
              <i className="fas fa-phone-alt mr-2 text-blue-600"></i>
              Un conseiller <span className="text-blue-600">va vous appeler</span> prochainement pour finaliser votre devis.
            </p>
          </div>
        </div>

        {/* Bouton épuré */}
        <div className="mt-14">
          <Link 
            to="/" 
            className="inline-block bg-[#111827] text-white px-10 py-4 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-md active:scale-95"
          >
            Retour à l'accueil
          </Link>
        </div>
        
        <div className="mt-12 text-slate-300 text-xs font-bold uppercase tracking-widest">
          ProClean Tunisie
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
