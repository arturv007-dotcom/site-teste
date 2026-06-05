/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Check, Award, GraduationCap, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_DOCTOR } from '../data';

export default function AboutUs() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Elegant Image Container with decorative frames */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            {/* Background elements */}
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-tr from-slate-100 to-slate-50 rounded-3xl -z-10 animate-pulse"></div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 rounded-full -z-10"></div>
            
            {/* Main Doctor image */}
            <div className="rounded-2xl border-4 border-white shadow-xl overflow-hidden aspect-[4/5] bg-slate-50 relative group">
              <img
                src={CLINIC_DOCTOR.photoUrl}
                alt={CLINIC_DOCTOR.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <span className="text-white text-xs font-mono tracking-wider font-semibold uppercase">{CLINIC_DOCTOR.cro}</span>
              </div>
            </div>

            {/* Quick Experience Badge */}
            <div className="absolute bottom-6 -right-2 sm:-right-6 bg-white shadow-lg p-4 rounded-xl border border-slate-100 max-w-[200px] flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-clinic-blue/10 flex items-center justify-center text-clinic-blue shrink-0">
                <Award size={20} />
              </div>
              <div className="font-sans">
                <p className="font-bold text-lg text-slate-800 leading-tight">15+ Anos</p>
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-widest leading-none mt-1">De Atuação</p>
              </div>
            </div>
          </motion.div>

          {/* Texts & Credentials Content container */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7"
          >
            {/* Header section name */}
            <span className="text-gold font-sans font-bold text-xs uppercase tracking-[0.2em] block mb-3">Sobre a Profissional</span>
            
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-800 mb-6">
              Excelência e Cuidado <br />
              <span className="text-clinic-blue italic font-semibold">por trás de cada sorriso</span>
            </h2>

            <p className="text-slate-600 leading-relaxed text-base sm:text-lg mb-6 font-normal">
              {CLINIC_DOCTOR.bio}
            </p>

            <p className="text-slate-500 mb-8 leading-relaxed text-sm sm:text-base">
              Nossa filosofia é baseada na <strong>Odontologia Humanizada</strong>: um compromisso em entender as suas necessidades e medos, acolhendo você em um ambiente livre de estresse. Investimos continuamente em tecnologias de ponta para proporcionar diagnósticos de altíssima precisão e tratamentos minimamente invasivos, focados no máximo conforto.
            </p>

            {/* Doctor Credentials Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 font-sans">
              {CLINIC_DOCTOR.specialties.map((spec, index) => (
                <div key={index} className="flex gap-2.5 items-start">
                  <div className="w-5 h-5 rounded-full bg-gold/10 text-gold flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                    <Check size={11} strokeWidth={3} />
                  </div>
                  <span className="text-slate-700 font-sans font-semibold text-sm sm:text-[14px]">{spec}</span>
                </div>
              ))}
            </div>

            {/* Scientific Credentials Footer badge */}
            <div className="flex flex-wrap gap-4 items-center pt-6 border-t border-slate-100 font-sans">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 tracking-wider">
                <GraduationCap className="text-clinic-blue" size={16} />
                <span>MESTRADO E ESPECIALIZAÇÃO DE EXCELÊNCIA</span>
              </div>
              <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 tracking-wider">
                <HeartHandshake className="text-clinic-blue" size={16} />
                <span>MEMBRO DE ENTIDADES ODONTOLÓGICAS</span>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
