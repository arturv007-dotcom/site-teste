/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CLINIC_SPECIALTIES } from '../data';
import LucideIcon from './LucideIcon';

export default function Specialties() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="especialidades" className="py-20 bg-gradient-to-b from-[#fafbfc] to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title Container */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold font-sans font-bold text-xs uppercase tracking-[0.2em] block mb-3">
            Nossos Serviços Integrados
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-800 mb-4">
            Especialidades Odontológicas de Alta Performance
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4"></div>
          <p className="text-slate-500 text-base font-sans mt-3">
            Equipamentos de última geração e profissionais focados na sua saúde, estética e bem-estar em um só local.
          </p>
        </div>

        {/* Grid layout for cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {CLINIC_SPECIALTIES.map((spec) => (
            <motion.div
              key={spec.id}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden group cursor-pointer"
            >
              {/* Subtle top color bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-gold to-clinic-blue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>

              {/* Icon Container with visual accents */}
              <div className="w-14 h-14 rounded-2xl bg-slate-50 text-clinic-blue flex items-center justify-center mb-6 group-hover:bg-clinic-blue group-hover:text-white transition-colors duration-300 border border-slate-100 shadow-inner">
                <LucideIcon name={spec.iconName} size={24} />
              </div>

              {/* Title */}
              <h3 className="font-serif font-semibold text-lg sm:text-xl text-slate-800 mb-3 group-hover:text-clinic-blue transition-colors">
                {spec.title}
              </h3>

              {/* Description */}
              <p className="text-slate-500 leading-relaxed text-sm sm:text-[14.5px] font-sans font-normal">
                {spec.description}
              </p>

              {/* Learn more/Agendar indicator */}
              <div className="mt-8 flex items-center gap-1.5 text-xs font-bold text-clinic-blue uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-sans">
                <span>Agendar Especialidade</span>
                <span className="text-gold font-bold">&#8594;</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
