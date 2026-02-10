
import React from 'react';
import { Link } from 'react-router-dom';
import { ServiceItem } from '../types';

interface Props {
  service: ServiceItem;
}

const ServiceCard: React.FC<Props> = ({ service }) => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={service.image} 
          alt={service.title} 
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl text-blue-600">
          <i className={`fas ${service.icon} text-xl`}></i>
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h3>
        <p className="text-slate-600 mb-6 flex-grow leading-relaxed">
          {service.description}
        </p>
        <Link 
          to="/reserver" 
          state={{ selectedService: service.title }}
          className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:gap-3 transition-all"
        >
          Demander un devis
          <i className="fas fa-arrow-right text-sm"></i>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
