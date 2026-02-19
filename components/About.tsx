import React, { useState } from 'react';
import { STATS } from '../constants';
import { Search, Zap, PenTool, ChevronDown, ChevronUp, Headphones } from 'lucide-react';
import Reveal from './Reveal';

export default function About() {
  const [isExpanded, setIsExpanded] = useState(false);

  const timelineItems = [
    {
      icon: Search,
      title: "SEO Otimizado",
      description: "Estruturo sua página com as melhores práticas para que ela ganhe autoridade e apareça nos primeiros resultados quando alguém procurar pelo seu serviço."
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Desenvolvo interfaces leves e rápidas, garantindo uma navegação fluida que retém o público e potencializa os resultados."
    },
    {
      icon: PenTool,
      title: "Copywriting Estratégico",
      description: "Faço toda a copy de forma persuasiva, desenhada especificamente para capturar a atenção e converter visitantes em compradores."
    },
    {
      icon: Headphones,
      title: "Suporte",
      description: "Ofereço acompanhamento para sanar qualquer dúvida e total disponibilidade para realizar ajustes sempre que necessário."
    }
  ];

  return (
    <section id="about" className="py-10 md:py-20 px-6 bg-gray-50 dark:bg-[#080808] transition-colors">
      {/* CSS Styles for the Animation Loop */}
      <style>{`
        @keyframes beam-drop {
          0% { top: -150px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes dot-pop {
          0%, 100% { 
            transform: scale(1); 
            box-shadow: 0 0 0 rgba(198, 255, 51, 0); 
            background-color: #080808; 
            border-color: #C6FF33; 
          }
          20% { 
            transform: scale(1.25); /* Escala reduzida para ser mais suave */
            box-shadow: 0 0 6px rgba(198, 255, 51, 0.3); /* Brilho muito mais suave e discreto */
            background-color: #C6FF33; 
            border-color: #C6FF33; 
          }
          40% { 
            transform: scale(1); 
            box-shadow: 0 0 0 rgba(198, 255, 51, 0); 
            background-color: #080808; 
            border-color: #C6FF33; 
          }
        }
        .animate-beam {
          animation: beam-drop 4s linear infinite;
          box-shadow: 0 0 12px rgba(198, 255, 51, 0.8); /* Brilho aumentado no feixe */
        }
        .animate-dot {
          animation: dot-pop 4s linear infinite;
        }
        /* Ajuste para garantir que a cor interna da bolinha mude junto com a animação do pai */
        .animate-dot .inner-dot {
          transition: background-color 0.3s;
        }
        .animate-dot:nth-child(2) { animation-delay: 0.5s; } /* Delay visual para sincronizar com o feixe */
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-[4.75rem] lg:gap-16 items-start">
          
          {/* Stats Column (Left on Desktop) */}
          <div className="order-2 lg:order-1 sticky top-24">
             <div className="grid grid-cols-2 gap-6">
                {STATS.map((stat, index) => (
                  <Reveal key={index} variant="bottom" delay={index * 100} width="100%">
                    <div className="relative bg-white dark:bg-[#111111] p-6 rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300 h-full overflow-hidden">
                      <span className="block text-4xl md:text-5xl font-bold text-brand-accent mb-2 font-sans">
                        {stat.value}
                      </span>
                      <span className="text-gray-600 dark:text-gray-300 font-medium relative z-10">
                        {stat.label}
                      </span>
                      
                      {/* Barra inferior com gradiente */}
                      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gradient-to-r from-[#C6FF33] to-[#FFFFFF]"></div>
                    </div>
                  </Reveal>
                ))}
             </div>
          </div>

          {/* Text Content Column (Right on Desktop) */}
          <div className="space-y-6 order-1 lg:order-2">
            <Reveal variant="right" width="100%">
              <div>
                <h3 className="text-4xl md:text-5xl font-bold mb-6 leading-tight text-brand-accent">O profissional por trás dos projetos</h3>
              </div>
            </Reveal>
            
            <Reveal variant="right" delay={200} width="100%">
              <div className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
                
                {/* PARTE A (Sempre Visível) */}
                <div className="space-y-4">
                  <p>
                    Muito prazer, me chamo <span className="text-brand-accent font-bold">Erick</span>. Atuo como Web Designer há mais de 3 anos, acumulando a experiência de mais de 180 projetos entregues — desde landing pages até sites institucionais. Acredito que cada projeto é único e merece uma solução sob medida, não importa o tamanho do desafio.
                  </p>
                  <p>
                    Meu objetivo é simples: garantir que seu estabelecimento ou marca pessoal ganhem visibilidade na internet através de motores de busca como o Google, atraindo novos clientes e impulsionando a lucratividade do seu negócio. Tudo isso de forma ágil e com preços acessíveis muito abaixo do mercado.
                  </p>
                </div>

                {/* Botão Ver Mais (Visível apenas quando fechado) */}
                {!isExpanded && (
                  <button 
                    onClick={() => setIsExpanded(true)}
                    className="group flex items-center gap-2 font-bold text-brand-accent hover:text-brand-accent/80 transition-colors mt-2 cursor-pointer text-lg"
                  >
                    Ver mais...
                    <ChevronDown size={20} className="group-hover:translate-y-1 transition-transform" />
                  </button>
                )}

                {/* PARTE B (Expansível) */}
                <div 
                  className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pt-4 space-y-6">
                      
                      <p className="font-bold text-white">
                        Além disso, eu entrego:
                      </p>

                      {/* LISTA VISUAL (TIMELINE) COM ANIMAÇÃO */}
                      <div className="pl-2">
                        {/* Container da Linha */}
                        <div className="relative border-l-2 border-brand-accent/20 ml-3 space-y-8 py-2">
                          
                          {/* O FEIXE DE LUZ (Beam Animation) */}
                          {/* Ele fica absoluto dentro do container pai, exatamente sobre a borda esquerda */}
                          <div className="absolute top-0 left-[-2px] w-[2px] h-full overflow-hidden pointer-events-none">
                            <div className="absolute left-0 w-full h-[150px] bg-gradient-to-b from-transparent via-brand-accent to-transparent animate-beam"></div>
                          </div>

                          {timelineItems.map((item, index) => {
                            // Calculando delay manual para sincronizar (ajustado para a duração de 4s do feixe)
                            // A fórmula tenta casar o tempo que o feixe leva para descer com a posição do item
                            const delay = 0.3 + (index * 0.55); 
                            
                            return (
                              <div key={index} className="relative pl-8">
                                {/* Bolinha Pulsante */}
                                <div 
                                  className="absolute -left-[11px] top-0 bg-brand-dark border-2 border-brand-accent text-brand-accent rounded-full p-1 w-6 h-6 flex items-center justify-center animate-dot z-10"
                                  style={{ animationDelay: `${delay}s` }}
                                >
                                  <div className="inner-dot w-2 h-2 bg-brand-accent rounded-full"></div>
                                </div>
                                
                                <h4 className="flex items-center gap-2 text-xl font-bold text-white mb-1">
                                  {item.title}
                                </h4>
                                <p className="text-gray-400 text-base leading-snug">
                                  {item.description}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Botão Ler Menos (No final do conteúdo expandido) */}
                      <button 
                        onClick={() => setIsExpanded(false)}
                        className="group flex items-center gap-2 font-bold text-brand-accent hover:text-brand-accent/80 transition-colors mt-6 cursor-pointer text-lg"
                      >
                        Ler menos
                        <ChevronUp size={20} className="group-hover:-translate-y-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
}