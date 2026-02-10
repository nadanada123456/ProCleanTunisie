
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { BookingFormData, ClientType, ServiceType, UrgencyLevel } from '../types';

const BookingForm: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<BookingFormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    clientType: ClientType.PARTICULIER,
    serviceType: ServiceType.CLASSIQUE,
    surfaceArea: 0,
    frequency: 'Une seule fois',
    preferredDate: '',
    urgency: UrgencyLevel.NORMAL,
    notes: ''
  });

  useEffect(() => {
    if (location.state && (location.state as any).selectedService) {
      setFormData(prev => ({ ...prev, serviceType: (location.state as any).selectedService }));
    }
  }, [location.state]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Sauvegarde pour la page de merci
    sessionStorage.setItem('lastBookingName', formData.firstName);
    sessionStorage.setItem('lastBookingService', formData.serviceType);

    try {
      const response = await fetch("https://formspree.io/f/mvzbgqvv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          _subject: `Nouvelle réservation de ${formData.firstName} ${formData.lastName}`
        }),
      });

      if (response.ok) {
        navigate('/merci');
      } else {
        alert("Une erreur est survenue lors de l'envoi. Veuillez nous contacter par téléphone.");
      }
    } catch (error) {
      alert("Une erreur de connexion est survenue. Veuillez vérifier votre internet.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100">
        <div className="bg-blue-600 p-8 md:p-12 text-white text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Réserver un Service</h1>
          <p className="text-blue-100 text-lg">
            Remplissez le formulaire ci-dessous pour obtenir un devis précis et gratuit sous 24h.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Client Info */}
          <div className="space-y-6 md:col-span-2">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Informations Personnelles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Nom</label>
                <input 
                  required
                  type="text" 
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Ex: Ben Salah"
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Prénom</label>
                <input 
                  required
                  type="text" 
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Ex: Mohamed"
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Téléphone</label>
                <input 
                  required
                  type="tel" 
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Ex: 99 000 000"
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Email</label>
                <input 
                  required
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
            </div>
          </div>

          {/* Service Details */}
          <div className="space-y-6 md:col-span-2 mt-4">
            <h3 className="text-xl font-bold text-slate-800 border-b pb-2">Détails de l'Intervention</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Service Souhaité</label>
                <select 
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                >
                  {Object.values(ServiceType).map(s => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Superficie approximative (m²)</label>
                <input 
                  required
                  type="number" 
                  name="surfaceArea"
                  value={formData.surfaceArea}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Date souhaitée</label>
                <input 
                  required
                  type="date" 
                  name="preferredDate"
                  value={formData.preferredDate}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Urgence</label>
                <select 
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                >
                  {Object.values(UrgencyLevel).map(u => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-6 md:col-span-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Adresse & Ville</label>
                <input 
                  required
                  type="text" 
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Ex: La Marsa, Tunis"
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-slate-700">Message / Notes particulières</label>
                <textarea 
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                  className="px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all bg-slate-50"
                ></textarea>
              </div>
          </div>

          <div className="md:col-span-2 text-center mt-6">
            <button 
              type="submit"
              disabled={isSubmitting}
              className={`w-full md:w-auto bg-blue-600 text-white px-12 py-4 rounded-full font-bold text-xl shadow-xl transition-all active:scale-95 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
            >
              {isSubmitting ? 'Envoi en cours...' : 'Réserver un service'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
