import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 px-4 bg-gaming-black border-t border-gaming-gray">
      <div className="max-w-6xl mx-auto text-center">
        <div className="text-gray-400 text-sm leading-relaxed space-y-2">
          <p>
            © 2025 <a className="text-gaming-green font-semibold" href="https://manassesndombele.com">MiniCom</a>. Todos os direitos reservados.
          </p>
          <p>
            A MiniCom não se responsabiliza por informações incorretas no preenchimento do formulário. 
            Verifique seus dados antes de enviar.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
