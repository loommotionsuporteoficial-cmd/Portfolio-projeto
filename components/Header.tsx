import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Loader2, CheckCircle2 } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Estados para o Modal de Feedback
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Estados para o Modal de Perfil (Foto Expandida)
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Bloqueia o scroll do corpo quando qualquer modal/menu estiver aberto
  useEffect(() => {
    if (isOpen || isFeedbackOpen || isProfileModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isFeedbackOpen, isProfileModalOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    // Pequeno delay para permitir que o menu feche antes de rolar
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const handleOpenFeedback = () => {
    setIsOpen(false);
    // Abre o modal após o menu começar a fechar para uma transição suave
    setTimeout(() => {
      setIsFeedbackOpen(true);
    }, 300);
  };

  const handleCloseFeedback = () => {
    setIsFeedbackOpen(false);
    // Reseta os estados do formulário após a animação de saída
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(false);
    }, 300);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simula o envio para o servidor
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <>
      {/* Floating Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="backdrop-blur-md bg-brand-dark/30 dark:bg-black/30 border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
            
            {/* Left: Hamburger */}
            <button 
              onClick={toggleMenu}
              className="p-2 rounded-full hover:bg-brand-accent/20 transition-colors text-brand-textLight dark:text-brand-textDark"
              aria-label="Abrir menu"
            >
              <Menu size={28} />
            </button>

            {/* Right: Profile Pic */}
            <div className="flex items-center gap-4">
               <span className="hidden md:block font-bold text-lg text-brand-textLight dark:text-brand-textDark font-sans">
                Erick • Web Designer
              </span>
              <div 
                onClick={() => setIsProfileModalOpen(true)}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-accent shadow-brand-accent/50 shadow-md cursor-pointer hover:scale-110 hover:shadow-[0_0_15px_rgba(198,255,51,0.6)] transition-all duration-300 transform-gpu"
                role="button"
                aria-label="Ver foto de perfil expandida"
              >
                <img 
                  src="https://i.ibb.co/rRVnctvg/Picsart-26-02-19-13-51-18-903.png" 
                  alt="Foto de Perfil Erick" 
                  className="w-full h-full object-cover pointer-events-none select-none"
                  onContextMenu={(e) => e.preventDefault()}
                />
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* FULL SCREEN SLIDE-OVER MENU */}
      <div 
        className={`fixed inset-0 z-[100] bg-black flex flex-col p-8 md:p-12 transition-transform duration-700 cubic-bezier(0.16, 1, 0.3, 1) ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Background Gradients for Aesthetics */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

        {/* Header do Menu Tela Cheia */}
        <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">
            Navegação
          </span>
          <button 
            onClick={toggleMenu}
            className="p-3 rounded-full hover:bg-white/10 text-white transition-all hover:rotate-90 duration-300"
            aria-label="Fechar menu"
          >
            <X size={32} />
          </button>
        </div>

        {/* Links de Navegação */}
        <nav className="flex flex-col gap-5 items-start w-full">
          {NAV_ITEMS.map((item, index) => (
            // WRAPPER: Controla APENAS a entrada (Slide In) com delay
            <div
              key={item.label}
              style={{ transitionDelay: `${isOpen ? index * 50 + 200 : 0}ms` }}
              className={`w-full transition-all duration-500 ease-out ${
                isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              {/* BOTÃO INTERNO: Controla APENAS o Hover (sem delay, rápido) */}
              <button
                onClick={() => handleNavClick(item.href)}
                className="text-3xl md:text-5xl font-bold text-white hover:text-brand-accent transition-all duration-200 font-sans tracking-tight text-left w-full hover:pl-4"
              >
                {item.label}
              </button>
            </div>
          ))}

          {/* Botão Enviar Feedback (Extra) */}
          <div
            style={{ transitionDelay: `${isOpen ? NAV_ITEMS.length * 50 + 200 : 0}ms` }}
            className={`w-full transition-all duration-500 ease-out ${
              isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <button
              onClick={handleOpenFeedback}
              className="text-3xl md:text-5xl font-bold text-white hover:text-brand-accent transition-all duration-200 font-sans tracking-tight text-left w-full hover:pl-4"
            >
              Enviar Feedback
            </button>
          </div>
        </nav>

        {/* Footer do Menu / CTA */}
        {/* Adicionada a animação de entrada com delay maior que o último item do menu */}
        <div 
          className={`mt-auto pt-10 transition-all duration-700 ease-out ${
            isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}
          style={{ transitionDelay: `${isOpen ? 600 : 0}ms` }}
        >
          <a 
            href="https://wa.me/5587981126323"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="relative w-full py-3 border-2 border-brand-accent bg-transparent text-brand-accent font-bold rounded-full text-lg shadow-none hover:shadow-[0_0_25px_rgba(198,255,51,0.4)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-3 group overflow-hidden"
          >
            {/* Elemento de Fundo Animado (Slide Left to Right) */}
            <span className="absolute inset-0 bg-brand-accent w-0 group-hover:w-full transition-all duration-500 ease-out -z-0"></span>

            {/* Conteúdo do Botão (Texto + Ícone) */}
            <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors duration-300">
              Vamos conversar?
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </a>
          
          <div className="mt-8 text-center md:text-left">
            <p className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Erick • Web Designer
            </p>
          </div>
        </div>
      </div>

      {/* FEEDBACK MODAL */}
      {isFeedbackOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={handleCloseFeedback}
          ></div>

          {/* Modal Container */}
          <div className="relative bg-[#111111] border border-white/10 w-full max-w-md rounded-2xl shadow-2xl p-6 md:p-8 animate-modal-entry isolate overflow-hidden">
            {/* Efeitos de Fundo do Modal */}
            <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-brand-accent/5 rounded-full blur-[80px] pointer-events-none -z-10"></div>
            
            {/* Close Button */}
            <button 
              onClick={handleCloseFeedback}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={20} />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmitFeedback} className="flex flex-col gap-6">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 font-sans">Feedback do cliente</h3>
                  <p className="text-gray-400 text-sm md:text-base">Já é meu cliente? Compartilhe seu feedback abaixo</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-gray-300 ml-1">Nome</label>
                    <input 
                      required 
                      id="name"
                      type="text" 
                      placeholder="Seu nome"
                      className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder:text-gray-600"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-gray-300 ml-1">E-mail</label>
                    <input 
                      required 
                      id="email"
                      type="email" 
                      placeholder="seu@email.com"
                      className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder:text-gray-600"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-300 ml-1">Feedback</label>
                    <textarea 
                      required 
                      id="message"
                      rows={4}
                      placeholder="Escreva sua mensagem aqui..."
                      className="w-full bg-[#1A1A1A] border border-white/5 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all placeholder:text-gray-600 resize-none"
                    ></textarea>
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-brand-accent hover:bg-brand-accent/90 text-black font-bold py-3.5 rounded-xl transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-brand-accent/20 mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar Feedback'
                  )}
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center text-center gap-6 py-8 animate-in zoom-in-95 duration-300">
                <div className="w-20 h-20 rounded-full bg-green-500/10 text-green-500 border border-green-500/20 flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                  <CheckCircle2 size={40} />
                </div>
                
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 font-sans">Feedback Enviado!</h3>
                  <p className="text-gray-400 max-w-[260px] mx-auto leading-relaxed">
                    Muito obrigado por compartilhar sua opinião conosco.
                  </p>
                </div>

                <button 
                  onClick={handleCloseFeedback}
                  className="mt-4 w-full bg-[#1A1A1A] hover:bg-[#222] border border-white/10 text-white font-bold py-3.5 rounded-xl transition-all hover:scale-[1.02]"
                >
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PROFILE EXPANSION MODAL */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          
          {/* Backdrop com Blur Forte */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md animate-in fade-in duration-500"
            onClick={() => setIsProfileModalOpen(false)}
          ></div>

          {/* Container do Conteúdo */}
          <div className="relative z-10 flex flex-col items-center animate-modal-entry w-full max-w-lg mx-auto">
            
            {/* Botão Fechar */}
            <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="absolute -top-16 right-0 md:-right-4 p-3 text-white/70 hover:text-white transition-colors bg-white/10 rounded-full hover:bg-white/20 backdrop-blur-md"
                aria-label="Fechar foto"
            >
                <X size={24} />
            </button>

            {/* Imagem Expandida - Lógica de Borda Animada */}
            {/* 
               O Container (div relativa) tem o tamanho total e define o contorno externo.
               O background dele é cortado pelo rounded-full e overflow-hidden.
            */}
            <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(198,255,51,0.3)] overflow-hidden">
                
                {/* 1. Base da Borda: Verde Lima (Fixo) */}
                {/* Esta camada preenche tudo. Como a imagem ficará por cima, sobrarão apenas as bordas verdes. */}
                <div className="absolute inset-0 bg-brand-accent"></div>

                {/* 2. Luz Branca Giratória (Animação) */}
                {/* O gradiente cônico (branco -> transparente) gira sobre o fundo verde. */}
                {/* REDUZIDO UM POUCO O RASTRO: Agora 180deg (meia volta), mais equilibrado mas ainda forte e notável. */}
                <div className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0_180deg,#FFFFFF_360deg)] animate-[spin_3s_linear_infinite] opacity-100 blur-[6px]"></div>

                {/* 3. Imagem (Frente) */}
                {/* A imagem é ligeiramente menor que o container pai. A diferença de tamanho cria a espessura da borda. */}
                {/* Proteção adicionada: pointer-events-none, select-none e overlay transparente. */}
                <div className="relative z-10 w-[272px] h-[272px] md:w-[370px] md:h-[370px] rounded-full overflow-hidden bg-black">
                    <img 
                        src="https://i.ibb.co/rRVnctvg/Picsart-26-02-19-13-51-18-903.png"  
                        alt="Erick Web Designer Expandido" 
                        className="w-full h-full object-cover pointer-events-none select-none"
                        onContextMenu={(e) => e.preventDefault()}
                    />
                    {/* Camada invisível extra para bloquear interações de segurar/arrastar */}
                    <div className="absolute inset-0 z-20" onContextMenu={(e) => e.preventDefault()}></div>
                </div>
            </div>

            {/* Texto / Piada */}
            <div className="mt-10 text-center space-y-3">
                <h2 className="text-3xl md:text-5xl font-bold font-sans text-brand-accent tracking-tight drop-shadow-[0_0_15px_rgba(198,255,51,0.5)]">
                    E aí Curioso(a) 😄
                </h2>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Header;