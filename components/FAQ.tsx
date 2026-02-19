import React, { useState } from 'react';
import { FAQS } from '../constants';
import { Plus } from 'lucide-react';
import Reveal from './Reveal';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-10 md:py-20 px-6 bg-brand-light dark:bg-brand-dark relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <Reveal variant="bottom" width="100%">
          <div className="text-center mb-10">
            <h3 className="text-4xl md:text-5xl font-bold leading-tight text-brand-accent">
              Perguntas Frequentes
            </h3>
          </div>
        </Reveal>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <Reveal key={faq.id} variant="bottom" delay={index * 100} width="100%">
              <div 
                className={`group rounded-2xl transition-all duration-500 border ${
                  openIndex === index 
                  ? 'bg-white dark:bg-[#111111] border-brand-accent shadow-[0_0_30px_rgba(59,130,246,0.1)]' 
                  : 'bg-white/50 dark:bg-[#111111]/40 border-gray-200 dark:border-white/5 hover:border-brand-accent/30'
                }`}
              >
                <button
                  className="w-full px-8 py-6 flex items-center justify-between text-left focus:outline-none"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className={`text-lg md:text-xl font-bold font-sans transition-colors duration-300 pr-8 ${openIndex === index ? 'text-brand-accent' : 'text-gray-800 dark:text-gray-200 group-hover:text-brand-accent'}`}>
                    {faq.question}
                  </span>
                  
                  {/* Animated Icon Wrapper: Always Gray/Neutral, rotates 45deg to become X */}
                  <div className={`relative flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 bg-gray-200 dark:bg-white/10 text-gray-500 dark:text-gray-400 ${
                      openIndex === index ? 'rotate-45' : 'rotate-0'
                    }`}>
                    <Plus size={18} strokeWidth={3} />
                  </div>
                </button>
                
                {/* Smooth Accordion Animation using Grid Layout */}
                <div 
                  className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${
                    openIndex === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-8 pb-8 pt-0">
                      <div className="w-full h-px bg-gray-200 dark:bg-white/5 mb-6"></div>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base md:text-lg">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;