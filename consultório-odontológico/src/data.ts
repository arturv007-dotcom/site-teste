/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Specialty, Doctor, Testimonial, GalleryItem } from './types';

export const HERO_ASSETS = {
  bgImage: '/src/assets/images/hero_clinic_bg_1780539701178.png',
  title: 'Seu Sorriso em Boas Mãos',
  subtitle: 'Atendimento odontológico verdadeiramente humanizado, unindo tecnologia de ponta, conforto absoluto e excelência clínica para transformar a sua saúde bucal.',
};

export const CLINIC_DOCTOR: Doctor = {
  name: 'Dra. Mariana Vasconcelos',
  role: 'Diretora Clínica & Cirurgiã-Dentista',
  cro: 'CRO-SP 00.000 (Fictício)',
  bio: 'Graduada por uma universidade de prestígio, com especialização em Odontologia Estética e Reabilitação Oral de alta performance. Com grande experiência em atendimento humanizado, a Dra. Mariana é uma profissional fictícia criada para fins de exemplo e demonstração profissional deste site.',
  specialties: [
    'Estética Dental e Facetas de Porcelana',
    'Implantodontia e Reabilitação Oral',
    'Harmonização Orofacial',
    'Procedimentos Minimamente Invasivos',
  ],
  photoUrl: '/src/assets/images/dentist_profile_1780539715954.png',
};

export const CLINIC_SPECIALTIES: Specialty[] = [
  {
    id: 'clinica-geral',
    title: 'Clínica Geral',
    description: 'Prevenção, check-up digital, limpezas ultra-sônicas profundas e restaurações estéticas para manter seu sorriso saudável todos os dias.',
    iconName: 'Activity',
  },
  {
    id: 'ortodontia',
    title: 'Ortodontia',
    description: 'Aparelhos invisíveis (Invisalign) e dentes alinhados com correção rápida, confortável e totalmente personalizada para você.',
    iconName: 'Sparkles',
  },
  {
    id: 'implantes',
    title: 'Implantes Dentários',
    description: 'Recuperação funcional e estética de dentes ausentes com técnicas modernas guiadas por computador e carga rápida.',
    iconName: 'Shield',
  },
  {
    id: 'estetica-dental',
    title: 'Estética Dental',
    description: 'Transformação sutil ou completa com lentes de contato de porcelana, facetas de resina e fechamento de diastemas.',
    iconName: 'Heart',
  },
  {
    id: 'clareamento',
    title: 'Clareamento Dental',
    description: 'Opções a laser de última geração no consultório ou kits personalizados de alta eficácia para usar em casa.',
    iconName: 'Sun',
  },
  {
    id: 'endodontia',
    title: 'Endodontia (Canal)',
    description: 'Tratamentos de canal realizados com microscopia clínica, garantindo procedimentos ágeis, indolores e altamente precisos.',
    iconName: 'Eye',
  },
];

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'result-1',
    title: 'Nosso Consultório Principal',
    category: 'clinical',
    imageUrl: '/src/assets/images/hero_clinic_bg_1780539701178.png',
  },
  {
    id: 'result-2',
    title: 'Harmonia e Estética Orofacial',
    category: 'aesthetic',
    imageUrl: '/src/assets/images/gallery_smile_1780539733831.png',
  },
  {
    id: 'result-3',
    title: 'Recepção e Sala de Espera Aconchegante',
    category: 'clinical',
    imageUrl: '/src/assets/images/gallery_waiting_room_1780539749353.png',
  },
  {
    id: 'result-4',
    title: 'Lentes de Contato Odontológicas',
    category: 'aesthetic',
    imageUrl: '/src/assets/images/gallery_veneers_1780542371833.png',
  },
  {
    id: 'result-5',
    title: 'Tecnologia Avançada de Estúdio',
    category: 'clinical',
    imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'result-6',
    title: 'Resultados de Clareamento e Brilho',
    category: 'aesthetic',
    imageUrl: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800',
  },
];

export const CLINIC_TESTIMONIALS: Testimonial[] = [
  {
    id: 'dep-1',
    name: 'Carolina Mendes de Souza',
    role: 'Professora e Mãe',
    text: 'A Dra. Mariana e sua equipe são simplesmente espetaculares. Eu tinha muito de medo de dentista, mas o atendimento humanizado e o cuidado em me deixar confortável me surpreenderam. Fiz implantes e o resultado ficou super natural!',
    rating: 5,
  },
  {
    id: 'dep-2',
    name: 'Roberto Alencar',
    role: 'Empresário',
    text: 'Ambiente extremamente moderno e acolhedor. Fiz o tratamento com lentes de contato de porcelana e recomendo de olhos fechados. O nível de detalhes, a tecnologia de escaneamento e a precisão do trabalho são de outro mundo.',
    rating: 5,
  },
  {
    id: 'dep-3',
    name: 'Mariana Guedes',
    role: 'Arquiteta',
    text: 'Consultório odontológico de alto padrão. Desde a recepção até a consulta final, me senti cuidada. O clareamento dental que fiz não causou sensibilidade alguma, graças às técnicas modernas que eles utilizam. Nota 10!',
    rating: 5,
  },
];

export const CLINIC_CONTACT = {
  address: 'Av. Paulista, 1000 - Cj. 101 - Bela Vista, São Paulo - SP (Endereço Fictício de Exemplo)',
  phone: '(11) 5555-0199 (Apenas Exemplo)',
  whatsapp: '00000000000', // disabled / simulated value
  hours: 'Segunda a Sexta: 08h às 19h | Sábado: 08h às 12h',
  email: 'contato@exemploclinica.com.br',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  linkedin: 'https://linkedin.com',
};

// FAQ data for the AI chatbot to consult / use as a fallback system prompt
export const BOT_KNOWLEDGE_BASE = `
Você é a Assistente Virtual da OdontoÉlite, um consultório odontológico demonstrativo para fins de exemplo de site.
Seu objetivo é ser acolhedora, profissional e prestativa. Você auxilia os visitantes com informações sobre especialidades, localização fictícia e atendimento demonstrativo.

Informações Gerais da OdontoÉlite (FICTÍCIAS para demonstração do site):
- Endereço Fictício: ${CLINIC_CONTACT.address}
- Telefone Fictício: ${CLINIC_CONTACT.phone}
- WhatsApp Fictício: (11) 5555-0199 (Inativo / Apenas exemplo)
- Horário de Funcionamento: ${CLINIC_CONTACT.hours}
- Corpo Clínico Principal Fictício: Dra. Mariana Vasconcelos (CRO-SP 00.000 Fictício), especialista em reabilitação oral e estética.

Especialidades Oferecidas:
1. Clínica Geral (limpeza ultrassônica, check-up, restaurações estéticas).
2. Ortodontia (Invisalign - alinhadores invisíveis, aparelhos convencionais).
3. Implantes Dentários (técnicas rápidas, cirurgia guiada livre de cortes).
4. Estética Dental (lentes de contato de porcelana, faceta de resina).
5. Clareamento Dental (clareamento no consultório a laser e caseiro personalizado).
6. Endodontia (Tratamento de Canal com microscópio, rápido, preciso e sem dor).

Diretrizes de Atendimento:
1. Comece de forma amigável e prestativa: "Olá, sou a assistente virtual da OdontoÉlite (versão demonstrativa). Como posso te ajudar hoje?"
2. Esclareça de forma sutil se perguntarem, que este site é um modelo demonstrativo de exemplo profissional.
3. Se o usuário quiser agendar uma consulta, encoraje-o de que no site real o botão de WhatsApp enviaria uma mensagem instantânea para a equipe real. O botão neste exemplo é apenas demonstrativo.
`;
