
export enum ServiceType {
  CLASSIQUE = 'Ménage Classique',
  GRAND = 'Grand Ménage',
  CHANTIER = 'Après Chantier',
  HOTEL = 'Nettoyage Hôtelier',
  DESINFECTION = 'Désinfection'
}

export enum ClientType {
  PARTICULIER = 'Particulier',
  ENTREPRISE = 'Entreprise / Professionnel'
}

export enum UrgencyLevel {
  NORMAL = 'Normal',
  URGENT = 'Urgent',
  TRES_URGENT = 'Très Urgent'
}

export interface BookingFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  clientType: ClientType;
  serviceType: ServiceType;
  surfaceArea: number;
  frequency: string;
  preferredDate: string;
  urgency: UrgencyLevel;
  notes: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}
