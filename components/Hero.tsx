import React from 'react';
import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="pt-32 md:pt-44 pb-10 md:pb-20 px-6 relative overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-1/4 left-[-10%] w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[100px] -z-10"></div>
        <div className="absolute bottom-1/4 right-[-10%] w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] -z-10"></div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            
            <Reveal variant="left" width="100%">
              <h1 className="text-5xl md:text-7xl font-bold leading-none text-brand-accent">
                Bem Vindo Ao <span>Portfólio</span>
              </h1>
            </Reveal>
            
            <Reveal variant="left" delay={200} width="100%">
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-lg leading-snug">
                Opa! E aí. Bem-vindo(a) ao meu portfólio. Fique à vontade para explorar alguns dos meus projetos, conhecer um pouco mais sobre mim e entender como posso ajudar seu estabelecimento ou sua marca pessoal a conquistarem destaque no mercado digital. Meu foco é dar visibilidade ao seu negócio através de uma landing page ou site, para que possa gerar mais tráfego e atrair novos clientes.
              </p>
            </Reveal>

            <Reveal variant="bottom" delay={400}>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <a 
                  href="#portfolio"
                  onClick={scrollToProjects}
                  className="group relative inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden hover:shadow-[0_0_20px_rgba(198,255,51,0.4)] transition-shadow duration-300"
                >
                  {/* Camada do Gradiente (Borda/Fundo) - Mantendo Lima */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#C6FF33] to-[#FFFFFF]"></div>

                  {/* Camada de Conteúdo Interno */}
                  <div className="relative px-6 py-3 bg-[#080808] rounded-full group-hover:bg-transparent transition-all duration-300 flex items-center justify-center gap-2 w-full h-full">
                    
                    {/* Texto com Gradiente que fica Preto no Hover - Mantendo Lima */}
                    <span className="font-bold text-sm uppercase tracking-wider bg-gradient-to-r from-[#C6FF33] to-[#FFFFFF] bg-clip-text text-transparent group-hover:text-black transition-colors duration-300">
                      VER TRABALHOS REALIZADOS
                    </span>
                    
                    {/* Ícone */}
                    <ArrowRight size={18} className="text-white group-hover:text-black transition-colors duration-300 group-hover:translate-x-1" />
                  </div>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="relative hidden lg:block">
            <Reveal variant="right" delay={300} width="100%">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                 {/* Abstract tech visualization */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent to-purple-600 rounded-[2rem] rotate-6 opacity-20"></div>
                 <div className="absolute inset-0 bg-brand-textLight dark:bg-brand-textDark/5 rounded-[2rem] -rotate-6 backdrop-blur-sm border border-white/10 flex items-center justify-center overflow-hidden">
                    <img 
                      src="https://i.ibb.co/rRVnctvg/Picsart-26-02-19-13-51-18-903.png" 
                      alt="Web Design Abstract" 
                      className="w-full h-full object-cover opacity-80 mix-blend-overlay hover:scale-105 transition-transform duration-700"
                    />
                 </div>
              </div>
            </Reveal>
          </div>
        </div>
    </section>
  );
};

export default Hero;