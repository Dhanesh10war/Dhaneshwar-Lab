import React, { useState, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PageTransition } from './components/PageTransition';
import { SmoothScroll } from './components/SmoothScroll';
import { BrandedPreloader } from './components/BrandedPreloader';

import { HomePage } from './pages/HomePage';

const LabPage = lazy(() =>
  import('./pages/LabPage').then((m) => ({ default: m.LabPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ConnectPage = lazy(() =>
  import('./pages/ConnectPage').then((m) => ({ default: m.ConnectPage }))
);
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((m) => ({ default: m.CaseStudyPage }))
);

export function App() {
  const location = useLocation();
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);

  return (
    <SmoothScroll>
      {!isPreloaderDone && (
        <BrandedPreloader onComplete={() => setIsPreloaderDone(true)} />
      )}
      <div className="min-h-screen bg-black text-[#f5f5f7] selection:bg-blue-500/30 selection:text-white flex flex-col justify-between">
        <ScrollToTop />
        {/* Translucent Glass Navigation */}
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              <Route
                path="/lab"
                element={
                  <PageTransition>
                    <LabPage />
                  </PageTransition>
                }
              />
              <Route
                path="/projects/:id"
                element={
                  <PageTransition>
                    <CaseStudyPage />
                  </PageTransition>
                }
              />
              <Route
                path="/about"
                element={
                  <PageTransition>
                    <AboutPage />
                  </PageTransition>
                }
              />
              <Route
                path="/connect"
                element={
                  <PageTransition>
                    <ConnectPage />
                  </PageTransition>
                }
              />
              <Route
                path="*"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        {/* Respectful Clean Footer */}
        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
