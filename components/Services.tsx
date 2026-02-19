import React from 'react';
import Reveal from './Reveal';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-10 md:py-20 px-6 bg-brand-light dark:bg-brand-dark overflow-hidden relative">
      
      {/* Elemento decorativo de fundo sutil */}
      <div className="absolute right-0 top-1/4 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="absolute left-0 bottom-1/4 w-[300px] h-[300px] bg-brand-accent/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto">
        
        <Reveal variant="bottom" width="100%">
          <div className="flex flex-col items-center space-y-10">
            
            <h3 className="text-4xl md:text-6xl font-bold leading-tight text-center text-brand-accent">
              O que eu faço como Web Designer?
            </h3>

            <div className="text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed space-y-6 max-w-3xl text-justify hyphens-auto">
              <p>
                O meu trabalho é, essencialmente, projetar sua marca no ambiente digital para conquistar um novo público. Hoje, a visibilidade online não é mais um diferencial, é uma necessidade: dados recentes de 2025/2026 confirmam que <span className="text-brand-accent font-bold">89%</span> dos consumidores consultam o Google antes de qualquer decisão de compra.
              </p>
              <p>
                Se o seu negócio se limita apenas ao espaço físico e não aparece nessas pesquisas, você está perdendo oportunidades valiosas para a concorrência. Meu papel é justamente interromper esse ciclo, destacando seu estabelecimento e aproveitando um fluxo de mercado que fez as vendas de pequenas empresas crescerem mais de <span className="text-brand-accent font-bold">1.240%</span> nos últimos anos.
              </p>
              <p>
                Vamos para a prática: Imagine que eu desenvolvo uma extensão digital completa da sua loja física, por exemplo, focada em alta performance. O resultado: quando alguém procurar pelo que você oferece, encontrará sua loja disponível para ser acessada. Isso cria uma ponte direta para que esse interessado se torne um cliente ou parceiro, independentemente do seu nicho de atuação.
              </p>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Services;