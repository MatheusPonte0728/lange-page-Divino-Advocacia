
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Sobre', href: '#sobre' },
    { name: 'Áreas de Atuação', href: '#servicos' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-3 glass' : 'py-6 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#001F3F]">
            <span className="font-serif font-bold text-xl">D</span>
          </div>
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-white">
            Divino <span className="text-[#D4AF37]">Advocacia</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium hover:text-[#D4AF37] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/55889988678787"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4AF37] text-[#001F3F] px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-all gold-glow"
          >
            WhatsApp
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden glass absolute top-full left-0 right-0 py-6 px-6 flex flex-col gap-6 animate-fade-in">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium border-b border-white/10 pb-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/55889988678787"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#D4AF37] text-[#001F3F] py-3 rounded-xl font-bold text-center gold-glow"
          >
            Falar com Especialista
          </a>
        </div>
      )}
    </header>
  );
};
