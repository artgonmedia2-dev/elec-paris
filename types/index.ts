export interface BusinessInfo {
  name: string;
  companyName: string;
  phone: string;
  phoneRaw: string;
  phoneLink: string;
  hours: string;
  officeHours: string;
  zone: string;
  experience: number;
  email: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  urgent: boolean;
  features: string[];
}

export interface PricingItem {
  title: string;
  price: string;
  unit: string;
  description: string;
  note: string;
  highlighted: boolean;
}

export interface WhyUsItem {
  title: string;
  description: string;
  icon: string;
}

export interface TestimonialItem {
  name: string;
  location: string;
  text: string;
  rating: number;
  date?: string;
  serviceCategory?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ZoneData {
  paris: string[];
  hautsDeSeine: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
}
