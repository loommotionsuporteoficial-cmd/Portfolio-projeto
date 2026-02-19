import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Garante que o modo escuro esteja sempre ativo
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <main className="w-full overflow-x-hidden">
      <Header />
      
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;