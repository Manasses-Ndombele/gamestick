import React from 'react';
import { Home, HandCoins, Shield } from 'lucide-react';

const DeliveryInfo = () => {
  const features = [
    {
      icon: <Home className="text-gaming-green" size={48} />,
      emoji: "🏠",
      title: "Entrega em Casa",
      description: "Levamos até você"
    },
    {
      icon: <HandCoins className="text-gaming-green" size={48} />,
      emoji: "💵",
      title: "Pague na Entrega",
      description: "Só paga quando receber"
    },
    {
      icon: <Shield className="text-gaming-green" size={48} />,
      emoji: "🛡️",
      title: "100% Seguro",
      description: "Transação protegida"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gaming-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Receba em casa e pague na hora!
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        {/* Main Description */}
        <div className="text-center mb-12">
          <div className="bg-gaming-gray p-8 rounded-2xl border-2 border-gaming-green/30 max-w-4xl mx-auto">
            <p className="text-xl text-gray-300 leading-relaxed">
              <span className="text-gaming-green font-semibold">Você não precisa pagar agora!</span>
              {" "}Nosso entregador leva até sua casa, e você só paga no momento da entrega. 
              <span className="text-gaming-green-secondary font-semibold"> Fácil, rápido e seguro!</span>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="bg-gaming-gray p-8 rounded-2xl border-2 border-transparent hover:border-gaming-green transition-all duration-300 hover:scale-105">
                <div className="text-6xl mb-4 group-hover:animate-bounce">
                  {feature.emoji}
                </div>
                <div className="mb-4 flex justify-center group-hover:animate-pulse">
                  {feature.icon}
                </div>
                <h3 className="text-white font-semibold text-xl mb-2 group-hover:text-gaming-green transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-300 group-hover:text-gaming-green-secondary transition-colors duration-300">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-gaming-green/10 to-gaming-green-secondary/10 p-6 rounded-xl border border-gaming-green/30">
            <p className="text-gaming-green font-semibold text-lg">
              ⚡ Entrega rápida em Luanda
            </p>
            <p className="text-gray-300 mt-2">
              Descreva detalhadamente o seu endereço e entregaremos na porta da sua casa
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeliveryInfo;