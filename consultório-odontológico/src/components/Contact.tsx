/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CLINIC_CONTACT } from '../data';
import { MapPin, Phone, Clock, Mail, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';

export default function Contact() {
  const handleWhatsappQuickContact = (messageType?: string) => {
    window.dispatchEvent(new CustomEvent('show-demo-toast', { detail: { type: 'whatsapp' } }));
  };

  const handlePhoneCall = () => {
    window.dispatchEvent(new CustomEvent('show-demo-toast', { detail: { type: 'phone' } }));
  };

  return (
    <section id="contato" className="py-20 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-sans font-bold text-xs uppercase tracking-[0.2em] block mb-3">
            Atendimento Exclusivo
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-800 mb-4">
            Agende Sua Consulta em Minutos
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4"></div>
          <p className="text-slate-500 text-base font-sans mt-3">
            Escolha o canal de atendimento de sua preferência. Nossa equipe está de prontidão para agendar seu horário com total comodidade.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Column 1: Contact Information Sidebar Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0f2942] to-clinic-blue text-white rounded-3xl p-8 sm:p-10 shadow-lg flex flex-col justify-between relative overflow-hidden">
            
            {/* Background absolute abstract decor circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-xl -ml-24 -mb-24"></div>

            <div className="relative">
              <h3 className="font-serif font-semibold text-2xl mb-8 tracking-tight text-white">
                Informações do Consultório
              </h3>

              {/* Information Row Items */}
              <div className="space-y-8">
                {/* Location */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-300">Localização</h4>
                    <p className="text-sm font-medium text-slate-100 mt-1.5 leading-relaxed font-sans">{CLINIC_CONTACT.address}</p>
                  </div>
                </div>

                {/* Telephone & Email */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <Phone size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-300">Telefones e E-mail</h4>
                    <p className="text-sm font-medium text-slate-100 mt-1.5 font-sans">{CLINIC_CONTACT.phone}</p>
                    <p className="text-sm font-medium text-slate-100 mt-0.5 font-sans">{CLINIC_CONTACT.email}</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                    <Clock size={20} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-slate-300">Horário de Funcionamento</h4>
                    <p className="text-sm font-medium text-slate-100 mt-1.5 leading-relaxed font-sans">{CLINIC_CONTACT.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick trust badge */}
            <div className="mt-12 pt-6 border-t border-white/10 relative">
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider text-gold uppercase">
                <ShieldCheck size={14} />
                <span>Atendimento Seguro e Regulamentado</span>
              </div>
            </div>
          </div>

          {/* Column 2: Exclusive Booking Channels */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            
            {/* WhatsApp Premium Card */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#25d366] animate-pulse"></span>
                  <span className="text-[10px] font-bold text-[#25d366] uppercase tracking-[0.15em] font-sans">Canal Principal</span>
                </div>
                <h3 className="font-serif font-semibold text-lg sm:text-xl text-slate-800 mb-2">
                  Agendar Online via WhatsApp
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-lg">
                  Fale com a nossa assessoria de atendimento personalizado. Agende sua consulta ou tire dúvidas instantaneamente com nossa equipe humanizada.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-slate-400 font-sans">
                  <Sparkles size={12} className="text-gold" />
                  <span>Tempo de resposta médio: <strong className="text-slate-600">atendimento em 5 minutos</strong></span>
                </div>
              </div>
              <button
                onClick={() => handleWhatsappQuickContact('agendar')}
                className="bg-[#25d366] hover:bg-[#20ba56] text-white shrink-0 font-sans font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-full transition-all flex items-center gap-2.5 shadow-md active:scale-98 cursor-pointer w-full sm:w-auto justify-center"
              >
                <MessageCircle size={18} />
                <span>Agendar Agora</span>
              </button>
            </motion.div>

            {/* Telephone Call Card */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
            >
              <div className="flex-1">
                <span className="text-[10px] font-bold text-clinic-blue uppercase tracking-[0.15em] font-sans block mb-3">Linha Direta</span>
                <h3 className="font-serif font-semibold text-lg sm:text-xl text-slate-800 mb-2">
                  Atendimento por Chamada de Voz
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-lg">
                  Se prefere tirar dúvidas de forma detalhada e agendar por voz, conte com o nosso suporte telefônico dedicado de segunda a sábado.
                </p>
              </div>
              <button
                onClick={handlePhoneCall}
                className="bg-clinic-blue hover:bg-clinic-blue/90 text-white shrink-0 font-sans font-bold text-xs uppercase tracking-wider px-6 py-4 rounded-full transition-all flex items-center gap-2.5 shadow-md active:scale-98 cursor-pointer w-full sm:w-auto justify-center"
              >
                <Phone size={16} />
                <span>Ligar para Nós</span>
              </button>
            </motion.div>

            {/* Email Support Card */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6"
            >
              <div className="flex-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.15em] font-sans block mb-3">Atendimento Administrativo</span>
                <h3 className="font-serif font-semibold text-base text-slate-800 mb-1">
                  Dúvidas Comerciais ou Parcerias
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-normal">
                  Para propostas comerciais, currículos ou convênios médicos, envie um e-mail para nossa administração.
                </p>
              </div>
              <a
                href={`mailto:${CLINIC_CONTACT.email}`}
                onClick={(e) => {
                  e.preventDefault();
                  window.dispatchEvent(new CustomEvent('show-demo-toast', { detail: { type: 'email' } }));
                }}
                className="bg-white hover:bg-slate-100 text-slate-600 border border-slate-200 shrink-0 font-sans font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition-all flex items-center gap-2 w-full sm:w-auto justify-center cursor-pointer"
              >
                <Mail size={14} />
                <span>Enviar E-mail</span>
              </a>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
