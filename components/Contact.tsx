import React, { useState } from 'react';
import { Mail, Phone, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const Contact: React.FC = () => {
  const [activeButton, setActiveButton] = useState<'whatsapp' | 'email' | null>(null);

  const handleInteraction = (e: React.MouseEvent<HTMLAnchorElement>, type: 'whatsapp' | 'email') => {
    // Se o botão clicado NÃO for o ativo, prevenimos o link e apenas expandimos
    if (activeButton !== type) {
      e.preventDefault();
      setActiveButton(type);
    }
    // Se já estiver ativo (expandido), o link funciona normalmente
  };

  return (
    <section id="contact" className="py-10 md:py-20 px-6 bg-[#080808] text-white relative overflow-hidden flex flex-col justify-center">
      {/* Abstract Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent to-[#050505]/90 pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-2xl mx-auto relative z-10 w-full">
        <Reveal variant="scale" width="100%">
          <div className="flex flex-col items-center text-center mb-10">
             <h3 className="text-4xl md:text-5xl font-bold font-sans leading-tight text-brand-accent">
              Seu concorrente já está online, <br className="hidden md:block"/> mas e você?
            </h3>
          </div>
        </Reveal>

        {/* Container dos Botões */}
        <div className="flex flex-col gap-5 w-full mt-4">
          
          {/* Botão WhatsApp - Alinhado à Esquerda (Inicialmente 60%) */}
          {/* Gradiente: Lima -> Branco */}
          <Reveal variant="left" delay={200} width="100%">
            <div className="flex w-full justify-start">
              <a 
                href="https://wa.me/5587981126323"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => handleInteraction(e, 'whatsapp')}
                className={`
                  group flex items-center justify-between px-3 py-4 rounded-xl
                  font-bold text-lg text-black
                  transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                  overflow-hidden
                  bg-gradient-to-r from-[#C6FF33] to-[#FFFFFF]
                  ${activeButton === 'whatsapp' 
                    ? 'w-full shadow-[0_0_30px_rgba(198,255,51,0.4)]' // Expandido: Sombra Lima mais forte
                    : 'w-[70%] md:w-[50%] shadow-[0_0_20px_rgba(198,255,51,0.2)] hover:shadow-[0_0_30px_rgba(198,255,51,0.4)]' // Inicial
                  }
                `}
              >
                <div className="flex items-center gap-2">
                  <Phone size={22} fill="currentColor" className="opacity-100 shrink-0" />
                  
                  {/* Container Relativo para Transição Suave de Texto */}
                  <div className="relative h-7 w-[200px] overflow-hidden flex items-center">
                    {/* Texto 1: Chamar no WhatsApp (Visível quando NÃO ativo) */}
                    <span className={`absolute left-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] whitespace-nowrap ${
                      activeButton === 'whatsapp' 
                        ? 'translate-y-8 opacity-0' 
                        : 'translate-y-0 opacity-100'
                    }`}>
                      Chamar no WhatsApp
                    </span>
                    
                    {/* Texto 2: Clique novamente (Visível quando ATIVO) */}
                    <span className={`absolute left-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] whitespace-nowrap ${
                      activeButton === 'whatsapp' 
                        ? 'translate-y-0 opacity-100' 
                        : '-translate-y-8 opacity-0'
                    }`}>
                      Clique novamente
                    </span>
                  </div>
                </div>
                
                {/* Seta com transição de largura e opacidade para evitar "pulo" seco */}
                <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden flex justify-end ${
                  activeButton === 'whatsapp' ? 'max-w-[40px] opacity-100 translate-x-0' : 'max-w-0 opacity-0 -translate-x-4'
                }`}>
                  <ArrowRight size={24} />
                </div>
              </a>
            </div>
          </Reveal>

          {/* Botão Email - Alinhado à Direita (Inicialmente 60%) */}
          {/* Gradiente Inverso: Branco -> Lima */}
          <Reveal variant="right" delay={400} width="100%">
            <div className="flex w-full justify-end">
              <a 
                href="mailto:erickviveiros56@gmail.com"
                onClick={(e) => handleInteraction(e, 'email')}
                className={`
                  group flex items-center justify-between px-3 py-4 rounded-xl 
                  font-bold text-lg text-black
                  transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]
                  overflow-hidden
                  bg-gradient-to-r from-[#FFFFFF] to-[#C6FF33]
                  shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]
                  ${activeButton === 'email' ? 'w-full' : 'w-[70%] md:w-[50%]'}
                `}
              >
                <div className="flex items-center gap-2">
                  <Mail size={22} className="shrink-0" />
                  
                  {/* Container Relativo para Transição Suave de Texto */}
                  <div className="relative h-7 w-[200px] overflow-hidden flex items-center">
                    {/* Texto 1: Solicitar Orçamento (Visível quando NÃO ativo) */}
                    <span className={`absolute left-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] whitespace-nowrap ${
                      activeButton === 'email' 
                        ? 'translate-y-8 opacity-0' 
                        : 'translate-y-0 opacity-100'
                    }`}>
                      Solicitar Orçamento
                    </span>
                    
                    {/* Texto 2: Clique novamente (Visível quando ATIVO) */}
                    <span className={`absolute left-0 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] whitespace-nowrap ${
                      activeButton === 'email' 
                        ? 'translate-y-0 opacity-100' 
                        : '-translate-y-8 opacity-0'
                    }`}>
                      Clique novamente
                    </span>
                  </div>
                </div>

                {/* Seta com transição de largura e opacidade */}
                <div className={`transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden flex justify-end ${
                  activeButton === 'email' ? 'max-w-[40px] opacity-100 translate-x-0' : 'max-w-0 opacity-0 -translate-x-4'
                }`}>
                  <ArrowRight size={24} />
                </div>
              </a>
            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};

export default Contact;