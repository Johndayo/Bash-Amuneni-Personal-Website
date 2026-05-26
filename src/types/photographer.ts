export interface ContactInfo {
  email: string;
  phone: string;
  twitter?: string;
  instagram?: string;
  linkedin?: string;
}

export interface StatItem {
  figure: string;
  label: string;
}

export interface PhotographerProfile {
  name: string;
  tagline: string;
  subTagline?: string;
  bio: string;
  statement?: string;
  contact: ContactInfo;
  stats?: StatItem[];
  portrait: string;
}
