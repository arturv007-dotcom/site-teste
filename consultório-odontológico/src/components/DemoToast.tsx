/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, X, MessageSquare, Phone, Mail } from 'lucide-react';

interface ToastData {
  type: 'whatsapp' | 'phone' | 'email' | 'generic';
  title: string;
  message: string;
}

export default function DemoToast() {
  const [toast, setToast] = useState<ToastData | null>(null);

  useEffect(() => {
    const handleShowToast = (event: Event) => {
      const customEvent = event as CustomEvent<{ type: 'whatsapp' | 'phone' | 'email' | 'generic' }>;
      const type = customEvent.detail?.type || 'generic';

      let title = 'Recurso de Exemplo';
      let message = 'Este site é um modelo demonstrativo. Este botão está inativo no momento.';

      if (type === 'whatsapp') {
        title = 'Canal de WhatsApp Simulado';
        message = 'No site oficial de produção do consultório, este clique abriria instantaneamente o aplicativo do WhatsApp do paciente, pré-preenchido com uma mensagem personalizada para agendamento rápido com a recepção.';
      } else if (type === 'phone') {
        title = 'Ligação de Voz de Exemplo';
        message = 'Em uma publicação real do consultório, esta ação ativaria o discador nativo do smartphone do paciente para ligar diretamente para a recepção da clínica.';
      } else if (type === 'email') {
        title = 'Interface de E-mail Demonstrativa';
        message = 'Numa versão real do consultório, este link abriria o gerenciador de e-mails padrão do usuário para enviar uma mensagem administrativa diretamente ao consultório.';
      }

      setToast({ type, title, message });
    };

    window.addEventListener('show-demo-toast', handleShowToast);
    return () => {
      window.removeEventListener('show-demo-toast', handleShowToast);
    };
  }, []);

  // Auto-hide toast after 7 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        setToast(null);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const getIcon = () => {
    if (!toast) return null;
    switch (toast.type) {
      case 'whatsapp':
        return <MessageSquare size={20} className="text-[#25d366]" />;
      case 'phone':
        return <Phone size={20} className="text-clinic-blue" />;
      case 'email':
        return <Mail size={20} className="text-gold" />;
      default:
        return <Info size={20} className="text-slate-500" />;
    }
  };

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-6 left-6 right-6 md:left-6 md:right-auto md:max-w-md z-50 bg-white border border-slate-100 rounded-2xl shadow-xl p-5 font-sans"
        >
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0">
              {getIcon()}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-slate-800 leading-snug flex items-center gap-2">
                <span>{toast.title}</span>
                <span className="bg-amber-50 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-100/50 uppercase tracking-wider font-mono shrink-0">
                  Site Exemplo
                </span>
              </h4>
              <p className="text-xs text-slate-550 mt-1 leading-relaxed font-sans">
                {toast.message}
              </p>
              <div className="mt-3 flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest font-sans">
                <Info size={12} className="text-gold shrink-0" />
                <span>Os botões foram desativados para preservação do site</span>
              </div>
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-50 transition-colors shrink-0"
              aria-label="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
