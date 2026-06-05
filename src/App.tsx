import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Services from './components/Services';
import SmartShowcase from './components/SmartShowcase';
import ProjectsSection from './components/ProjectsSection';
import QuoteCalculator from './components/QuoteCalculator';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';
import WhatsAppFAB from './components/WhatsAppFAB';

export default function App() {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [modalInitialType, setModalInitialType] = useState('smart');

  const handleOpenQuote = (initialType = 'smart') => {
    setModalInitialType(initialType);
    setIsQuoteOpen(true);
  };

  return (
    <BrowserRouter>
      <div id="app-root-container" className="min-h-screen bg-[#020512] text-slate-100 flex flex-col justify-between selection:bg-orange-500 selection:text-white relative">
        <Header onOpenQuote={handleOpenQuote} />

        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home onOpenQuote={handleOpenQuote} />} />
            <Route path="/services" element={<Services onOpenQuote={handleOpenQuote} />} />
            <Route path="/showcase" element={<SmartShowcase />} />
            <Route path="/projects" element={<ProjectsSection onOpenQuote={handleOpenQuote} />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/estimator" element={<QuoteCalculator />} />
          </Routes>
        </main>

        <Footer />

        <QuoteModal
          isOpen={isQuoteOpen}
          onClose={() => setIsQuoteOpen(false)}
          initialType={modalInitialType}
        />

        <WhatsAppFAB />
      </div>
    </BrowserRouter>
  );
}
