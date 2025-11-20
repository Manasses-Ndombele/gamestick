import React from 'react';
import { Play } from 'lucide-react';

const VideoDemo = () => {
  return (
    <section className="py-16 px-4 bg-gaming-gray">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Simples assim: conectar e jogar
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Video Mockup */}
          <div className="relative bg-gaming-black rounded-2xl border-2 border-gaming-green/30 hover:border-gaming-green transition-all duration-300 overflow-hidden group">
            <img
              src="/video cover.jpg"
              alt="Demonstração do Gamestick"
              className="w-full h-64 md:h-96 object-cover"
            />
            
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-gaming-black/50 group-hover:bg-gaming-black/30 transition-all duration-300">
              <button className="bg-gaming-green hover:bg-gaming-green-secondary text-gaming-black p-6 rounded-full transition-all duration-300 hover:scale-110 animate-pulse">
                <Play size={48} fill="currentColor" />
              </button>
            </div>

            {/* Video Duration */}
            <div className="absolute bottom-4 right-4 bg-gaming-black/80 text-white px-3 py-1 rounded-full text-sm">
              2:30
            </div>
          </div>

          {/* Description */}
          <div className="text-center mt-8">
            <p className="text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
              <span className="text-gaming-green font-semibold">Sem instalação complicada.</span> 
              {" "}Basta conectar o cabo HDMI na sua TV, ligar os controles e começar a diversão.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoDemo;