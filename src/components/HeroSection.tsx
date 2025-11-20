import React from "react";
import { Gamepad2 } from "lucide-react";

const HeroSection = () => {
  const scrollToOrder = () => {
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
        {/* Logo/Brand */}
        <div className="flex items-center gap-4 mb-8 animate-bounce-slow">
          <div className="p-4 bg-gaming-gray rounded-xl border-2 border-gaming-green animate-glow">
            <Gamepad2 size={48} className="text-gaming-green" />
          </div>
          <h1 className="font-gaming text-2xl md:text-4xl text-gaming-green tracking-wider">
            GAMESTICK
          </h1>
        </div>

        {/* Main Title */}
        <div className="text-center max-w-4xl mx-auto mb-3">
          <h1 className="font-gaming text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-6 text-white">
            Transforma qualquer TV numa{" "}
            <span className="text-gaming-green animate-pulse">
              verdadeira máquina de jogos!
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
            Com mais de{" "}
            <span className="text-gaming-green font-semibold">
              10.000 jogos clássicos
            </span>{" "}
            na memória, o Gamestick é o console perfeito para reviver os
            melhores momentos da infância.
            <span className="text-gaming-green-secondary font-semibold">
              {" "}
              Basta conectar e jogar — sem complicação!
            </span>
          </p>
        </div>

        {/* Price */}
        <div className="mb-6 mt-2">
          <p className="font-gaming text-2xl font-bold">27.000 Kz</p>
        </div>

        {/* CTA Button */}
        <button
          onClick={scrollToOrder}
          className="bg-gaming-green hover:bg-gaming-green-secondary text-gaming-black font-bold text-lg md:text-xl px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 animate-pulse-green shadow-lg hover:shadow-gaming-green/50 uppercase tracking-wider cursor-pointer"
        >
          🎮 Comprar Agora
        </button>

        {/* Scroll Indicator */}
        <div className="absolute bottom-0 md:bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gaming-green rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gaming-green rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Background Gaming Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-4 h-4 bg-gaming-green animate-ping"></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-gaming-green-secondary animate-ping delay-1000"></div>
        <div className="absolute bottom-40 left-20 w-2 h-2 bg-gaming-green animate-ping delay-500"></div>
        <div className="absolute bottom-20 right-10 w-5 h-5 bg-gaming-green-secondary animate-ping delay-1500"></div>
      </div>
    </>
  );
};

export default HeroSection;
