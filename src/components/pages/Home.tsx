import React, { useEffect, useRef } from 'react';
import { KJ_INFO, TOP_SINGLES } from '../../data';
import { ShieldCheck, Play, ArrowRight, ExternalLink, Music, Disc, Radio, Flame, Sparkles, Video } from 'lucide-react';
import { StudioImage } from '../StudioImage';
import { handleCardMouseMove, handleCardMouseLeave, handleMagneticMouseMove, handleMagneticMouseLeave, handleMagneticMouseEnter } from '../../utils/animations';

interface HomeProps {
  onNavigate: (path: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const top4Beats = TOP_SINGLES.slice(0, 4);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const win = window as any;

    if (!prefersReducedMotion && win.gsap) {
      // Split letter hero entrance for "KJ."
      const kjLetters = heroRef.current?.querySelectorAll('.kj-letter');
      if (kjLetters && kjLetters.length > 0) {
        win.gsap.fromTo(
          kjLetters,
          { opacity: 0, y: 50, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, stagger: 0.2, duration: 0.9, ease: 'back.out(1.7)' }
        );
      }

      // Stagger other hero elements
      if (heroRef.current) {
        win.gsap.fromTo(
          heroRef.current.querySelectorAll('.hero-anim-item'),
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, delay: 0.3, ease: 'power3.out' }
        );
      }

      // Pinned hero with ScrollTrigger (desktop only)
      if (!isTouch && win.ScrollTrigger && heroContentRef.current) {
        win.gsap.to(heroContentRef.current, {
          scale: 0.95,
          opacity: 0.85,
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            pin: true,
            pinSpacing: false
          }
        });
      }
    }
  }, []);

  return (
    <div className="space-y-16 sm:space-y-20 pb-24 max-w-full overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section ref={heroRef} className="hero-section relative pt-8 sm:pt-12 lg:pt-20 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#1A1A1A]/50 via-[#0A0A0A] to-[#0A0A0A] -z-10 pointer-events-none" />
        
        <div ref={heroContentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="hero-anim-item flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-[#141414] border border-[#E8A317]/50 text-xs font-mono-tag text-[#E8A317] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED PRODUCER
              </span>
              <span className="text-xs font-mono-tag text-zinc-400">
                [BRYAN, TX] · [SINCE {KJ_INFO.since}]
              </span>
            </div>

            {/* Split letter entrance headline */}
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-['Space_Grotesk'] font-bold tracking-tighter text-white flex items-center">
              <span className="kj-letter inline-block">K</span>
              <span className="kj-letter inline-block">J</span>
              <span className="kj-letter inline-block text-[#E8A317]">.</span>
            </h1>

            <div className="hero-anim-item space-y-1 font-['Space_Grotesk'] text-lg sm:text-2xl font-bold tracking-tight text-zinc-300 uppercase">
              <div>UNDERGROUND MUSIC PRODUCER & STREAMER</div>
              <div className="text-[#E8A317]">CEO OF KO RECORDS ENTERTAINMENT</div>
            </div>

            <p className="hero-anim-item text-zinc-400 text-sm sm:text-base lg:text-lg max-w-xl font-['Chivo']">
              {KJ_INFO.bioVerbatim}
            </p>

            {/* Animated VU Meter Visualizer */}
            <div className="hero-anim-item bg-[#141414] border border-[#222] p-3 rounded-none flex items-center gap-2 max-w-md">
              <span className="text-[10px] font-mono-tag text-zinc-500 uppercase shrink-0">[VU-METER]</span>
              <div className="flex-1 flex items-center gap-1 h-3 overflow-hidden">
                {[45, 75, 95, 60, 85, 100, 70, 55, 80, 90, 65, 50, 90, 75, 85, 60, 40].map((h, i) => (
                  <div 
                    key={i} 
                    className="flex-1 bg-[#E8A317] animate-vu"
                    style={{ height: `${h}%`, animationDelay: `${i * 0.12}s`, animationDuration: `${1 + (i % 3) * 0.4}s` }}
                  />
                ))}
              </div>
              <span className="text-[10px] font-mono-tag text-[#E8A317] shrink-0">ONLINE</span>
            </div>

            {/* Magnetic CTA Buttons */}
            <div className="hero-anim-item flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => onNavigate('#/music')}
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 py-3.5 bg-[#E8A317] hover:bg-[#d49213] text-black font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors flex items-center gap-2 shadow-lg shadow-[#E8A317]/20 cursor-pointer"
              >
                <span>EXPLORE MUSIC</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => onNavigate('#/connect')}
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 py-3.5 bg-[#141414] hover:bg-[#1F1F1F] text-white border border-[#333] hover:border-[#E8A317] font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>DM FOR BEATS</span>
                <ExternalLink className="w-4 h-4 text-[#E8A317]" />
              </button>
            </div>

            <div className="hero-anim-item text-xs font-mono-tag text-[#E8A317]/80 pt-1">
              * Collab & features are free
            </div>
          </div>

          {/* Right Avatar / Console Card with Ken-Burns Zoom & Animated Gold Frame */}
          <div className="lg:col-span-5 flex justify-center hero-anim-item">
            <div 
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="relative w-full max-w-md bg-[#141414] border-2 border-[#E8A317]/60 p-4 shadow-2xl shadow-[#E8A317]/10 group transition-all duration-200"
            >
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#0A0A0A] border border-[#333] text-[10px] font-mono-tag text-zinc-400 z-10">
                [STUDIO DESK 01]
              </div>
              
              <div className="relative aspect-square overflow-hidden border border-[#222] mb-4 bg-[#0A0A0A]">
                <StudioImage 
                  src={KJ_INFO.avatarUrl} 
                  alt="Kezvin Johnson (KJ)"
                  fallbackText="KEZVIN JOHNSON"
                  priority={true}
                  kenBurns={true}
                  className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 pointer-events-none z-10">
                  <div className="text-xs font-mono-tag text-[#E8A317]">[CEO DOSSIER]</div>
                  <div className="text-xl font-bold font-['Space_Grotesk'] text-white">KEZVIN JOHNSON</div>
                  <div className="text-xs text-zinc-400">KO Records Entertainment</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-mono-tag">
                <div className="bg-[#0A0A0A] p-2.5 border border-[#222]">
                  <div className="text-zinc-500">HANDLE</div>
                  <div className="text-[#E8A317] font-bold">@{KJ_INFO.handle}</div>
                </div>
                <div className="bg-[#0A0A0A] p-2.5 border border-[#222]">
                  <div className="text-zinc-500">BASE</div>
                  <div className="text-white font-bold">BRYAN, TX, USA</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. VERBATIM BIO TRANSMISSION CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 relative hover:border-[#E8A317]/50 transition-colors">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [TRANSMISSION VERBATIM]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">OFFICIAL BIO STATEMENT</div>
          <blockquote className="text-base sm:text-xl font-['Space_Grotesk'] text-white italic border-l-2 border-[#E8A317] pl-4 py-1">
            "{KJ_INFO.bioVerbatim}"
          </blockquote>
        </div>
      </section>

      {/* 3. TELEMETRY STATS STRIP */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { label: 'FOLLOWERS', value: KJ_INFO.stats.followers.toLocaleString() },
            { label: 'FOLLOWING', value: KJ_INFO.stats.following.toLocaleString() },
            { label: 'TOTAL PLAYS', value: KJ_INFO.stats.plays.toLocaleString() },
            { label: 'VERIFIED SINGLES', value: KJ_INFO.stats.verifiedSingles.toString() },
            { label: 'ALBUM TRACKS', value: KJ_INFO.stats.albumTracksCount.toString() },
            { label: 'ALBUM PLAYS', value: KJ_INFO.stats.albumPlays.toLocaleString() }
          ].map((stat, i) => (
            <div key={i} className="bg-[#141414] border border-[#222] p-4 text-center hover:border-[#E8A317]/40 transition-colors">
              <div className="text-[10px] font-mono-tag text-zinc-500 mb-1">[{stat.label}]</div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-['Space_Grotesk'] font-bold text-[#E8A317] tabular-nums">
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FLAGSHIP SOUND TILES (TOP 4 BEATS) WITH TILT & KEN-BURNS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono-tag text-[#E8A317]">[VAULT HIGHLIGHTS]</div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Space_Grotesk'] font-bold tracking-tight text-white">
              FLAGSHIP SOUND TILES
            </h2>
          </div>
          <button
            onClick={() => onNavigate('#/music')}
            className="text-xs font-mono-tag text-[#E8A317] hover:underline flex items-center gap-1 self-start sm:self-auto"
          >
            VIEW ALL 233 SINGLES <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {top4Beats.map((track) => (
            <div 
              key={track.id}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bg-[#141414] border border-[#222] transition-all duration-200 group flex flex-col hover:shadow-2xl hover:shadow-[#E8A317]/15"
            >
              <div className="relative aspect-square overflow-hidden bg-[#0A0A0A]">
                <StudioImage 
                  src={track.coverUrl} 
                  alt={track.title}
                  fallbackText={track.title}
                  priority={true}
                  kenBurns={true}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 z-10">
                  <a 
                    href={track.trackUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-[#E8A317] text-black rounded-full hover:scale-110 transition-transform"
                    title="Play on BandLab"
                  >
                    <Play className="w-5 h-5 fill-black" />
                  </a>
                  {track.videoUrl && (
                    <a 
                      href={track.videoUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-[#141414] text-[#E8A317] border border-[#E8A317]/50 rounded-full hover:scale-110 transition-transform"
                      title="Watch Music Video"
                    >
                      <Video className="w-5 h-5" />
                    </a>
                  )}
                </div>
                {track.pinned && (
                  <div className="absolute top-2 left-2 bg-[#E8A317] text-black text-[10px] font-mono-tag px-2 py-0.5 font-bold z-10">
                    PINNED
                  </div>
                )}
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="text-[10px] font-mono-tag text-zinc-500">{track.date} · {track.duration}</div>
                  <h3 className="font-['Space_Grotesk'] font-bold text-white text-base mt-1 group-hover:text-[#E8A317] transition-colors line-clamp-1">
                    {track.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-zinc-900">
                  <span className="text-xs font-mono-tag text-[#E8A317]">{track.plays} PLAYS</span>
                  <a 
                    href={track.trackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono-tag text-zinc-400 hover:text-white flex items-center gap-1"
                  >
                    BandLab <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. LATEST DROPS & IN PROGRESS GRID */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Latest Drops */}
          <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono-tag text-[#E8A317]">[FRESH ARRIVALS]</div>
                <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">LATEST DROPS</h3>
              </div>
              <Flame className="w-6 h-6 text-[#E8A317]" />
            </div>

            <div className="space-y-4">
              {KJ_INFO.latestDrops.map((drop, i) => (
                <div key={i} className="bg-[#0A0A0A] border border-[#222] p-4 flex items-center justify-between gap-2 hover:border-[#E8A317]/30 transition-colors">
                  <div>
                    <div className="text-xs font-mono-tag text-zinc-500">{drop.date}</div>
                    <div className="font-['Space_Grotesk'] font-bold text-white text-base sm:text-lg">{drop.title}</div>
                  </div>
                  <span className="px-2.5 py-1 bg-[#141414] border border-[#E8A317]/40 text-xs font-mono-tag text-[#E8A317] shrink-0">
                    {drop.type}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* In Progress & Pipeline */}
          <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono-tag text-[#E8A317]">[STUDIO PIPELINE]</div>
                <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">IN PROGRESS</h3>
              </div>
              <Sparkles className="w-6 h-6 text-[#E8A317]" />
            </div>

            <div className="space-y-4">
              {KJ_INFO.inProgress.map((item, i) => (
                <div key={i} className="bg-[#0A0A0A] border border-[#222] p-4 flex items-center gap-4 hover:border-[#E8A317]/30 transition-colors">
                  <div className="w-2 h-2 bg-[#E8A317] rounded-full animate-pulse shrink-0" />
                  <div className="font-['Space_Grotesk'] font-bold text-white text-sm sm:text-base">{item}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 6. SOUND ARCHITECTURE (GENRES + TALENTS) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8">
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">[DISPATCH SPECS]</div>
          <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white mb-6">SOUND ARCHITECTURE</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#0A0A0A] border border-[#222] p-5 space-y-3">
              <div className="text-xs font-mono-tag text-zinc-500">[GENRES]</div>
              <div className="flex flex-wrap gap-2">
                {KJ_INFO.genres.map((g, i) => (
                  <span key={i} className="px-3 py-1 bg-[#141414] border border-[#333] text-sm font-mono-tag text-white">
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#0A0A0A] border border-[#222] p-5 space-y-3">
              <div className="text-xs font-mono-tag text-zinc-500">[TALENTS]</div>
              <div className="flex flex-wrap gap-2">
                {KJ_INFO.talents.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-[#141414] border border-[#333] text-sm font-mono-tag text-white">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. DM FOR BEATS BANNER */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-[#141414] via-[#1E190A] to-[#141414] border border-[#E8A317]/50 p-6 sm:p-12 text-center relative overflow-hidden">
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <div className="text-xs font-mono-tag text-[#E8A317]">[DIRECT INQUIRIES]</div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Space_Grotesk'] font-bold text-white break-words">
              DM FOR BEATS / SERIOUS INQUIRIES ONLY
            </h2>
            <p className="text-zinc-300 font-['Chivo'] text-sm sm:text-base">
              Collaborations and features are completely free. Reach out directly via Instagram or BandLab.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('#/connect')}
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 sm:px-8 py-3.5 bg-[#E8A317] hover:bg-[#d49213] text-black font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors cursor-pointer"
              >
                ACCESS CONNECT CHANNELS
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
