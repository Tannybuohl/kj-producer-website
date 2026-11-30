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

  const [scrollProgress, setScrollProgress] = useState(0);
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        const currentScroll = window.scrollY;
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  // GSAP entrance animation with fail-safe visibility & page transition
  useEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const win = window as any;

    if (!prefersReducedMotion && win.gsap) {
      win.gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [currentPath]);

  const handleNavigate = (path: string) => {
    const win = window as any;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = pageRef.current;

    if (!prefersReducedMotion && win.gsap && el) {
      win.gsap.to(el, {
        opacity: 0,
        y: -10,
        duration: 0.3,
        onComplete: () => {
          window.location.hash = path;
          setCurrentPath(path);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    } else {
      window.location.hash = path;
      setCurrentPath(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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
      {/* Scroll Progress Indicator */}
      <div 
        className="fixed top-0 left-0 h-[2px] bg-[#E8A317] z-[100] transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      <Header currentPath={currentPath} onNavigate={handleNavigate} />
      
      <Marquee />

      <main className="flex-1" ref={pageRef}>
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
}
