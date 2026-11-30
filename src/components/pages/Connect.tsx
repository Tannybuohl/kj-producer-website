import React from 'react';
import { KJ_INFO } from '../../data';
import { ExternalLink, ShieldCheck, Send, MessageSquare, Radio, Disc } from 'lucide-react';
import { handleCardMouseMove, handleCardMouseLeave, handleMagneticMouseMove, handleMagneticMouseLeave, handleMagneticMouseEnter } from '../../utils/animations';

export function Connect() {
  const channels = [
    {
      name: 'BandLab',
      role: 'Primary Hub & Verified Producer',
      handle: `@${KJ_INFO.handle}`,
      url: KJ_INFO.socials.bandlab,
      description: 'Primary audio publishing hub hosting all 233 verified singles, albums, and active streaming tracks.'
    },
    {
      name: 'Instagram',
      role: 'Direct DM Inbox',
      handle: `@${KJ_INFO.handle}`,
      url: KJ_INFO.socials.instagram,
      description: 'Official direct messaging channel for beat inquiries, serious collaborations, and studio projects.'
    },
    {
      name: 'YouTube',
      role: 'Official Visuals & Audio',
      handle: '@korecords2.0',
      url: KJ_INFO.socials.youtube,
      description: '@korecords2.0 - official visuals & audio'
    },
    {
      name: 'TikTok',
      role: 'Short-Form Audio & Clips',
      handle: `@${KJ_INFO.handle}`,
      url: KJ_INFO.socials.tiktok,
      description: `@${KJ_INFO.handle}`
    },
    {
      name: 'SoundCloud',
      role: 'Underground Vault',
      handle: 'realkjonthebeat',
      url: KJ_INFO.socials.soundcloud,
      description: 'realkjonthebeat'
    },
    {
      name: 'Linktree',
      role: 'Official Links Hub',
      handle: 'realkjonthebeat',
      url: KJ_INFO.socials.linktree,
      description: 'Centralized directory connecting to all verified KO Records destinations.'
    }
  ];

  return (
    <div className="space-y-16 pb-24 max-w-full overflow-x-hidden">
      
      {/* 1. HEADER */}
      <section className="pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [DIRECT DISPATCH]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">[COMMUNICATION PORTS]</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-['Space_Grotesk'] font-bold text-white mb-4 break-words">
            CONNECT & DIRECT CHANNELS
          </h1>
          <div className="flex flex-wrap gap-3 text-xs font-mono-tag text-zinc-300">
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-1.5">STATION: BRYAN, TX, USA</div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-1.5">SINCE {KJ_INFO.since}</div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-1.5">CEO: KO RECORDS ENTERTAINMENT</div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-1.5 text-[#E8A317]">1,597 FOLLOWERS</div>
          </div>
        </div>
      </section>

      {/* 2. DM FOR BEATS CENTERPIECE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-[#141414] via-[#1E190A] to-[#141414] border border-[#E8A317] p-6 sm:p-12 relative overflow-hidden">
          <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-black/60 border border-[#E8A317]/50 text-xs font-mono-tag text-[#E8A317]">
            <Radio className="w-3.5 h-3.5 animate-pulse" /> LIVE INBOX
          </div>

          <div className="max-w-2xl space-y-6">
            <div className="text-xs font-mono-tag text-[#E8A317]">[PRIMARY DIRECTIVE]</div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-['Space_Grotesk'] font-bold text-white break-words">
              DM FOR BEATS / SERIOUS INQUIRIES ONLY
            </h2>
            <p className="text-zinc-300 font-['Chivo'] text-sm sm:text-base">
              Collaborations and features are completely free. Reach out via Instagram DM or BandLab messaging for custom beats, production inquiries, and studio projects.
            </p>

            <div className="bg-[#0A0A0A] border border-[#222] p-4 space-y-2 text-xs font-mono-tag text-zinc-400">
              <div className="text-white font-bold">[CHANNELS AVAILABLE]</div>
              <div>· Custom Beats & Instrumental Inquiries</div>
              <div>· Underground Collaborations (Free Policy)</div>
              <div>· KO Records Feature Requests</div>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href={KJ_INFO.socials.instagram} 
                target="_blank" 
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 py-3.5 bg-[#E8A317] hover:bg-[#d49213] text-black font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>TRANSMIT DM (INSTAGRAM)</span>
                <Send className="w-4 h-4" />
              </a>

              <a 
                href={KJ_INFO.socials.bandlab} 
                target="_blank" 
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 py-3.5 bg-[#141414] hover:bg-[#1F1F1F] text-white border border-[#333] hover:border-[#E8A317] font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>MESSAGE ON BANDLAB</span>
                <ExternalLink className="w-4 h-4 text-[#E8A317]" />
              </a>

              <a 
                href={KJ_INFO.socials.tiktok} 
                target="_blank" 
                rel="noopener noreferrer"
                onMouseMove={handleMagneticMouseMove}
                onMouseLeave={handleMagneticMouseLeave}
                onMouseEnter={handleMagneticMouseEnter}
                className="px-6 py-3.5 bg-[#141414] hover:bg-[#1F1F1F] text-white border border-[#333] hover:border-[#E8A317] font-['Space_Grotesk'] font-bold tracking-wider text-sm transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>MESSAGE ON TIKTOK</span>
                <ExternalLink className="w-4 h-4 text-[#E8A317]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OFFICIAL DIRECT CHANNELS (6 CARDS WITH TILT) */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="text-xs font-mono-tag text-[#E8A317]">[OFFICIAL CHANNELS DIRECTORY]</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((chan, i) => (
            <div 
              key={i} 
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              className="bg-[#141414] border border-[#222] transition-all duration-200 p-6 flex flex-col justify-between space-y-4 hover:shadow-xl hover:shadow-[#E8A317]/10"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-tag text-[#E8A317]">CHANNEL 0{i+1}</span>
                  <ShieldCheck className="w-4 h-4 text-[#E8A317]" />
                </div>
                <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">{chan.name}</h3>
                <div className="text-xs font-mono-tag text-zinc-400">{chan.role}</div>
                <div className="text-xs font-mono-tag text-[#E8A317]">{chan.handle}</div>
                <p className="text-sm text-zinc-300 pt-2">{chan.description}</p>
              </div>

              <div className="pt-4 border-t border-zinc-900">
                <a 
                  href={chan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 bg-[#0A0A0A] hover:bg-[#E8A317] hover:text-black border border-[#333] text-xs font-mono-tag text-white transition-colors flex items-center justify-center gap-2"
                >
                  <span>ACCESS {chan.name.toUpperCase()}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. VERBATIM BIO TRANSMISSION CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#262626] p-6 sm:p-8 relative">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [VERIFIED BIO]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">OFFICIAL TRANSMISSION</div>
          <blockquote className="text-base sm:text-xl font-['Space_Grotesk'] text-white italic border-l-2 border-[#E8A317] pl-4 py-1">
            "{KJ_INFO.bioVerbatim}"
          </blockquote>
        </div>
      </section>

      {/* 5. DIRECT DISPATCH FACTS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
          <div className="text-xs font-mono-tag text-[#E8A317]">[STATION METRICS]</div>
          <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">DIRECT DISPATCH FACTS</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-mono-tag">
            <div className="bg-[#0A0A0A] border border-[#333] p-4">
              <div className="text-zinc-500">STATION LOCATION</div>
              <div className="text-white font-bold text-sm mt-1">BRYAN, TX, USA</div>
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] p-4">
              <div className="text-zinc-500">INBOX CHANNEL</div>
              <div className="text-[#E8A317] font-bold text-sm mt-1">DIRECT DM INBOX</div>
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] p-4">
              <div className="text-zinc-500">COLLAB POLICY</div>
              <div className="text-white font-bold text-sm mt-1">FEATURES ARE FREE</div>
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] p-4">
              <div className="text-zinc-500">SYSTEM STATUS</div>
              <div className="text-[#E8A317] font-bold text-sm mt-1">READY TO RECEIVE</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. KO RECORDS ENTERTAINMENT FOOTER CARD */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        <div className="bg-[#141414] border border-[#E8A317]/30 p-8 space-y-3">
          <div className="w-10 h-10 bg-[#0A0A0A] border border-[#E8A317] mx-auto flex items-center justify-center text-[#E8A317]">
            <Disc className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-['Space_Grotesk'] font-bold text-white">KO RECORDS ENTERTAINMENT</h3>
          <div className="text-xs font-mono-tag text-[#E8A317]">BRYAN, TX · SINCE 2018 · @{KJ_INFO.handle}</div>
        </div>
      </section>

    </div>
  );
}
