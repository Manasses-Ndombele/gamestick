import React from 'react';
import { Package, Gamepad, Cable, Usb, BookOpen } from 'lucide-react';

const WhatsInTheBox = () => {
  const items = [
    {
      icon: <Package className="text-gaming-green" size={40} />,
      quantity: "1x",
      item: "Console Gamestick",
      description: "O console principal com todos os jogos"
    },
    {
      icon: <Gamepad className="text-gaming-green" size={40} />,
      quantity: "2x",
      item: "Comandos sem fio",
      description: "Para jogar sozinho ou com amigos"
    },
    {
      icon: <Cable className="text-gaming-green" size={40} />,
      quantity: "1x",
      item: "Cabo HDMI",
      description: "Para conectar na sua TV"
    },
    {
      icon: <Usb className="text-gaming-green" size={40} />,
      quantity: "1x",
      item: "Extensor USB",
      description: "Para maior alcance dos controles"
    },
    {
      icon: <BookOpen className="text-gaming-green" size={40} />,
      quantity: "1x",
      item: "Manual de instruções",
      description: "Guia rápido de instalação"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gaming-gray">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Tudo o que você recebe:
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={index}
              className="bg-gaming-black p-6 rounded-xl border-2 border-transparent hover:border-gaming-green transition-all duration-300 hover:scale-105 group text-center"
            >
              <div className="mb-4 group-hover:animate-bounce">
                {item.icon}
              </div>
              <div className="mb-2">
                <span className="text-gaming-green font-bold text-xl">{item.quantity}</span>
                <h3 className="text-white font-semibold text-lg mt-1">{item.item}</h3>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed group-hover:text-gaming-green-secondary transition-colors duration-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhatsInTheBox;