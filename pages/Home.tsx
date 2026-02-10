
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';

const Home: React.FC = () => {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1528740561666-dc2479da08ad?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-50"
            alt="Hero Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-600/30 border border-blue-400/50 text-blue-300 font-semibold text-sm mb-6 backdrop-blur-sm">
              N°1 du Nettoyage en Tunisie
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              L'Excellence du Nettoyage à Votre Service.
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Interventions rapides, personnel qualifié et service personnalisé pour particuliers et entreprises. Nous transformons votre espace pour un bien-être optimal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/reserver" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-blue-500/30 transition-all text-center"
              >
                Réserver un service
              </Link>
              <Link 
                to="/services" 
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg border border-white/20 transition-all text-center"
              >
                Nos prestations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges / Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Clients Heureux", value: "500+", icon: "fa-smile-beam" },
            { label: "Interventions", value: "1200+", icon: "fa-check-double" },
            { label: "Experts", value: "50+", icon: "fa-users" },
            { label: "Villes", value: "12", icon: "fa-map-marker-alt" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100">
              <i className={`fas ${stat.icon} text-3xl text-blue-600 mb-4`}></i>
              <div className="text-3xl font-bold text-slate-800">{stat.value}</div>
              <div className="text-slate-500 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nos Services Spécialisés</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Qu'il s'agisse de votre domicile, votre bureau ou votre commerce, nous avons la solution de nettoyage adaptée à vos besoins.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Link to="/services" className="text-blue-600 font-bold hover:underline underline-offset-4">
            Voir tous nos services <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-blue-600 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Notre Processus Client</h2>
            <p className="text-blue-100 max-w-2xl mx-auto">
              Simple, transparent et efficace. Voici comment nous travaillons.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {[
              { title: "Contact", icon: "fa-phone-volume", step: 1 },
              { title: "Qualification", icon: "fa-tasks", step: 2 },
              { title: "Devis", icon: "fa-file-invoice-dollar", step: 3 },
              { title: "Planification", icon: "fa-calendar-check", step: 4 },
              { title: "Intervention", icon: "fa-broom", step: 5 }
            ].map((p, i) => (
              <div key={i} className="relative text-center group">
                <div className="bg-white/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20 group-hover:bg-white group-hover:text-blue-600 transition-all duration-300">
                  <i className={`fas ${p.icon} text-2xl`}></i>
                </div>
                <div className="absolute top-0 right-1/2 translate-x-12 -translate-y-2 bg-blue-400 text-white w-7 h-7 rounded-full text-sm flex items-center justify-center font-bold">
                  {p.step}
                </div>
                <h4 className="text-xl font-bold">{p.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-8 relative z-10">Prêt à faire briller votre espace ?</h2>
          <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto relative z-10">
            Contactez-nous dès aujourd'hui pour un devis gratuit et personnalisé. Notre équipe est prête à intervenir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link to="/reserver" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-all">
              Demander un devis maintenant
            </Link>
            <a href={`tel:${SERVICES}`} className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition-all">
              Nous appeler
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
