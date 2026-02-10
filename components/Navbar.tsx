
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_PHONE } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-morphism border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <i className="fas fa-soap text-white text-xl"></i>
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500">
                ProClean Tunisie
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`${isActive('/') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Accueil</Link>
            <Link to="/services" className={`${isActive('/services') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>Services</Link>
            <Link to="/a-propos" className={`${isActive('/a-propos') ? 'text-blue-600' : 'text-slate-600'} hover:text-blue-600 font-medium transition-colors`}>À Propos</Link>
            <a href={`tel:${CONTACT_PHONE}`} className="flex items-center gap-2 text-slate-700 font-semibold hover:text-blue-600 transition-colors">
              <i className="fas fa-phone"></i>
              {CONTACT_PHONE}
            </a>
            <Link 
              to="/reserver" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              Réserver un service
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-blue-600 p-2 focus:outline-none"
            >
              <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 py-4 animate-in slide-in-from-top duration-300">
          <div className="px-4 space-y-4">
            <Link 
              to="/" 
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-slate-700 hover:text-blue-600"
            >
              Accueil
            </Link>
            <Link 
              to="/services" 
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-slate-700 hover:text-blue-600"
            >
              Services
            </Link>
            <Link 
              to="/a-propos" 
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-slate-700 hover:text-blue-600"
            >
              À Propos
            </Link>
            <a href={`tel:${CONTACT_PHONE}`} className="flex items-center gap-2 text-lg font-semibold text-blue-600">
              <i className="fas fa-phone"></i>
              {CONTACT_PHONE}
            </a>
            <Link 
              to="/reserver" 
              onClick={() => setIsOpen(false)}
              className="block w-full bg-blue-600 text-white text-center py-3 rounded-xl font-semibold shadow-md"
            >
              Réserver un service
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
