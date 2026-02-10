
import { ServiceType, ServiceItem } from './types';

export const CONTACT_PHONE = "+216 71 000 000";
export const WHATSAPP_NUMBER = "+216 99 000 000";
export const COMPANY_EMAIL = "contact@proclean.tn";

export const SERVICES: ServiceItem[] = [
  {
    id: 'classique',
    title: ServiceType.CLASSIQUE,
    description: 'Entretien régulier pour maintenir une propreté impeccable au quotidien dans vos maisons ou appartements.',
    icon: 'fa-broom',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6958?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'grand',
    title: ServiceType.GRAND,
    description: 'Nettoyage en profondeur incluant les zones difficiles d’accès, idéal pour un changement de saison ou un emménagement.',
    icon: 'fa-sparkles',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'chantier',
    title: ServiceType.CHANTIER,
    description: 'Remise en état complète après travaux : élimination de poussières fines, traces de peinture et résidus de chantier.',
    icon: 'fa-trowel-bricks',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hotel',
    title: ServiceType.HOTEL,
    description: 'Solutions professionnelles pour l’hôtellerie, cafés et restaurants respectant les normes d’hygiène les plus strictes.',
    icon: 'fa-hotel',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'desinfection',
    title: ServiceType.DESINFECTION,
    description: 'Protocoles de désinfection virucide et bactéricide pour garantir un environnement sain et sécurisé.',
    icon: 'fa-virus-slash',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800'
  }
];
