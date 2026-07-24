import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandTicker } from './components/BrandTicker';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { ClientReviewsSection } from './components/ClientReviewsSection';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { ConsultationModal } from './components/ConsultationModal';
import { Currency } from './types';

export function App() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [consultationOpen, setConsultationOpen] = useState<boolean>(false);
  const [consultationPrefill, setConsultationPrefill] = useState<string>('');

  const handleOpenConsultation = (prefillPlan?: string) => {
    if (prefillPlan) {
      setConsultationPrefill(prefillPlan);
    } else {
      setConsultationPrefill('Full Website & Digital Experience');
    }
    setConsultationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#05070f] text-slate-100 selection:bg-indigo-500 selection:text-white font-sans">
      
      {/* Top Navbar */}
      <Navbar
        currency={currency}
        setCurrency={setCurrency}
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Sections */}
      <main>
        <HeroSection onOpenConsultation={() => handleOpenConsultation('Hero Blueprint Audit')} />
        <BrandTicker />
        <ServicesSection currency={currency} onOpenConsultation={handleOpenConsultation} />
        <PortfolioSection onOpenConsultation={handleOpenConsultation} />
        <GallerySection />
        <AboutSection onOpenConsultation={handleOpenConsultation} />
        <WhyChooseUsSection />
        <ClientReviewsSection />
        <PricingSection
          currency={currency}
          setCurrency={setCurrency}
          onOpenConsultation={handleOpenConsultation}
        />
        <FAQSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenConsultation={handleOpenConsultation} />

      {/* Floating Elements (WhatsApp, Call, Back-to-Top, Scroll Progress) */}
      <FloatingActions />

      {/* Interactive Consultation Modal */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        prefillPlan={consultationPrefill}
      />

    </div>
  );
}

export default App;
