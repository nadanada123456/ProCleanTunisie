
import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_PHONE, COMPANY_EMAIL, WHATSAPP_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <i className="fas fa-soap text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold text-white">ProClean Tunisie</span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              La référence du nettoyage professionnel en Tunisie pour les particuliers, bureaux et industries.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-4 text-slate-400">
              <li><Link to="/" className="hover:text-blue-400 transition-colors">Accueil</Link></li>
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Services</Link></li>
              <li><Link to="/a-propos" className="hover:text-blue-400 transition-colors">À Propos</Link></li>
              <li><Link to="/reserver" className="hover:text-blue-400 transition-colors">Réserver</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li>Ménage Classique</li>
              <li>Grand Ménage</li>
              <li>Nettoyage Chantier</li>
              <li>Hôtellerie</li>
              <li>Désinfection</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-center gap-3">
                <i className="fas fa-phone text-blue-500"></i>
                <a href={`tel:${CONTACT_PHONE}`} className="hover:text-white transition-colors">{CONTACT_PHONE}</a>
              </li>
              <li className="flex items-center gap-3">
                <i className="fab fa-whatsapp text-[#25D366]"></i>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="hover:text-white transition-colors">{WHATSAPP_NUMBER}</a>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-envelope text-blue-500"></i>
                <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-white transition-colors">{COMPANY_EMAIL}</a>
              </li>
              <li className="flex items-center gap-3">
                <i className="fas fa-map-marker-alt text-blue-500"></i>
                <span>Tunis, Ariana, Carthage</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ProClean Tunisie. Tous droits réservés. Créé pour votre confort.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
