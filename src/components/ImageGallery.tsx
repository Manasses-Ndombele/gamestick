import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ImageGallery = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  const images = [
    {
      url: "/item 1.jpg",
      alt: "Gamestick em mãos",
      caption: "Gamestick em mãos - Compacto e elegante"
    },
    {
      url: "/item 2.jpg",
      alt: "Gamestick conectado à TV",
      caption: "Conectado à TV - Instalação simples"
    },
    {
      url: "/item 3.jpg",
      alt: "Interface na tela de jogos",
      caption: "Interface dos jogos - Mais de 10.000 títulos"
    },
    {
      url: "/item 4.jpg",
      alt: "Acessórios organizados",
      caption: "Todos os acessórios inclusos"
    },
    {
      url: "/item 5.jpg",
      alt: "Alguém jogando com o controle",
      caption: "Diversão garantida para toda família"
    }
  ];

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <section className="py-16 px-4 bg-gaming-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Veja o Gamestick em detalhes
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Image */}
          <div className="relative overflow-hidden rounded-2xl border-2 border-gaming-green/30 hover:border-gaming-green transition-all duration-300">
            <img
              src={images[currentImage].url}
              alt={images[currentImage].alt}
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gaming-black/80 via-transparent to-transparent"></div>
            
            {/* Image Caption */}
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white text-lg font-semibold bg-gaming-black/80 p-3 rounded-lg">
                {images[currentImage].caption}
              </p>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-gaming-green/80 hover:bg-gaming-green text-gaming-black p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>
          
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-gaming-green/80 hover:bg-gaming-green text-gaming-black p-3 rounded-full transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>

          {/* Thumbnails */}
          <div className="flex justify-center gap-2 mt-6">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentImage 
                    ? 'bg-gaming-green scale-125' 
                    : 'bg-gaming-gray hover:bg-gaming-green/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;