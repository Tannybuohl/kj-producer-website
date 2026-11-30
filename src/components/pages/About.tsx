import React from 'react';
import { KJ_INFO } from '../../data';
import { ShieldCheck, ArrowRight, Music, Disc, Mic2, Award } from 'lucide-react';
import { StudioImage } from '../StudioImage';
import { handleCardMouseMove, handleCardMouseLeave, handleMagneticMouseMove, handleMagneticMouseLeave, handleMagneticMouseEnter } from '../../utils/animations';

interface AboutProps {
  onNavigate: (path: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  return (
    <div className="space-y-16 pb-24 max-w-full overflow-x-hidden">
      
      {/* 1. IDENTITY DOSSIER */}
      <section className="pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div 
          onMouseMove={handleCardMouseMove}
          onMouseLeave={handleCardMouseLeave}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#141414] border border-[#222] p-6 sm:p-8 transition-all duration-200"
        >
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 bg-[#0A0A0A] border border-[#E8A317]/50 overflow-hidden">
              <StudioImage 
                src={KJ_INFO.avatarUrl} 
                alt="Kezvin Johnson"
                fallbackText="KEZVIN JOHNSON"
                priority={true}
                kenBurns={true}
                className="w-full h-full object-cover grayscale contrast-125"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 bg-[#0A0A0A] border border-[#E8A317] text-xs font-mono-tag text-[#E8A317] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> VERIFIED PRODUCER
              </span>
              <span className="text-xs font-mono-tag text-zinc-400">[SINCE {KJ_INFO.since}]</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-['Space_Grotesk'] font-bold text-white break-words">
              {KJ_INFO.name} <span className="text-[#E8A317]">({KJ_INFO.tag})</span>
            </h1>

            <div className="text-lg sm:text-xl font-['Space_Grotesk'] text-[#E8A317] font-bold uppercase">
              {KJ_INFO.title} · {KJ_INFO.role}
            </div>

            <p className="text-zinc-300 font-['Chivo'] text-sm sm:text-base">
              Operating out of Bryan, Texas since 2018. CEO of KO Records Entertainment, producing underground hip hop and trap beats, and streaming audio creations for serious creators.
            </p>
          </div>
        </div>
      </section>

      {/* 2. VERBATIM BIO CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 relative">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [OFFICIAL BIO]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">VERBATIM TRANSMISSION</div>
          <blockquote className="text-base sm:text-xl font-['Space_Grotesk'] text-white italic border-l-2 border-[#E8A317] pl-4 py-1">
            "{KJ_INFO.bioVerbatim}"
          </blockquote>
        </div>
      </section>

      {/* 3. HIS STORY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono-tag text-[#E8A317]">[ARTIST BIOGRAPHY & ARCHIVE ORIGIN]</div>
          <h2 className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-white">THE KO RECORDS FOUNDATION</h2>
          
          <div className="space-y-4 text-zinc-300 font-['Chivo'] text-sm sm:text-base leading-relaxed">
            <p>
              Kezvin Johnson, known professionally as KJ (@kjonthebeat_ceo), is an underground music producer, beatmaker, audio streamer, and the founder and Chief Executive Officer of KO Records Entertainment. Based in Bryan, Texas, KJ has been building his independent catalog since 2018.
            </p>
            <p>
              Unlike performing vocalists or touring singers, KJ's core craft centers entirely on underground music production, rhythm creation, audio engineering, and beatmaking. His prolific output is reflected in 233 verified singles, 14 studio albums and tapes, and 165 archived album tracks totaling thousands of plays across BandLab and streaming networks.
            </p>
            <p>
              Operating under a strict policy of serious inquiries only, KJ maintains an open collaboration stance, offering free collabs and features for dedicated artists who align with the KO Records aesthetic.
            </p>
          </div>
        </div>
      </section>

      {/* 4. TELEMETRY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#141414] border border-[#222] p-5 text-center">
            <div className="text-xs font-mono-tag text-zinc-500">[FOLLOWERS]</div>
            <div className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-[#E8A317] mt-1">{KJ_INFO.stats.followers.toLocaleString()}</div>
          </div>
          <div className="bg-[#141414] border border-[#222] p-5 text-center">
            <div className="text-xs font-mono-tag text-zinc-500">[FOLLOWING]</div>
            <div className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-[#E8A317] mt-1">{KJ_INFO.stats.following.toLocaleString()}</div>
          </div>
          <div className="bg-[#141414] border border-[#222] p-5 text-center">
            <div className="text-xs font-mono-tag text-zinc-500">[TOTAL PLAYS]</div>
            <div className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-[#E8A317] mt-1">{KJ_INFO.stats.plays.toLocaleString()}</div>
          </div>
          <div className="bg-[#141414] border border-[#222] p-5 text-center">
            <div className="text-xs font-mono-tag text-zinc-500">[ESTABLISHED]</div>
            <div className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-[#E8A317] mt-1">{KJ_INFO.since}</div>
          </div>
        </div>
      </section>

      {/* 5. DISCOGRAPHIC INFRASTRUCTURE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono-tag text-[#E8A317]">[CATALOG METRICS]</div>
          <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">DISCOGRAPHIC INFRASTRUCTURE</h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0A0A0A] border border-[#333] p-6 space-y-2">
              <div className="text-xs font-mono-tag text-[#E8A317]">233 VERIFIED SINGLES</div>
              <div className="text-zinc-300 text-sm">Extensive beat catalogue and freestyle releases archived on BandLab.</div>
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] p-6 space-y-2">
              <div className="text-xs font-mono-tag text-[#E8A317]">14 ALBUMS & TAPES</div>
              <div className="text-zinc-300 text-sm">Full-length projects, EPs, and drill mixtapes.</div>
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] p-6 space-y-2">
              <div className="text-xs font-mono-tag text-[#E8A317]">165 ALBUM TRACKS</div>
              <div className="text-zinc-300 text-sm">Archived tracklists spanning studio sessions and projects.</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. MUSICAL INFLUENCES WALL WITH TILT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono-tag text-[#E8A317]">[INSPIRATION VAULT]</div>
          <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">MUSICAL INFLUENCES</h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {KJ_INFO.influences.map((inf, i) => (
              <div 
                key={i} 
                onMouseMove={handleCardMouseMove}
                onMouseLeave={handleCardMouseLeave}
                className="bg-[#0A0A0A] border border-[#333] p-4 text-center transition-all duration-200"
              >
                <div className="text-[10px] font-mono-tag text-zinc-500 mb-1">INFLUENCE 0{i+1}</div>
                <div className="font-['Space_Grotesk'] font-bold text-white text-sm sm:text-base">{inf}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA TO CONNECT */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-[#141414] border border-[#E8A317]/50 p-6 sm:p-8 space-y-4">
          <div className="text-xs font-mono-tag text-[#E8A317]">[READY TO CONNECT]</div>
          <h3 className="text-2xl sm:text-3xl font-['Space_Grotesk'] font-bold text-white">WORK WITH KJ</h3>
          <p className="text-zinc-400 max-w-md mx-auto text-sm sm:text-base">Serious inquiries only. Free collaborations and feature opportunities available.</p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('#/connect')}
              onMouseMove={handleMagneticMouseMove}
              onMouseLeave={handleMagneticMouseLeave}
              onMouseEnter={handleMagneticMouseEnter}
              className="px-6 sm:px-8 py-3.5 bg-[#E8A317] hover:bg-[#d49213] text-black font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              <span>ACCESS CONNECT CHANNELS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
