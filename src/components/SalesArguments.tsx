import React from 'react';
import { Heart, Brain, Settings, Briefcase, Trophy, DollarSign } from 'lucide-react';

const SalesArguments = () => {
  const salesArguments = [
    {
      icon: <Heart className="text-gaming-green" size={32} />,
      emoji: "📼",
      text: "Reviva jogos nostálgicos da infância"
    },
    {
      icon: <Settings className="text-gaming-green" size={32} />,
      emoji: "🛠️",
      text: "Instalação em segundos"
    },
    {
      icon: <Briefcase className="text-gaming-green" size={32} />,
      emoji: "🧳",
      text: "Cabe no bolso — leve para qualquer lugar"
    },
    {
      icon: <DollarSign className="text-gaming-green" size={32} />,
      emoji: "💸",
      text: "Preço acessível + pagamento na entrega"
    }
  ];

  return (
    <section className="py-16 px-4 bg-gaming-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            O console ideal para diversão instantânea
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {salesArguments.map((argument, index) => (
            <div
              key={index}
              className="bg-gaming-gray p-6 rounded-xl border-2 border-transparent hover:border-gaming-green transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-center gap-4">
                <div className="text-4xl group-hover:animate-bounce">
                  {argument.emoji}
                </div>
                <div className="flex-shrink-0 group-hover:animate-pulse">
                  {argument.icon}
                </div>
                <p className="text-white text-lg leading-relaxed group-hover:text-gaming-green-secondary transition-colors duration-300">
                  {argument.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Games */}
        <div className="mt-12 text-center">
          <div className="bg-gaming-gray p-8 rounded-2xl border-2 border-gaming-green/30">
            <h3 className="font-gaming text-xl text-gaming-green mb-6">
              Jogos em Destaque
            </h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
              {["Super Mario", "Street Fighter", "Mortal Kombat", "Pac-Man", "Sonic", "Contra", "Metal Slug", "King of Fighters"].map((game, index) => (
                <span
                  key={index}
                  className="bg-gaming-black text-gaming-green px-4 py-2 rounded-full border border-gaming-green hover:bg-gaming-green hover:text-gaming-black transition-all duration-300 cursor-default"
                >
                  {game}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SalesArguments;