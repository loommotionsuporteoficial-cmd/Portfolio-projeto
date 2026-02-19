export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description?: string;
  link?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface NavItem {
  label: string;
  href: string;
}