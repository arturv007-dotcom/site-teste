/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CLINIC_TESTIMONIALS } from '../data';
import { Star, MessageSquareQuote } from 'lucide-react';

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-b from-slate-50 to-[#fafbfc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-sans font-bold text-xs uppercase tracking-[0.2em] block mb-3">
            Histórias Reais de Pacientes
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-800 mb-4">
            A Satisfação de Sorrir com Confiança
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4"></div>
          <p className="text-slate-500 text-base font-sans mt-3">
            O cuidado humanizado e a tecnologia fazem a diferença na vida dos nossos pacientes. Veja alguns relatos:
          </p>
        </div>

        {/* Testimonials Grid Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8"
        >
          {CLINIC_TESTIMONIALS.map((test) => (
            <motion.div
              key={test.id}
              variants={cardVariants}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm relative flex flex-col justify-between group overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Giant Serif Quote in Background */}
              <div className="absolute top-6 right-6 text-gold/15 select-none pointer-events-none group-hover:scale-110 transition-transform duration-300">
                <MessageSquareQuote size={56} />
              </div>

              {/* Main review content */}
              <div className="relative">
                {/* 5-Star rating */}
                <div className="flex gap-1 mb-5">
                  {[...Array(test.rating)].map((_, idx) => (
                    <Star key={idx} size={14} className="fill-gold text-gold" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-slate-600 italic font-sans text-sm sm:text-[14.5px] leading-relaxed mb-6">
                  "{test.text}"
                </p>
              </div>

              {/* Patient profile signature */}
              <div className="pt-6 border-t border-slate-100/85 flex items-center gap-3 mt-auto">
                {/* Static Placeholder Elegant Initials Circular Badge */}
                <div className="w-10 h-10 rounded-full bg-slate-50 text-clinic-blue flex items-center justify-center font-bold text-xs tracking-wider font-sans shrink-0 border border-slate-100 shadow-inner">
                  {test.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div className="font-sans">
                  <h4 className="font-serif font-semibold text-slate-800 text-sm leading-tight">
                    {test.name}
                  </h4>
                  <p className="text-xs font-semibold text-slate-400 mt-0.5 uppercase tracking-wide">
                    {test.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Client trust logo strip */}
        <div className="mt-16 pt-12 border-t border-slate-200/50 flex flex-wrap justify-center items-center gap-8 md:gap-16 text-slate-500 font-sans tracking-wider text-xs font-bold uppercase">
          <span className="flex items-center gap-1.5"><span className="text-gold">★</span> Google Avaliações 5.0</span>
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block"></div>
          <span>✔ CFO Regulamentado</span>
          <div className="w-1.5 h-1.5 bg-slate-200 rounded-full hidden sm:block"></div>
          <span className="text-clinic-blue">✨ Invisalign Doctor</span>
        </div>

      </div>
    </section>
  );
}
