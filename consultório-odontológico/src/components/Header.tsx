/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CLINIC_CONTACT } from '../data';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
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

  const navItems = [
    { label: 'Início', id: 'hero' },
    { label: 'Sobre Nós', id: 'sobre' },
    { label: 'Especialidades', id: 'especialidades' },
    { label: 'Resultados', id: 'galeria' },
    { label: 'Depoimentos', id: 'depoimentos' },
    { label: 'Contato', id: 'contato' },
  ];

  return (
    <>
      {/* Top emergency bar */}
      <div className="bg-[#0f2942] text-[#f0f7ff] text-xs py-2 px-4 flex justify-between items-center z-50 relative border-b border-white/5">
        <div className="max-w-7xl mx-auto w-full flex justify-between items-center">
          <div className="flex items-center gap-2 font-sans font-medium text-slate-300">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse"></span>
            <span>Atendimento Personalizado e Humanizado</span>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href={`tel:${CLINIC_CONTACT.phone}`} 
              onClick={(e) => {
                e.preventDefault();
                window.dispatchEvent(new CustomEvent('show-demo-toast', { detail: { type: 'phone' } }));
              }}
              className="flex items-center gap-1 hover:text-gold transition-colors font-sans"
            >
              <Phone size={12} className="text-gold" />
              <span>{CLINIC_CONTACT.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 w-full ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
            : 'bg-white py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('hero');
              }}
              className="flex items-center gap-2 group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-clinic-blue flex items-center justify-center shadow-md group-hover:scale-105 transition-transform shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <span className="font-sans font-bold tracking-tight text-xl text-slate-800 flex items-center gap-1">
                  Odonto<span className="text-clinic-blue">Élite</span>
                </span>
                <span className="text-[10px] block uppercase tracking-wider text-gold font-bold -mt-1 font-sans">
                  Excelência Oral
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-slate-600 hover:text-clinic-blue font-sans font-semibold text-sm transition-colors relative py-1 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={() => scrollToSection('contato')}
                className="bg-clinic-blue hover:bg-clinic-blue/90 text-white font-sans font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all shadow-md active:scale-98 flex items-center gap-2 cursor-pointer"
              >
                <Calendar size={13} />
                <span>Agendar Consulta</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-slate-700 hover:text-clinic-blue p-1.5 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (with Framer Motion) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed z-35 inset-x-0 bg-white/98 backdrop-blur-lg shadow-lg border-b border-slate-100 py-6 px-4"
            style={{ top: '110px' }} // Height under header
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-2 px-4 hover:bg-slate-50 text-slate-700 hover:text-clinic-blue rounded-lg font-sans font-medium transition-all cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              <div className="h-px bg-slate-100 my-2"></div>
              <button
                onClick={() => scrollToSection('contato')}
                className="w-full bg-clinic-blue hover:bg-clinic-blue/90 text-white font-sans font-bold py-3.5 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Calendar size={16} />
                <span>Agendar Consulta</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
