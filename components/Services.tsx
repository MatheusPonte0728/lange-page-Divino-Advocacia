
import React from 'react';
import { Shield, Heart, Scale, Users } from 'lucide-react';

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  benefits: string[];
}> = ({ icon, title, description, benefits }) => (
  <div className="glass p-8 rounded-3xl hover:border-[#D4AF37]/50 transition-all duration-500 group">
    <div className="w-14 h-14 bg-[#D4AF37]/10 rounded-2xl flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="font-serif text-2xl font-bold mb-4">{title}</h3>
    <p className="text-gray-400 text-sm leading-relaxed mb-6">
      {description}
    </p>
    <ul className="space-y-3">
      {benefits.map((benefit, i) => (
        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
          <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
          {benefit}
        </li>
      ))}
    </ul>
  </div>
);

export const Services: React.FC = () => {
  return (
    <section id="servicos" className="py-24 bg-[#001730]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6 italic">Especialidades que Transformam Vidas</h2>
          <div className="h-1 w-20 bg-[#D4AF37] mx-auto mb-6" />
          <p className="text-gray-400">Soluções jurídicas estratégicas focadas em resultados reais e na proteção do seu patrimônio humano.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <ServiceCard 
            icon={<Shield size={32} />}
            title="Aposentadoria e Benefícios (INSS)"
            description="Destravamos seu benefício no INSS com agilidade e perícia técnica. Cuidamos de toda a burocracia para que você desfrute do que é seu por direito."
            benefits={["BPC/LOAS", "Aposentadorias por Idade/Tempo", "Auxílio-doença e Acidente", "Revisão de Benefícios"]}
          />
          <ServiceCard 
            icon={<Heart size={32} />}
            title="Segurança para sua Família"
            description="Atuação humanizada para proteger seus entes queridos. Priorizamos soluções justas, discretas e focadas na preservação dos laços familiares."
            benefits={["Divórcios e Separações", "Pensão Alimentícia", "Guarda e Visitação", "Inventários e Sucessões"]}
          />
        </div>
      </div>
    </section>
  );
};
