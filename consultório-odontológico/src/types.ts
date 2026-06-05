/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Specialty {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Doctor {
  name: string;
  role: string;
  cro: string; // CRO is the Dental Register in Brazil (equivalent to CRM)
  bio: string;
  specialties: string[];
  photoUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'clinical' | 'aesthetic' | 'before-after';
  imageUrl: string;
}

export interface ChatMessage {
  id: string;
  sender: 'human' | 'ia';
  text: string;
  timestamp: Date;
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  message: string;
}
