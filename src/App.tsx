import React, { useState, useCallback, lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { PortfolioProvider } from './context/PortfolioContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { Preloader } from './components/ui/Preloader';
import { HomePage } from './pages/HomePage';
import { useLenis } from './hooks/useLenis';

const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);
const StudioPage = lazy(() =>
  import('./pages/StudioPage').then((m) => ({ default: m.StudioPage }))
);

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center bg-[#060708]">
    <span className="type-mono-label text-[#C6FF00]">LOADING VIEW //</span>
  </div>
);

const AppShell: React.FC = () => {
  const location = useLocation();
  const [ready, setReady] = useState(false);

  // Enable Lenis smooth scroll on public portfolio pages (disabled on admin form views)
  useLenis(ready && location.pathname !== '/studio');

  const handlePreloaderDone = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#060708] text-[#F2F4F0]">
      {/* Subtle architectural noise overlay */}
      <div aria-hidden="true" className="noise-layer fixed inset-0 z-[120]" />

      <Preloader onComplete={handlePreloaderDone} />
      <CustomCursor />
      <Navbar />

      <Suspense fallback={<RouteFallback />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>

      <Footer />
    </div>
  );
};

export function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AppShell />
      </BrowserRouter>
    </PortfolioProvider>
  );
}

export default App;
