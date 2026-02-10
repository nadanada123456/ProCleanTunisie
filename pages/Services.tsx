
import React from 'react';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';

const Services: React.FC = () => {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Nos Prestations</h1>
        <p className="text-lg text-slate-600 max-w-3xl mx-auto">
          Découvrez notre gamme complète de services d'entretien. Nous adaptons nos tarifs à chaque client en fonction de la surface, du type de lieu et de la fréquence d'intervention.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>

      <div className="mt-20 bg-blue-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Besoin d'un service sur-mesure ?</h2>
          <p className="text-slate-600 text-lg mb-6">
            Votre demande ne correspond pas exactement à nos catégories ? Pas de panique. Nous proposons des solutions de nettoyage entièrement personnalisables pour répondre à des besoins spécifiques (expositions, événements spéciaux, syndics de copropriété).
          </p>
          <a href="/reserver" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-all">
            Nous en parler
          </a>
        </div>
        <div className="flex-1 w-full max-w-md">
          <img 
            src="https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=800" 
            alt="Custom Service" 
            className="rounded-2xl shadow-xl w-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Services;
