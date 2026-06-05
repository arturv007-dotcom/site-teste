/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CLINIC_CONTACT, CLINIC_DOCTOR } from '../data';
import { Instagram, Facebook, Linkedin, Heart } from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: <Instagram size={18} />, label: 'Instagram', url: CLINIC_CONTACT.instagram },
    { icon: <Facebook size={18} />, label: 'Facebook', url: CLINIC_CONTACT.facebook },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', url: CLINIC_CONTACT.linkedin },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1b2a] text-[#a5c0d6] border-t border-[#162d40]/60 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row: logo & socials */}
        <div className="flex flex-col md:flex-row justify-between items-center pb-8 border-b border-[#162d40]/60 gap-6">
          
          {/* Logo brand */}
          <div className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-clinic-blue flex items-center justify-center shrink-0 shadow-md">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-white flex items-center gap-1 text-base">
                Odonto<span className="text-clinic-blue">Élite</span>
              </span>
              <span className="text-[9px] block uppercase tracking-wider text-gold font-bold -mt-1 font-sans">
                Cuidado com você
              </span>
            </div>
          </div>

          {/* Social Icons circle lists */}
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-clinic-blue hover:text-white flex items-center justify-center transition-colors shadow-sm"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Central columns grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 py-10 text-xs sm:text-sm font-medium leading-relaxed font-sans">
          
          {/* Address card column */}
          <div>
            <h5 className="font-serif font-semibold text-gold uppercase tracking-wider mb-4 text-xs sm:text-xs">Onde Estamos</h5>
            <p className="text-[#89a8c2] leading-relaxed select-all">
              {CLINIC_CONTACT.address}
            </p>
          </div>

          {/* Schedule column */}
          <div>
            <h5 className="font-serif font-semibold text-gold uppercase tracking-wider mb-4 text-xs sm:text-xs">Horário de Atendimento</h5>
            <p className="text-[#89a8c2] leading-relaxed">
              {CLINIC_CONTACT.hours}
            </p>
          </div>

          {/* Regs/CRO and contacts column */}
          <div>
            <h5 className="font-serif font-semibold text-gold uppercase tracking-wider mb-4 text-xs sm:text-xs">Informações Técnicas</h5>
            <p className="text-[#89a8c2] leading-relaxed">
              {CLINIC_DOCTOR.name} - Responsável Técnica<br />
              {CLINIC_DOCTOR.cro} | Clínica OdontoÉlite Ltda.<br />
              EPAO 5649-8
            </p>
          </div>

        </div>

        {/* Bottom footer row: Copyright details */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-[#162d40]/60 gap-4 text-[11px] text-[#6d8fa9] font-medium font-mono">
          <p>© {currentYear} OdontoÉlite. Todos os direitos reservados.</p>
          <p className="flex items-center gap-1.5 justify-center">
            <span>Desenvolvido com</span>
            <Heart size={10} className="text-red-500 fill-current" />
            <span>e focado em saúde.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
