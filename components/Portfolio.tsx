import React, { useState, useEffect } from 'react';
import { PROJECTS } from '../constants';
import { X, ExternalLink, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import Reveal from './Reveal';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="group relative w-[300px] md:w-[380px] h-[340px] md:h-[380px] rounded-2xl overflow-hidden cursor-pointer flex flex-col bg-[#111111] border border-white/5 hover:border-brand-accent/50 transition-all duration-300 shrink-0 shadow-lg hover:-translate-y-2 transform-gpu isolate fix-safari-radius"
    >
      <div className="w-full aspect-video shrink-0 overflow-hidden relative rounded-t-2xl">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out rounded-t-2xl"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-t-2xl"></div>
      </div>
      
      <div className="flex-1 w-full px-6 pt-6 pb-2 flex flex-col justify-between bg-[#111111] relative z-10 border-t border-white/5">
        <div>
           <span className="block mb-2 text-xs font-bold text-brand-accent uppercase tracking-[0.25em]">
            {project.category}
          </span>

          <h4 className="text-2xl font-bold text-white leading-tight font-sans line-clamp-2">
            {project.title}
          </h4>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto mb-4">
           <span className="text-sm text-gray-400 font-medium group-hover:text-white transition-colors">
            Ver projeto
           </span>
           <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-brand-accent group-hover:text-white transition-all duration-300">
              <ArrowUpRight size={16} />
           </div>
        </div>
      </div>
    </div>
  );
};

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const topRowProjects = PROJECTS.slice(0, 4);
  const bottomRowProjects = PROJECTS.slice(4, 8);

  const createInfiniteLoop = (items: Project[]) => [...items, ...items, ...items, ...items];

  const topRowLoop = createInfiniteLoop(topRowProjects);
  const bottomRowLoop = createInfiniteLoop(bottomRowProjects);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  // Clean up overflow on unmount
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <section id="portfolio" className="py-10 md:py-20 bg-[#080808] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col items-center text-center">
        <Reveal variant="bottom" width="100%">
          <h3 className="text-4xl md:text-6xl font-bold leading-tight text-brand-accent">
            Trabalhos que já fiz
          </h3>
        </Reveal>
        <Reveal variant="bottom" delay={200} width="100%">
          <p className="mt-4 text-gray-400 max-w-lg leading-snug mx-auto">
            Abaixo você verá alguns dos projetos que já realizei. Inclusive para clientes gringos.
          </p>
        </Reveal>
      </div>

      <div className="relative w-full flex flex-col gap-2">
        <Reveal variant="left" delay={300} width="100%">
          <div className="w-full overflow-hidden flex py-10">
            <div 
              className={`flex gap-6 animate-scroll-right ${selectedProject ? 'pause-animation' : ''}`}
              style={{ width: 'max-content' }}
            >
              {topRowLoop.map((project, index) => (
                <ProjectCard 
                  key={`top-${index}`} 
                  project={project} 
                  onClick={() => openProject(project)} 
                />
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal variant="right" delay={500} width="100%">
          <div className="w-full overflow-hidden flex py-10">
            <div 
              className={`flex gap-6 animate-scroll-left ${selectedProject ? 'pause-animation' : ''}`}
              style={{ width: 'max-content' }}
            >
              {bottomRowLoop.map((project, index) => (
                <ProjectCard 
                  key={`bottom-${index}`} 
                  project={project} 
                  onClick={() => openProject(project)} 
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {selectedProject && (
        <div className="fixed inset-0 z-[100] overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={closeProject}
          ></div>
          
          {/* Modal Positioning Wrapper - Allows full page scroll */}
          <div className="flex min-h-full items-center justify-center p-4">
            
            <div className="relative bg-[#111111] border border-white/10 w-full max-w-[600px] rounded-2xl shadow-2xl animate-modal-entry flex flex-col isolate transform-gpu fix-safari-radius my-8">
              
              {/* Close Button - Clean, Absolute - SEM CABEÇALHO */}
              <button 
                onClick={closeProject}
                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-brand-accent rounded-full text-white transition-colors z-30 backdrop-blur-sm"
              >
                <X size={24} />
              </button>

              <div className="relative w-full aspect-video shrink-0 z-0 bg-black rounded-t-2xl overflow-hidden">
                 <img 
                   src={selectedProject.image} 
                   alt={selectedProject.title} 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none"></div>
              </div>

              <div className="px-8 py-8 bg-[#111111] relative z-10 flex flex-col gap-6 rounded-b-2xl">
                
                <div className="flex flex-col gap-4">
                  <div>
                    <span className="block mb-2 text-xs font-bold text-brand-accent uppercase tracking-[0.25em]">
                      {selectedProject.category}
                    </span>

                    <div className="flex items-center">
                      <h3 className="text-3xl font-bold text-white font-sans w-full leading-tight">
                        {selectedProject.title}
                      </h3>
                    </div>
                  </div>

                  <a 
                    href={selectedProject.link || "#"}
                    target={selectedProject.link ? "_blank" : "_self"}
                    rel={selectedProject.link ? "noopener noreferrer" : ""}
                    className="flex items-center justify-center gap-2 px-6 py-3 bg-brand-accent hover:bg-brand-accent/80 text-white font-bold rounded-lg transition-transform hover:scale-105 shadow-lg shadow-brand-accent/20 w-full"
                    onClick={(e) => !selectedProject.link && e.preventDefault()} 
                  >
                    Ver Projeto na Web
                    <ExternalLink size={18} />
                  </a>
                </div>
                
                <div className="h-auto">
                  <p className="text-gray-400 leading-relaxed text-base">
                    {selectedProject.description || "Este projeto foi desenvolvido com foco total em conversão e experiência do usuário. Utilizei as melhores práticas de design e desenvolvimento para garantir velocidade e estética. O resultado final entrega performance, SEO otimizado e um visual impactante para a marca."}
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}