
import React from 'react';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';

export const Location: React.FC = () => {
  return (
    <section id="localizacao" className="py-24 bg-[#001F3F] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass rounded-[40px] overflow-hidden grid lg:grid-cols-2">
          <div className="p-12 flex flex-col justify-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-8">Onde você estiver, nós estamos com você.</h2>
            
            <div className="flex items-start gap-4 mb-10 bg-[#D4AF37]/10 p-6 rounded-2xl border border-[#D4AF37]/20">
              <div className="bg-[#D4AF37] text-[#001F3F] p-2 rounded-lg">
                <Globe size={24} />
              </div>
              <div>
                <h4 className="font-bold text-[#D4AF37] text-lg">Atendimento em todo o Brasil</h4>
                <p className="text-sm text-gray-300">Prestamos suporte jurídico via plataforma digital 100% segura para sua comodidade.</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <MapPin className="text-[#D4AF37]" size={24} />
                <p className="text-gray-300">Dist. Jaibaras • Sobral/CE • Santana do Acaraú/CE</p>
              </div>
              <div className="flex items-center gap-4">
                <Phone className="text-[#D4AF37]" size={24} />
                <p className="text-gray-300">(88) 998867-8787</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-[#D4AF37]" size={24} />
                <p className="text-gray-300">atendimentodivinoadv@gmail.com</p>
              </div>
            </div>
          </div>
          
          <div className="h-[400px] lg:h-full bg-gray-900 relative">
             <img 
                src="https://picsum.photos/id/160/1200/800" 
                alt="Mapa ou Unidade" 
                className="w-full h-full object-cover grayscale opacity-50"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F] to-transparent" />
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#D4AF37] text-[#001F3F] p-8 rounded-full animate-pulse">
                  <MapPin size={48} />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
