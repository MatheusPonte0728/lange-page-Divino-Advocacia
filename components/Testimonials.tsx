
import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Maria Silva",
    location: "Sobral, CE",
    text: "Consegui minha aposentadoria após anos de espera. O atendimento do Divino Advocacia foi impecável e muito transparente.",
    rating: 5
  },
  {
    name: "João Pereira",
    location: "Santana do Acaraú, CE",
    text: "Equipe extremamente competente no meu processo de inventário. Senti segurança do início ao fim do caso.",
    rating: 5
  },
  {
    name: "Francisca Oliveira",
    location: "Jaibaras, CE",
    text: "O atendimento digital facilitou muito a minha vida. Me senti acolhida mesmo estando longe fisicamente.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">O que nossos clientes dizem</h2>
          <p className="text-[#D4AF37] font-medium italic">Confiança construída através de resultados</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={i} className="glass p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 text-[#D4AF37]/20" size={40} />
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-6">"{t.text}"</p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-bold text-white">{t.name}</p>
                <p className="text-xs text-[#D4AF37]">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
