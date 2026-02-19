import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  variant?: 'bottom' | 'left' | 'right' | 'top' | 'scale';
  delay?: number;
  width?: 'fit-content' | '100%';
  className?: string;
}

export const Reveal: React.FC<RevealProps> = ({ 
  children, 
  variant = 'bottom', 
  delay = 0, 
  width = 'fit-content',
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // Desconecta após a primeira animação para não ficar "piscando" ao subir/descer
        if (ref.current) observer.unobserve(ref.current);
      }
    }, {
      threshold: 0.1, // Dispara quando 10% do elemento estiver visível
      rootMargin: '0px 0px -50px 0px' // Um pequeno offset para garantir que o usuário já rolou um pouco
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  const getTransformStyle = () => {
    switch (variant) {
      case 'left': return 'translate-x-[-60px]';
      case 'right': return 'translate-x-[60px]';
      case 'top': return 'translate-y-[-60px]';
      case 'scale': return 'scale-90';
      case 'bottom': default: return 'translate-y-[60px]';
    }
  };

  return (
    <div
      ref={ref}
      style={{ width }}
      className={`${className} relative transition-all duration-1000 ease-[cubic-bezier(0.17,0.55,0.55,1)] ${
        isVisible 
          ? 'opacity-100 translate-x-0 translate-y-0 scale-100' 
          : `opacity-0 ${getTransformStyle()}`
      }`}
    >
      <div style={{ transitionDelay: `${delay}ms` }}>
        {children}
      </div>
    </div>
  );
};

export default Reveal;