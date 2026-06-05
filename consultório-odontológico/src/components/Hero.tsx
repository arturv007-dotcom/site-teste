/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, Sparkles, CheckCircle, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_ASSETS } from '../data';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contato');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const scrollToSpecialties = () => {
    const element = document.getElementById('especialidades');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative md:min-h-[85vh] flex items-center overflow-hidden bg-[#fafbfc]">
      {/* Background Image with elegant overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_ASSETS.bgImage}
          alt="Consultório Odontológico Moderno"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
        />
        {/* Modern clean light-blue/white gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/40 lg:from-white lg:via-white/90 lg:to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent md:hidden"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 w-full">
        <div className="max-w-2xl">
          {/* Tag badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gold/10 text-gold font-sans font-bold text-xs px-4 py-2 rounded-full mb-6 border border-gold/15 shadow-sm uppercase tracking-[0.15em]"
          >
            <Sparkles size={12} className="text-gold" />
            <span>Odontologia de Alta Performance</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold text-slate-800 leading-[1.15] mb-6"
          >
            Seu Sorriso em <br />
            <span className="text-clinic-blue italic font-semibold relative inline-block">
              Boas Mãos
              <span className="absolute -bottom-1.5 left-0 w-full h-[4px] bg-gold/30 rounded-full"></span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl mb-10 font-sans"
          >
            {HERO_ASSETS.subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center mb-12"
          >
            <button
              onClick={scrollToContact}
              className="bg-clinic-blue hover:bg-clinic-blue/90 text-white font-sans font-bold text-sm uppercase tracking-wider px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl active:scale-98 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <span>Agendar Consulta</span>
              <ArrowRight size={18} />
            </button>
            <button
              onClick={scrollToSpecialties}
              className="bg-white hover:bg-slate-50 text-slate-700 hover:text-clinic-blue font-sans font-semibold text-sm px-8 py-4 rounded-full transition-all border border-slate-200 flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <span>Nossas Especialidades</span>
            </button>
          </motion.div>

          {/* Quick authority badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200/60 max-w-lg"
          >
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-slate-800">15+</span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mt-1 font-sans">Anos de Experiência</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-slate-800">5k+</span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mt-1 font-sans">Sorrisos Renovados</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-gold flex items-center gap-1 font-sans">
                4.9<span className="text-gold">★</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mt-1 font-sans">Avaliações Google</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
