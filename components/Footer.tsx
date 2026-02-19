import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black text-center text-gray-500 text-sm">
      <p>&copy; {new Date().getFullYear()} Erick • Web Designer. Todos os direitos reservados.</p>
    </footer>
  );
};

export default Footer;