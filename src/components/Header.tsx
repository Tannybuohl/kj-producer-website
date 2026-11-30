import React, { useState, useEffect } from 'react';
import { Menu, X, ShieldCheck, Disc } from 'lucide-react';
import { KJ_INFO } from '../data';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', path: '#/home' },
    { label: 'MUSIC', path: '#/music' },
    { label: 'ALBUMS', path: '#/albums' },
    { label: 'ABOUT', path: '#/about' },
    { label: 'CONNECT', path: '#/connect' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 border-b ${
      scrolled 
        ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-[#E8A317]/30 py-3 shadow-lg shadow-black/50' 
        : 'bg-[#0A0A0A] border-[#1A1A1A] py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Handle */}
        <div className="flex items-center gap-4">
          <a 
            href="#/home" 
            onClick={(e) => handleNavClick(e, '#/home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 bg-[#141414] border border-[#E8A317]/50 flex items-center justify-center text-[#E8A317] font-bold group-hover:border-[#E8A317] transition-colors">
              <Disc className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <span className="font-['Space_Grotesk'] text-lg font-bold tracking-wider uppercase text-white group-hover:text-[#E8A317] transition-colors">
                KJ / KO RECORDS
              </span>
              <div className="flex items-center gap-2 text-[11px] font-mono-tag text-zinc-400">
                <span className="text-[#E8A317]">@{KJ_INFO.handle}</span>
                <span className="text-zinc-600">|</span>
                <span className="hidden sm:inline">BRYAN, TX</span>
              </div>
            </div>
          </a>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = currentPath === link.path || (currentPath === '' && link.path === '#/home');
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className={`font-['Space_Grotesk'] text-sm font-bold tracking-wider transition-colors relative py-1 ${
                  isActive ? 'text-[#E8A317]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#E8A317]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Badge & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-[#141414] border border-[#E8A317]/40 text-xs font-mono-tag text-[#E8A317]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>VERIFIED PRODUCER</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 bg-[#141414] border border-zinc-800 text-white hover:text-[#E8A317] focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#0E0E0E] border-b border-[#1A1A1A] py-4 px-6 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-[#141414] border border-[#E8A317]/40 text-xs font-mono-tag text-[#E8A317] w-fit mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>VERIFIED PRODUCER</span>
            </div>
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (currentPath === '' && link.path === '#/home');
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`font-['Space_Grotesk'] text-lg font-bold tracking-wider py-2 border-b border-zinc-900 ${
                    isActive ? 'text-[#E8A317] pl-2 border-l-2 border-l-[#E8A317]' : 'text-zinc-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
