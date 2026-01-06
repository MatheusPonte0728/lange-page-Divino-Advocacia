
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData = [
  {
    q: "Quanto tempo demora um processo no INSS?",
    a: "O tempo varia conforme o caso, mas realizamos o protocolo imediato e acompanhamento diário para agilizar."
  },
  {
    q: "Posso ser atendido sem sair de casa?",
    a: "Sim! Atendemos clientes de todo o Brasil de forma 100% digital e segura através de vídeo chamadas e assinatura digital."
  },
  {
    q: "Quais documentos preciso para uma ação de família?",
    a: "Geralmente documentos pessoais, comprovante de residência e certidões de nascimento/casamento. Orientamos a lista completa personalizada na primeira consulta."
  },
  {
    q: "Como funcionam os honorários?",
    a: "Trabalhamos com total transparência, explicando todos os custos e condições logo no início do atendimento, em conformidade com a tabela da OAB."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-[#001730]">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4">Dúvidas Frequentes</h2>
          <p className="text-gray-400">Esclarecemos os principais pontos para sua tranquilidade</p>
        </div>

        <div className="space-y-4">
          {faqData.map((item, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button 
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-lg pr-8">{item.q}</span>
                {openIndex === i ? <ChevronUp className="text-[#D4AF37]" /> : <ChevronDown className="text-gray-500" />}
              </button>
              {openIndex === i && (
                <div className="px-6 pb-6 text-gray-400 animate-fade-in-up">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
