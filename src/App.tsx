import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Marquee } from './components/Marquee';
import { Home } from './components/pages/Home';
import { Music } from './components/pages/Music';
import { Albums } from './components/pages/Albums';
import { About } from './components/pages/About';
import { Connect } from './components/pages/Connect';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    const hash = window.location.hash;
    return hash ? hash : '#/home';
  });

  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      setCurrentPath(hash ? hash : '#/home');
    };

    if (!window.location.hash) {
      window.location.hash = '#/home';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // GSAP entrance animation with fail-safe visibility
  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    // Fail-safe: ensure opacity is 1 initially incase GSAP fails or takes time
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';

    const win = window as any;
    if (win.gsap) {
      win.gsap.fromTo(
        el,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, [currentPath]);

  const handleNavigate = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case '#/music':
        return <Music />;
      case '#/albums':
        return <Albums />;
      case '#/about':
        return <About onNavigate={handleNavigate} />;
      case '#/connect':
        return <Connect />;
      case '#/home':
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-['Chivo',sans-serif] selection:bg-[#E8A317] selection:text-black">
      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      
      <Marquee />

      <main className="flex-1" ref={pageRef}>
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
