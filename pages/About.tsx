
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-6">À Propos de ProClean Tunisie</h1>
          <p className="text-xl text-slate-600 mb-6 leading-relaxed">
            Fondée avec la mission d'élever les standards de propreté en Tunisie, notre société est devenue une référence pour l'entretien des espaces de vie et de travail.
          </p>
          <div className="space-y-4">
            {[
              { title: "Personnel Formé", desc: "Chaque membre de notre équipe suit une formation rigoureuse aux techniques modernes." },
              { title: "Engagement Qualité", desc: "Nous utilisons des produits efficaces et respectueux de vos surfaces." },
              { title: "Transparence", desc: "Des devis clairs, sans frais cachés, pour une relation de confiance." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                  <i className="fas fa-check text-blue-600 text-xs"></i>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.title}</h4>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800" 
            alt="Team Working" 
            className="rounded-[3rem] shadow-2xl relative z-10"
          />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-600 rounded-full z-0"></div>
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-cyan-400 rounded-full z-0"></div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-[3rem] p-12 md:p-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">Notre Engagement Citoyen</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mt-4">
            Au-delà de la propreté, nous nous engageons pour l'emploi local et le développement durable de nos prestations sur tout le territoire tunisien.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: "fa-leaf", title: "Produits Bio", text: "Nous privilégions des solutions de nettoyage écologiques dès que possible." },
            { icon: "fa-shield-heart", title: "Sécurité", text: "Protection de vos biens et de nos agents avec une assurance responsabilité civile." },
            { icon: "fa-clock", title: "Ponctualité", text: "Le respect de vos horaires est l'une de nos priorités absolues." }
          ].map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <i className={`fas ${v.icon} text-4xl text-blue-600 mb-6`}></i>
              <h4 className="text-xl font-bold text-slate-800 mb-4">{v.title}</h4>
              <p className="text-slate-600 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
