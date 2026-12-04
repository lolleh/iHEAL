export type RainboRole = 'admin' | 'center' | 'field';

export type RainboUser = {
  id: string;
  fullName: string;
  username: string;
  passwordHash: string;
  role: RainboRole;
  district: string;
  center: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type RainboServiceType = 'Healthcare' | 'Legal' | 'Counselling' | 'GBV Response' | 'Economic Empowerment';

export type RainboFormType = 'medical' | 'psychosocial' | 'legal' | 'economic' | 'gbv' | 'healthcare' | 'counselling';

export type RainboReferralForm = {
  id: string;
  referralId: number | string;
  referralReference: string;
  formType: RainboFormType;
  service: RainboServiceType;
  clientName: string;
  district: string;
  center: string;
  staffId: string;
  staffName: string;
  staffRole: RainboRole;
  createdAt: string;
  updatedAt: string;
  data: Record<string, string | boolean | number | null>;
};

export type RainboFieldReferral = {
  id: string;
  reference: string;
  clientName: string;
  clientContact: string;
  district: string;
  community: string;
  nearestCenter: string;
  service: RainboServiceType;
  notes: string;
  staffId: string;
  staffName: string;
  createdAt: string;
  status: 'pending' | 'received';
  screening?: Record<string, string>;
};

export type RainboActivity = {
  id: string;
  actorId: string;
  actorName: string;
  actorRole: RainboRole;
  action: string;
  entityType: string;
  entityId: string;
  district: string;
  center: string;
  createdAt: string;
  details?: string;
};

export const RAINBO_CENTERS = [
  { id: 'freetown-main', name: 'Freetown Rainbo Centre', district: 'Western Area Urban' },
  { id: 'freetown-pcmh', name: 'Freetown Rainbo Centre (PCMH)', district: 'Western Area Urban' },
  { id: 'bo', name: 'Bo Rainbo Centre', district: 'Bo' },
  { id: 'kenema', name: 'Kenema Rainbo Centre', district: 'Kenema' },
  { id: 'makeni', name: 'Makeni Rainbo Centre', district: 'Bombali' },
  { id: 'kono', name: 'Kono Rainbo Centre', district: 'Kono' },
] as const;

export const RAINBO_SERVICES: RainboServiceType[] = ['Healthcare', 'Legal', 'Counselling', 'GBV Response', 'Economic Empowerment'];

export type ReferredClient = {
  id: string;
  source: 'app' | 'field';
  reference: string;
  clientName: string;
  district: string;
  center: string;
  service: string;
  contact: string;
  notes: string;
  status: string;
  createdAt: string;
  submittedBy: string;
};
