/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_GALLERY } from '../data';
import { Expand, Sparkles } from 'lucide-react';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'clinical' | 'aesthetic'>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = [
    { label: 'Todos os Registros', value: 'all' as const },
    { label: 'Tratamentos & Estética', value: 'aesthetic' as const },
    { label: 'Estrutura & Tecnologia', value: 'clinical' as const },
  ];

  const filteredItems = CLINIC_GALLERY.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="galeria" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-gold font-sans font-bold text-xs uppercase tracking-[0.2em] block mb-3">
              Galeria de Excelência
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-semibold tracking-tight text-slate-800">
              Nossa Estrutura & Resultados
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-3"></div>
          </div>

          {/* Dynamic Filter Buttons */}
          <div className="flex flex-wrap gap-2.5 font-sans">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === cat.value
                    ? 'bg-clinic-blue text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-clinic-blue border border-slate-250/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid (with Layout Animation) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-100 bg-slate-50 aspect-[4/3] cursor-pointer"
                onClick={() => setSelectedImage(item.imageUrl)}
              >
                {/* Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Overlay Accent */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex justify-between items-center text-white">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-[0.15em] text-gold block mb-1 font-sans">
                        {item.category === 'clinical' ? 'Tecnologia & Clínica' : 'Estética de Resultados'}
                      </span>
                      <h4 className="font-serif font-semibold text-base sm:text-lg leading-tight text-white">
                        {item.title}
                      </h4>
                    </div>
                    {/* Expand icon wrapper */}
                    <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                      <Expand size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Warning Badge for confidentiality in Brazil */}
        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-sans font-medium">
            <Sparkles size={12} className="text-gold" />
            <span>Fotos meramente ilustrativas da estrutura clínica e dos tratamentos estéticos. Respeitamos as diretrizes éticas do CFO.</span>
          </p>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <button
                className="absolute top-6 right-6 text-white hover:text-slate-200 text-sm font-semibold flex items-center gap-2 cursor-pointer bg-white/10 px-4 py-2 rounded-full border border-white/10"
                onClick={() => setSelectedImage(null)}
              >
                Fechar [ESC]
              </button>
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="max-w-4xl max-h-[85vh] w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={selectedImage}
                  alt="Ampliado"
                  className="rounded-xl w-full h-full max-h-[80vh] object-contain mx-auto shadow-2xl border border-white/5"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
