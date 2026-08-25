import { LucideIcon } from "lucide-react";

export interface ExpertiseOffering {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  iconName: string;
  display_order: number;
}

export interface ServiceFeature {
  title: string;
  description: string;
  slug: string;
  iconName: string;
  features: string[];
}

export interface Testimonial {
  id: number;
  author: string;
  role: string;
  company: string;
  content: string;
  avatarUrl?: string;
}

export interface NavItem {
  title: string;
  href: string;
  description?: string;
}
