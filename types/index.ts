export interface CommissionTier {
  id: string;
  volumeRange: string;
  commissionRate: string;
  example: string;
  features: string[];
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  suffix?: string;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'tools' | 'certification' | 'marketing' | 'dashboard';
  link?: string;
  image?: string;
}

export interface Marker {
  id: string;
  title: string;
  description: string;
  position: [number, number, number];
  type: 'title' | 'uds' | 'plot' | 'development' | 'corridor';
}

export interface ApplicationPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  brokerage: string;
  licenseNumber: string;
  yearsExperience: string;
  message?: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  partnerEmail: string;
  social: {
    twitter?: string;
    linkedin?: string;
    facebook?: string;
  };
}

