
import React from 'react';
import { Instagram, Scale } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10 bg-[#001F3F]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#001F3F]">
              <span className="font-serif font-bold">D</span>
            </div>
            <span className="font-serif text-xl font-bold">Divino Advocacia</span>
          </div>

          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacidade</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Termos</a>
            <a href="https://www.instagram.com/divino.advocacia/" target="_blank" className="flex items-center gap-2 hover:text-[#D4AF37] transition-colors">
              <Instagram size={18} />
              Instagram
            </a>
          </div>
        </div>
        
        <div className="text-center text-xs text-gray-500 border-t border-white/5 pt-8">
          <p>&copy; {new Date().getFullYear()} Divino Advocacia. Todos os direitos reservados. OAB/CE.</p>
          <p className="mt-2 flex items-center justify-center gap-1 italic">
            <Scale size={12} />
            Ética, Justiça e Compromisso Social.
          </p>
        </div>
      </div>
    </footer>
  );
};
