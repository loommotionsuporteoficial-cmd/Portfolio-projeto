import React, { useState } from 'react';
import { ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

const NICHES = [
  "Pizzarias e Hamburguerias",
  "Restaurantes e Churrascarias",
  "Cafeterias e Docerias",
  "Distribuidoras de Bebidas",
  "Clínicas de Odontologia",
  "Estúdios de Tatuagem",
  "Barbearias e Salões de Beleza",
  "Clínicas de Estética",
  "Academias e Crossfit",
  "Escritórios de Advocacia",
  "Contabilidades",
  "Corretores de Imóveis",
  "Pet Shops e Veterinárias",
  "Oficinas Mecânicas",
  "Estética Automotiva",
  "Empresas de Energia Solar",
  "Lojas de Móveis Planejados",
  "Vidraçarias e Serralherias",
  "Lojas de Roupas e Calçados",
  "Óticas",
  "Floriculturas",
  "Escolas Públicas",
  "Escolas Particulares",
  "Vendedores de Cursos Online",
  "Clínicas de Psicologia",
  "Assistências Técnicas",
  "Empresas de Mudanças",
  "Buffets e Eventos",
  "Despachantes e Autoescolas",
  "Empresas de Arquitetura ou Engenharia",
  "Fisioterapeutas",
  "Nutricionistas",
  "Revendas de Veículos",
  "Higienização de Estofados",
  "Fotógrafos",
  "Construtoras e Empreiteiras",
  "Editores de Vídeos",
  "Designers",
  "Padaria",
  "Açougue",
  "Supermercado",
  "Farmácias",
  "Loja de Cosméticos",
  "Livrarias",
  "Lojas Infantis",
  "Papelarias",
  "Loja de Eletrônicos",
  "Agências de Viagens",
  "Bares",
  "Joalherias"
];

const Niches: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-10 px-4 md:px-6 bg-[#080808] relative overflow-hidden">
      
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        
        <Reveal variant="bottom" width="100%">
          <div className="text-center mb-8 space-y-4">
            
            <h3 className="text-4xl md:text-6xl font-bold leading-tight text-brand-accent">
              Segmentos que atendo
            </h3>
            
            <p className="text-gray-400 max-w-2xl mx-auto leading-snug">
              Veja abaixo quais tipos de negócios eu posso ajudar a ter uma presença profissional no digital. 
              Se o seu está na lista, eu tenho a solução ideal para você.
            </p>
          </div>
        </Reveal>

        {/* Action Button */}
        <Reveal variant="scale" delay={200}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="group px-6 py-2.5 bg-transparent border border-white/30 text-white font-medium rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center justify-center gap-2 text-sm uppercase tracking-wide hover:shadow-lg hover:shadow-white/10"
          >
            <span>{isOpen ? 'Ocultar Lista' : 'Visualizar Negócios'}</span>
            {isOpen ? (
              <ChevronUp size={16} />
            ) : (
              <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" />
            )}
          </button>
        </Reveal>

        {/* Expandable Grid */}
        <div 
          className={`
            w-full grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]
            ${isOpen ? 'grid-rows-[1fr] mt-8 md:mt-12 opacity-100' : 'grid-rows-[0fr] mt-0 opacity-0'}
          `}
        >
          <div className="overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 pb-8">
              {NICHES.map((niche, index) => (
                <div
                  key={index}
                  style={{ 
                    // Stagger animation when opening only affects opacity and transform
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
                    transitionProperty: 'opacity, transform',
                    transitionDuration: '500ms',
                    transitionDelay: `${index * 30}ms`
                  }}
                  className="h-full"
                >
                  <div 
                    className="
                      group flex items-center gap-2 md:gap-3 p-3 md:p-4 rounded-xl bg-[#111111] border border-white/5 
                      hover:border-brand-accent/50 hover:bg-[#161616] 
                      transition-all duration-300 h-full
                    "
                  >
                    <div className="shrink-0 w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-brand-accent">
                      <CheckCircle2 className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                    </div>
                    <span className="text-gray-300 font-medium text-xs md:text-base group-hover:text-white transition-colors leading-tight">
                      {niche}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Fechar Lista Footer (Center Aligned) */}
            <div className="flex justify-center pt-4 border-t border-white/5">
                <button 
                    onClick={() => setIsOpen(false)}
                    className="text-sm text-gray-500 hover:text-brand-accent flex items-center gap-1 transition-colors py-2"
                >
                    Fechar lista <ChevronUp size={14} />
                </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Niches;