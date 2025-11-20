import React from 'react';
import { CheckCircle, Gamepad, Zap, Tv, Feather, Users } from 'lucide-react';

const ProductHighlights = () => {
  const highlights = [
    {
      icon: <CheckCircle className="text-gaming-green" size={32} />,
      text: "Mais de 10.000 jogos clássicos na memória"
    },
    {
      icon: <Gamepad className="text-gaming-green" size={32} />,
      text: "Acompanha 2 comandos sem fio"
    },
    {
      icon: <Zap className="text-gaming-green" size={32} />,
      text: "Instalação fácil via HDMI (plug & play)"
    },
    {
      icon: <Tv className="text-gaming-green" size={32} />,
      text: "Compatível com qualquer TV moderna"
    },
    {
      icon: <Feather className="text-gaming-green" size={32} />,
      text: "Leve e portátil, leve para onde quiser"
    },
    {
      icon: <Users className="text-gaming-green" size={32} />,
      text: "Ideal para jogar com amigos ou sozinho"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gaming-gray">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Por que escolher o Gamestick?
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="bg-gaming-black p-6 rounded-xl border-2 border-transparent hover:border-gaming-green transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 group-hover:animate-pulse">
                  {highlight.icon}
                </div>
                <p className="text-white text-lg leading-relaxed group-hover:text-gaming-green-secondary transition-colors duration-300">
                  ✅ {highlight.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductHighlights;