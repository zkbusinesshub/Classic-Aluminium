/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Inquiry {
  id?: string;
  name: string;
  phone: string;
  email: string;
  projectType: string;
  address: string;
  budget: string;
  message: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'site-visit-scheduled' | 'completed' | 'archived';
  preferredDate?: string;
  preferredTime?: string;
  calendarEventId?: string;
  sheetSynced?: boolean;
}

export interface QuoteItem {
  description: string;
  width: string; // in feet/inches
  height: string; // in feet/inches
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface Quote {
  id: string;
  inquiryId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerAddress: string;
  date: string;
  items: QuoteItem[];
  totalAmount: number;
  discount: number;
  finalAmount: number;
  status: 'draft' | 'sent' | 'approved' | 'invoiced' | 'paid' | 'cancelled';
  notes: string;
  sheetSynced?: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  text: string;
  rating: number;
  image: string;
  date: string;
  approved: boolean;
}

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Office' | 'Hospital' | 'Hotel' | 'Restaurant' | 'Showroom' | 'Industrial' | 'School' | 'Shopping Mall';
  description: string;
  images: string[];
  completionDate: string;
  location: string;
  status: 'completed' | 'in-progress';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'pricing' | 'process' | 'technical' | 'general';
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
  benefits: string[];
  category: 'windows-doors' | 'partitions-cabins' | 'glazing-cladding' | 'kitchens-wardrobes' | 'other';
}
