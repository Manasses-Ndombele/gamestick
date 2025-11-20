import React, { useState } from 'react';
import { ShoppingCart, User, MapPin, Phone, Package } from 'lucide-react';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    neighborhood: '',
    address: '',
    phone: '',
    quantity: '1'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <section id="order-form" className="py-16 px-4 bg-gaming-gray">
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-gaming-black p-8 rounded-2xl border-2 border-gaming-green">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="font-gaming text-2xl text-gaming-green mb-4">
              Pedido Recebido!
            </h2>
            <p className="text-white text-lg mb-4">
              Obrigado, <span className="text-gaming-green">{formData.name}</span>!
            </p>
            <p className="text-gray-300 leading-relaxed">
              Entraremos em contacto por via telefónica em breve para confirmar os dados e agendar a entrega.
            </p>
            <div className="mt-6 p-4 bg-gaming-green/10 rounded-lg border border-gaming-green/30">
              <p className="text-gaming-green font-semibold">
                📱 Aguarde nossa ligação
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order-form" className="py-16 px-4 bg-gaming-gray">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-gaming text-2xl md:text-3xl text-gaming-green mb-4">
            Preencha para finalizar seu pedido:
          </h2>
          <div className="w-24 h-1 bg-gaming-green mx-auto rounded-full"></div>
        </div>

        <form onSubmit={handleSubmit} className="bg-gaming-black p-8 rounded-2xl border-2 border-gaming-green/30">
          {/* Name Field */}
          <div className="mb-6">
            <label htmlFor="name" className="flex items-center gap-2 text-white font-semibold mb-2">
              <User className="text-gaming-green" size={20} />
              Nome Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-gaming-gray border-2 border-transparent focus:border-gaming-green text-white p-4 rounded-lg transition-all duration-300 focus:outline-none"
              placeholder="Digite seu nome completo"
            />
          </div>

          {/* Neighborhood Field */}
          <div className="mb-6">
            <label htmlFor="neighborhood" className="flex items-center gap-2 text-white font-semibold mb-2">
              <MapPin className="text-gaming-green" size={20} />
              Bairro *
            </label>
            <input
              type="text"
              id="neighborhood"
              name="neighborhood"
              required
              value={formData.neighborhood}
              onChange={handleChange}
              className="w-full bg-gaming-gray border-2 border-transparent focus:border-gaming-green text-white p-4 rounded-lg transition-all duration-300 focus:outline-none"
              placeholder="Digite seu bairro"
            />
          </div>

          {/* Address Field */}
          <div className="mb-6">
            <label htmlFor="address" className="flex items-center gap-2 text-white font-semibold mb-2">
              <MapPin className="text-gaming-green" size={20} />
              Endereço Completo *
            </label>
            <textarea
              id="address"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full bg-gaming-gray border-2 border-transparent focus:border-gaming-green text-white p-4 rounded-lg transition-all duration-300 focus:outline-none resize-none"
              placeholder="Digite seu endereço completo com pontos de referência"
            />
          </div>

          {/* Phone Field */}
          <div className="mb-6">
            <label htmlFor="phone" className="flex items-center gap-2 text-white font-semibold mb-2">
              <Phone className="text-gaming-green" size={20} />
              Número de Telefone *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              className="w-full bg-gaming-gray border-2 border-transparent focus:border-gaming-green text-white p-4 rounded-lg transition-all duration-300 focus:outline-none"
              placeholder="+244 9XX XXX XXX"
            />
          </div>

          {/* Quantity Field */}
          <div className="mb-8">
            <label htmlFor="quantity" className="flex items-center gap-2 text-white font-semibold mb-2">
              <Package className="text-gaming-green" size={20} />
              Quantidade
            </label>
            <select
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full bg-gaming-gray border-2 border-transparent focus:border-gaming-green text-white p-4 rounded-lg transition-all duration-300 focus:outline-none"
            >
              <option value="1">1 Gamestick</option>
              <option value="2">2 Gamesticks</option>
              <option value="3">3 Gamesticks</option>
              <option value="4">4 Gamesticks</option>
              <option value="5">5 Gamesticks</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gaming-green hover:bg-gaming-green-secondary text-gaming-black font-bold text-xl py-4 rounded-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gaming-black"></div>
                Processando...
              </>
            ) : (
              <>
                <ShoppingCart size={24} />
                🎮 Finalizar Pedido
              </>
            )}
          </button>

          {/* WhatsApp Note */}
          <p className="text-center text-gray-400 text-sm mt-4 leading-relaxed">
            📱 Entraremos em contacto por via Telefónica para confirmar os dados.
          </p>
        </form>
      </div>
    </section>
  );
};

export default OrderForm;