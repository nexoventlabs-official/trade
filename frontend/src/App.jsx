import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AnalyserSection from './components/AnalyserSection';
import FeaturesSection from './components/FeaturesSection';
import PricingSection from './components/PricingSection';
import CollaborationSection from './components/CollaborationSection';
import FounderSection from './components/FounderSection';
import FaqSection from './components/FaqSection';
import FinalCtaSection from './components/FinalCtaSection';
import Footer from './components/Footer';
import WhatsAppFab from './components/WhatsAppFab';
import TradeAssistant from './components/TradeAssistant';
import PaywallDialog from './components/PaywallDialog';
import ConfettiCanvas from './components/ConfettiCanvas';
import CustomCursor from './components/CustomCursor';
import { getUsedCount, isProUnlocked, setProUnlocked, setUsedCount } from './utils/storage';

export default function App() {
  const [pro, setPro] = useState(() => isProUnlocked());
  const [used, setUsed] = useState(() => getUsedCount());
  const [billing, setBilling] = useState('m');
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  // Card spotlight tracking
  useEffect(() => {
    function handlePointerMove(e) {
      const card = e.target.closest && e.target.closest('.card');
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      }
    }
    document.addEventListener('pointermove', handlePointerMove);
    return () => document.removeEventListener('pointermove', handlePointerMove);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('.rv').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleConsumeFree = useCallback((nextCount) => {
    setUsedCount(nextCount);
    setUsed(nextCount);
  }, []);

  const handleUnlockPro = useCallback(() => {
    setPro(true);
    setProUnlocked(true);
    setPaywallOpen(false);
    setConfettiTrigger((n) => n + 1);
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <AnalyserSection
          pro={pro}
          used={used}
          onConsumeFree={handleConsumeFree}
          onOpenPaywall={() => setPaywallOpen(true)}
        />
        <FeaturesSection />
        <PricingSection
          billing={billing}
          onChangeBilling={setBilling}
          onUnlockPro={handleUnlockPro}
        />
        <CollaborationSection />
        <FounderSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <TradeAssistant pro={pro} used={used} />
      <WhatsAppFab />
      <PaywallDialog
        open={paywallOpen}
        billing={billing}
        onClose={() => setPaywallOpen(false)}
      />
      <ConfettiCanvas trigger={confettiTrigger} />
      <CustomCursor />
    </>
  );
}

