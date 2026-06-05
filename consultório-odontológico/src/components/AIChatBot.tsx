/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, Sparkles, AlertCircle, Phone, ArrowUpRight } from 'lucide-react';
import { CLINIC_CONTACT, BOT_KNOWLEDGE_BASE, CLINIC_DOCTOR } from '../data';
import { ChatMessage } from '../types';

export default function AIChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chatId, setChatId] = useState('');
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize chat details and session ID
  useEffect(() => {
    // Check if unique chat ID exists
    let existingId = localStorage.getItem('odontoelite_chat_id');
    if (!existingId) {
      existingId = 'client_' + Math.random().toString(36).substring(2, 11) + '_' + Date.now();
      localStorage.setItem('odontoelite_chat_id', existingId);
    }
    setChatId(existingId);

    // Initial greeting
    setMessages([
      {
        id: 'welcome',
        sender: 'ia',
        text: 'Olá! Sou a Sofia, assistente virtual da OdontoÉlite. 🦷✨ Estou aqui para esclarecer suas dúvidas sobre nossos tratamentos, localização, horários ou ajudar você a dar o primeiro passo para o agendamento de sua consulta. Como posso te ajudar hoje?',
        timestamp: new Date(),
      }
    ]);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsgText = inputValue.trim();
    setInputValue('');

    const newUserMessage: ChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'human',
      text: userMsgText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, newUserMessage]);
    setIsTyping(true);

    try {
      // POST request to the custom webhook specified
      const response = await fetch('https://memoken.com/webhook/artificial-inteligence/completion', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          human_message: userMsgText,
        }),
      });

      if (!response.ok) {
        throw new Error(`Webhook returned status: ${response.status}`);
      }

      const textResponse = await response.text();
      let finalResponseText = '';

      try {
        // Try to parse incoming JSON if webhook returns structured string
        const json = JSON.parse(textResponse);
        
        // Dynamic search for common text containers
        const lookForValue = (obj: any): any => {
          if (!obj) return null;
          if (typeof obj === 'string') return obj;
          if (Array.isArray(obj)) {
            for (const item of obj) {
              const res = lookForValue(item);
              if (res) return res;
            }
          }
          if (typeof obj === 'object') {
            // Check keys in order of likelihood
            const keys = ['output', 'response', 'completion', 'message', 'text', 'data', 'answer', 'content'];
            for (const k of keys) {
              if (obj[k]) {
                const res = lookForValue(obj[k]);
                if (res) return res;
              }
            }
            // Check any other key that has a string value
            for (const k of Object.keys(obj)) {
              if (typeof obj[k] === 'string' && obj[k].trim()) {
                return obj[k];
              }
            }
          }
          return null;
        };

        const resolvedText = lookForValue(json);
        finalResponseText = resolvedText || textResponse;
      } catch (parseError) {
        // If it's a raw string direct answer
        finalResponseText = textResponse;
      }

      // Secure cleanup to delete any unparsed JSON artifacts, trailing/leading brackets/quotes, and prefix labels
      let cleaned = finalResponseText.trim();
      let lastLength = 0;
      
      // Clean up recursively to strip outer wrapper nesting
      while (cleaned.length !== lastLength) {
        lastLength = cleaned.length;
        
        // Remove leading/trailing braces e.g., { ... }
        if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
          cleaned = cleaned.slice(1, -1).trim();
        }
        
        // Remove leading/trailing square brackets e.g., [ ... ]
        if (cleaned.startsWith('[') && cleaned.endsWith(']')) {
          cleaned = cleaned.slice(1, -1).trim();
        }
        
        // Remove leading/trailing quotes if matching
        if ((cleaned.startsWith('"') && cleaned.endsWith('"')) || (cleaned.startsWith("'") && cleaned.endsWith("'"))) {
          cleaned = cleaned.slice(1, -1).trim();
        }
        
        // Remove prefixes like "output": or output: or "message":
        const keyPrefixRegex = /^(?:["']?(?:output|response|completion|message|text|answer|content)["']?\s*:\s*)/i;
        if (keyPrefixRegex.test(cleaned)) {
          cleaned = cleaned.replace(keyPrefixRegex, '').trim();
        }
      }
      
      finalResponseText = cleaned || finalResponseText;

      // Safeguard against empty answers
      if (!finalResponseText.trim()) {
        throw new Error('Emply response received');
      }

      const newIAMessage: ChatMessage = {
        id: 'msg_ia_' + Date.now(),
        sender: 'ia',
        text: finalResponseText,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, newIAMessage]);

    } catch (error) {
      console.warn('AI Webhook error, triggering local fallback assistant:', error);
      
      // Smart local offline FAQ fallback inside the client to maintain high fidelity UX
      setTimeout(() => {
        let fallbackAnswer = 'Entendi! Para que eu possa te dar uma resposta ideal, posso te adiantar que a OdontoÉlite oferece Clínica Geral, Estética Dental (Facetas de porcelana), Implantes modernos, Clareamento e Ortodontia Digital (Invisalign). Gostaria de ver informações detalhadas sobre algum destes tratamentos bucais?';
        
        const textLower = userMsgText.toLowerCase();

        if (textLower.includes('preço') || textLower.includes('quanto custa') || textLower.includes('valor') || textLower.includes('orçamento') || textLower.includes('precos') || textLower.includes('valores')) {
          fallbackAnswer = 'O Conselho Federal de Odontologia proíbe a divulgação de preços específicos antes de uma avaliação clínica do paciente. No entanto, em um ambiente real, agendamos consultas de avaliação completas para estudar o seu caso! Se tiver dúvidas sobre os procedimentos (canal, siso, implante ou facetas), me pergunte aqui!';
        } else if (textLower.includes('onde') || textLower.includes('endereço') || textLower.includes('local') || textLower.includes('fica') || textLower.includes('bairro') || textLower.includes('rua') || textLower.includes('sp') || textLower.includes('endereço')) {
          fallbackAnswer = `O consultório OdontoÉlite neste site é uma simulação sofisticada de alto padrão. Nosso endereço modelo de exemplo é: ${CLINIC_CONTACT.address}.`;
        } else if (textLower.includes('horas') || textLower.includes('horário') || textLower.includes('sábado') || textLower.includes('funciona') || textLower.includes('aberto') || textLower.includes('horarios') || textLower.includes('funcionamento')) {
          fallbackAnswer = `Atendemos de forma totalmente flexível nos horários estabelecidos para este exemplo: ${CLINIC_CONTACT.hours}.`;
        } else if (textLower.includes('whatsapp') || textLower.includes('whats') || textLower.includes('contato') || textLower.includes('telefone') || textLower.includes('ligar') || textLower.includes('celular')) {
          fallbackAnswer = `Todos os canais de contato no topo e rodapé deste site de simulação foram ajustados para o modo demonstrativo e inofensivo. Em uma versão publicada de produção, você falaria direto com nossa equipe via telefone ${CLINIC_CONTACT.phone} ou WhatsApp.`;
        } else if (textLower.includes('dentista') || textLower.includes('responsável') || textLower.includes('médico') || textLower.includes('profissional') || textLower.includes('mariana') || textLower.includes('dra') || textLower.includes('doutora')) {
          fallbackAnswer = `Nossa responsável clínica de demonstração é a ${CLINIC_DOCTOR.name} (${CLINIC_DOCTOR.cro}). ${CLINIC_DOCTOR.bio}`;
        } else if (textLower.includes('canal') || textLower.includes('endodontia') || textLower.includes('endodôntico') || textLower.includes('endodontico')) {
          fallbackAnswer = `**Como funciona o Tratamento Endodôntico (Canal)?** 🦷🔍

O tratamento de canal é um procedimento altamente preciso que visa salvar um dente cuja polpa (a parte interna onde ficam os nervos e vasos sanguíneos) está inflamada ou infeccionada.

**O passo a passo é simples e indolor:**
1. **Anestesia Local:** O dente é completamente adormecido para que você não sinta absolutamente nada durante o processo (nosso consultório de exemplo preza pelo conforto total!).
2. **Acesso do Canal com Microscopia:** Uma modesta abertura é feita na coroa do dente. Utilizando tecnologia de microscopia clínica eletrônica de ponta, removemos minuciosamente a polpa infectada sem estressar os tecidos circundantes.
3. **Desinfecção Tridimensional:** Os pequenos canais internos são esterilizados com soluções de espectro amplo para erradicar bactérias de forma permanente.
4. **Obturação Tridimensional:** Selamos os canais limpos com um material flexível e biocompatível, impedindo infiltrações futures.
5. **Restauração de Volume:** O dente é finalizado com resina nanoparticulada estética ou uma capa protetora de porcelana cerâmica, reabilitando a porção mastigatória e o aspecto original.

Esqueça os tratamentos doloridos do passado! Atualmente, as tecnologias microscópicas tornam as intervenções ágeis, indolores e fáceis.`;
        } else if (textLower.includes('remoção dental') || textLower.includes('remoção') || textLower.includes('remocao') || textLower.includes('extração') || textLower.includes('extracao') || textLower.includes('extrair') || textLower.includes('remover dente') || textLower.includes('arrancar dente') || textLower.includes('extrair dente')) {
          fallbackAnswer = `**Como funciona uma Remoção Dental (Extração de Dentes)?** 🦷✨

A extração de um dente só é executada como o menor e último recurso na odontologia biológica — para dentes condenados a fraturas severas, infecções ósseas persistentes ou para abrir espaço em planos ortodônticos avançados.

**O passo a passo clínico simplificado:**
1. **Anestesia Local Avançada:** Bloqueamos completamente qualquer impulso doloroso na região para que você não sinta nada.
2. **Movimentos Focados Minimamente Invasivos:** Desconectamos suavemente o dente dos ligamentos ao redor. O dente é extraído com movimentações precisas que evitam forçar ou estressar as paredes de osso adjacentes.
3. **Sutura Macia:** Gengiva suturada com linhas finas que promovem uma cicatrização acelerada e sem dor.
4. **Instruções Pós-Operatórias:** Medicamos com analgésicos e anti-inflamatórios adequados, instruímos repouso de 24h a 48h com alimentação pastosa, gelada e uso contínuo de compressas frias para evitar qualquer desconforto.

*Lembrete Clínico:* Após a cicatrização total do alvéolo, recomenda-se planejar a reconstrução estética usando um **Implante Dentário** com pino de titânio para blindar e conservar o posicionamento ideal de sua dentição.`;
        } else if (textLower.includes('siso') || textLower.includes('sisos') || textLower.includes('juízo') || textLower.includes('juizo') || textLower.includes('terceiro molar')) {
          fallbackAnswer = `**Cirurgia de Remoção dos Sisos (Dente do Juízo)** 🦷🛡️

A extração dos dentes do siso é recomendada se eles estão mal posicionados, presos debaixo da gengiva (inclusos), impedindo a higienização ideal ou empurrando e danificando dentes saudáveis vizinhos.

**O passo a passo da cirurgia demonstrada:**
1. **Diagnóstico Panorâmico 3D:** Mapeamos tridimensionalmente a área de cirurgia por tomografia para verificar se as raízes do dente estão próximas a nervos importantes.
2. **Anestesia Focada:** Adormecemos a área de cirurgia profundamente. Em clínicas modernas de ponta, podemos aplicar também técnicas de sedação branda por óxido nitroso para garantir um procedimento 100% livre de ansiedade.
3. **Extração de Alta Sensibilidade (Odontosecção):** Se o siso estiver deitado ou abaixo da linha óssea, o dente é sutilmente segmentado em partes menores. Isso reduz drasticamente o atrito no osso, cortando o tempo da cirurgia pela metade e mantendo um pós-operatório muito mais leve!
4. **Suturas Confortáveis:** Pontos finificados e fáceis de cuidar ajudam no lacre térmico da gengiva.
5. **Recuperação Saudável:** Seguindo as orientações de repouso, mastigação macia rica em líquidos frios no primeiro triênio de dias e aplicação de gelo, a cura ocorre sem complicações.

Fazer essa avaliação preventivamente aos 16 a 22 anos é a melhor decisão — nesta idade as raízes do dente não terminaram de se formar, tornando toda a cicatrização muito mais veloz!`;
        } else if (textLower.includes('implante') || textLower.includes('implantes') || textLower.includes('perda') || textLower.includes('perdi')) {
          fallbackAnswer = `**Reabilitação Avançada com Implantes Dentários** 🔩✨

Os implantes funcionam como raízes artificiais feitas de titânio puro fixadas firmemente no osso para servir de âncora a dentes de porcelana extremamente bonitos e idênticos aos naturais.

**Vantagens do procedimento moderno:**
*   **Cirurgia Guiada por Computador (Sem Cortes):** Criamos guias acrílicas virtuais em softwares 3D. Fixamos o implante sem a necessidade de cortes amplos de bisturi nem pontos tradicionais, o que atenua inchaços pós-procedimento.
*   **Conceito de Carga Imediata:** Quando o paciente possui massa óssea ideal, instalamos a coroa cerâmica provisória em até 72 horas após a cirurgia para garantir que ele nunca fique sem sorrir!
*   **Fixação Vitalícia:** O titânio é biocompatível e se funde ao osso de forma permanente, retomando até 100% da sua força mastigatória.`;
        } else if (textLower.includes('clareamento') || textLower.includes('clarear') || textLower.includes('dente amarelo') || textLower.includes('clareador')) {
          fallbackAnswer = `**Clareamento Dental Moderno e Confortável** ⬜✨

Tratamento estético incrível para remover as pigmentações de anos assimiladas pelo esmalte, devolvendo a cor original iluminada aos seus dentes.

**Formatos de Aplicação Clínicos:**
1.  **Em Consultório (Laser e LED):** Gel de alta reatividade clareadora associada à luz fria de LED odontológico. Proporciona um sorriso visivelmente mais branco em sessões rápidas de 1 hora!
2.  **Caseiro Supervisionado:** Projetamos moldeiras flexíveis anatômicas com kits calibrados de gel para você usar confortavelmente em casa por duas a três semanas sob nossa guia constante.
3.  **Abordagem Combinada (Mista):** A junção recomendada para alcançar durabilidade recorde e o grau máximo de brancura do esmalte.

*Nota de segurança:* Nossas fórmulas incorporam ativos anti-sensibilidade e laserterapia reestruturadora nas gengivas, assegurando clareamento 100% indolor.`;
        } else if (textLower.includes('lente') || textLower.includes('lentes') || textLower.includes('faceta') || textLower.includes('facetas') || textLower.includes('resina') || textLower.includes('porcelana') || textLower.includes('estética') || textLower.includes('estetica')) {
          fallbackAnswer = `**Estética de Alto Padrão: Lentes de Contato e Facetas** 💎🦷

Técnicas de restauração refinada para corrigir colorações escuras, espaçamentos (diastemas), trincas ou mudar completamente a harmonia das proporções e texturas dos dentes:

*   **Lentes de Contato de Porcelana:** São finas películas cerâmicas de 0.2 a 0.5 mm altamente resistentes. Exigem um desgaste virtual do esmalte insignificante, são imunes a manchas de alimentos escuros (café/vinho) e possuem longevidade provada de 15 a 20 anos.
*   **Facetas de Resina Atóxica:** Criadas de maneira ágil, modeladas e polidas manualmente pelo profissional na própria cadeira em sessão única. Excelente estética imediata com investimento planejado.

Nossos especialistas planejam seu sorriso digitalmente respeitando suas formas faciais individuais, assegurando um visual esbelto, radiante e incrivelmente natural!`;
        } else if (textLower.includes('aparelho') || textLower.includes('ortodontia') || textLower.includes('invisalign') || textLower.includes('alinhador') || textLower.includes('dente torto')) {
          fallbackAnswer = `**Correção de Dentes com Alinhadores Invisalign** 📏🦷

A ortodontia moderna deixou no passado o incômodo constante dos bráquetes metálicos pontiagudos e borrachinhas amareladas:

*   **Invisalign (Alinhadores Transparentes):** Placas removíveis sequenciais confeccionadas digitalmente. Totalmente discretas — as pessoas só notarão seu uso se você contar! Retiráveis para limpar os dentes sem fio dental travado e para se alimentar com liberdade.
*   **Aparelhos Clínicos Estéticos:** Opções elegantes confeccionadas em Safira ou Porcelana que se mimetizam diretamente com a cor do seu esmalte bucal.`;
        } else if (textLower.includes('limpeza') || textLower.includes('tártaro') || textLower.includes('tartaro') || textLower.includes('profilaxia') || textLower.includes('gengiva') || textLower.includes('sangramento') || textLower.includes('sangrar') || textLower.includes('sensibilidade')) {
          fallbackAnswer = `**Profilaxia Odontológica (Limpeza de Prevenção)** 🦷💧

A higienização clínica deve ser realizada de 6 em 6 meses para imunizar seus dentes contra infiltrações de cáries profundas e resguardar a gengiva e ossos contra infecções.

**Nosso ritual preventivo:**
1.  **Ultrassom Cavitador:** Desintegra o tártaro acumulado sem forçar o esmalte.
2.  **Jato de Bicarbonato de Sódio:** Remove sujidades e pigmentos escuros que a escovação caseira não limpa.
3.  **Polimento das Coroas:** Alisa as faces dentárias para atrasar novas adesões de bactérias indesejadas, finalizado com flúor tópico profissional protetor.

Cuidar da higienização periódica é o principal segredo para conservar um hálito super agradável e dentes saudáveis por toda a vida!`;
        } else if (textLower.includes('agenda') || textLower.includes('marcar') || textLower.includes('consulta') || textLower.includes('agendamento')) {
          fallbackAnswer = 'Com certeza! No consultório oficial real de produção, você agendaria rapidamente pelo botão flutuante de WhatsApp ou preenchendo um formulário. Por ser uma demonstração de exemplo de portfólio deste site, todos os botões simulam esses agendamentos de forma divertida!';
        }

        const newFallbackMessage: ChatMessage = {
          id: 'msg_ia_fallback_' + Date.now(),
          sender: 'ia',
          text: fallbackAnswer,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, newFallbackMessage]);
      }, 1000);

    } finally {
      setIsTyping(false);
    }
  };

  const handleWhatsappShorten = () => {
    window.dispatchEvent(new CustomEvent('show-demo-toast', { detail: { type: 'whatsapp' } }));
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans flex flex-col items-end">
      
      {/* Expanded ChatWindow Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden w-[350px] sm:w-[380px] h-[520px] mb-4 flex flex-col"
          >
            {/* Header block */}
            <div className="bg-[#0f2942] p-5 text-white flex justify-between items-center relative font-sans">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-gold">
                    <Bot size={22} className="text-gold" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25d366] border-2 border-[#0f2942]"></span>
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-[#fcfdfd] text-base leading-none flex items-center gap-1.5">
                    Sofia Bot
                    <Sparkles size={11} className="text-gold animate-pulse" />
                  </h4>
                  <p className="text-[10px] text-slate-300 font-bold uppercase tracking-wider font-sans mt-1">Atendimento Virtual</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Chat Messages Log Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/60" ref={scrollRef}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'human' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm font-sans ${
                      msg.sender === 'human'
                        ? 'bg-clinic-blue text-white rounded-br-none font-semibold'
                        : 'bg-white border border-slate-100 text-slate-700 rounded-bl-none font-normal'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    <span className="block text-[9px] text-[#8e9ca8] font-mono mt-1 text-right">
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}

              {/* Typing indicator bubble */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 rounded-2xl rounded-bl-none px-4 py-3.5 shadow-sm max-w-[85%]">
                    <div className="flex gap-1.5 items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Fast WhatsApp direct card banner */}
            <div className="bg-slate-50 px-5 py-2.5 border-t border-b border-slate-100 flex justify-between items-center text-xs">
              <span className="text-slate-600 font-semibold font-sans flex items-center gap-1">
                Atendimento por pessoas no WhatsApp:
              </span>
              <button
                onClick={handleWhatsappShorten}
                className="text-[#25d366] hover:text-[#189a46] font-bold font-sans inline-flex items-center gap-0.5"
              >
                Ir para o WhatsApp <ArrowUpRight size={13} />
              </button>
            </div>

            {/* Form messaging input bar */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-slate-100 bg-white flex gap-2 items-center">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Pergunte sobre horários, tratamentos..."
                className="flex-1 bg-slate-50 outline-none rounded-xl px-4 py-3 text-sm text-slate-800 border border-slate-100 focus:border-clinic-blue focus:ring-2 focus:ring-clinic-blue/10 transition-all font-medium font-sans"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="w-11 h-11 bg-clinic-blue hover:bg-clinic-blue/90 text-white shrink-0 rounded-xl flex items-center justify-center transition-all shadow-md active:scale-95 disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating round launcher button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-clinic-blue text-white shadow-xl hover:shadow-2xl flex items-center justify-center relative cursor-pointer border border-white/5"
        aria-label="Toggle chat"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close-icon"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={24} />
            </motion.div>
          ) : (
            <motion.div
              key="open-icon"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare size={24} />
              {/* Online pulse bubble notification badge */}
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white animate-pulse"></span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

    </div>
  );
}
