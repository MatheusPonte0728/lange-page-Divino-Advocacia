
import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="sobre" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 z-10">
        <div className="max-w-4xl mx-auto text-center md:text-left md:grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-xs font-semibold text-[#D4AF37] mb-6 tracking-widest uppercase">
              <ShieldCheck size={14} />
              Tradição e Modernidade
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight mb-6">
              Protegendo o seu <span className="text-[#D4AF37]">futuro</span> e o bem-estar da sua <span className="text-[#D4AF37]">família</span>.
            </h1>
            <p className="text-gray-300 text-lg md:text-xl mb-10 leading-relaxed font-light">
              No Divino Advocacia, unimos tradição e modernidade para garantir que seus direitos sejam respeitados. Especialistas em causas do INSS e Direito de Família com atendimento humanizado e ágil.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <button 
                onClick={() => window.open('https://wa.me/55889988678787', '_blank')}
                className="w-full sm:w-auto bg-[#D4AF37] text-[#001F3F] px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-all gold-glow flex items-center justify-center gap-2 group"
              >
                Avaliar meu Caso Agora
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="#servicos"
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-white/20 hover:bg-white/5 transition-all text-center"
              >
                Ver Áreas de Atuação
              </a>
            </div>
          </div>

          <div className="hidden md:block relative animate-fade-in">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 gold-glow">
              <img 
                src="https://picsum.photos/id/442/600/800" 
                alt="Advocacia Premium" 
                className="w-full h-auto object-cover opacity-80"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 glass rounded-2xl p-6 flex flex-col justify-center items-center text-center z-20 border border-white/20">
              <span className="text-[#D4AF37] text-4xl font-bold font-serif">10+</span>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-tighter">Anos de Experiência</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
