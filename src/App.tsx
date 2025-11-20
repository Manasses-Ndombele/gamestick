import React from 'react';
import HeroSection from './components/HeroSection';
import ProductHighlights from './components/ProductHighlights';
import ImageGallery from './components/ImageGallery';
import VideoDemo from './components/VideoDemo';
import SalesArguments from './components/SalesArguments';
import WhatsInTheBox from './components/WhatsInTheBox';
import DeliveryInfo from './components/DeliveryInfo';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gaming-black text-white font-rubik">
      <HeroSection />
      <ProductHighlights />
      <ImageGallery />
      <VideoDemo />
      <SalesArguments />
      <WhatsInTheBox />
      <DeliveryInfo />
      <OrderForm />
      <Footer />
    </div>
  );
}

export default App;