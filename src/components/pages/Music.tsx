import React, { useState } from 'react';
import { TOP_SINGLES, STREAMING_ELSEWHERE, KJ_INFO } from '../../data';
import { Search, Play, ExternalLink, Video, ShieldCheck, Flame, Sparkles } from 'lucide-react';

export function Music() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'pinned' | 'video'>('all');

  const filteredSingles = TOP_SINGLES.filter((track) => {
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (filterType === 'pinned') return matchesSearch && track.pinned;
    if (filterType === 'video') return matchesSearch && track.videoUrl;
    return matchesSearch;
  });

  return (
    <div className="space-y-16 pb-24 max-w-full overflow-x-hidden">
      
      {/* 1. HEADER & TOTALS */}
      <section className="pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [ARCHIVE VAULT]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">[MASTER CATALOG]</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-['Space_Grotesk'] font-bold text-white mb-4 break-words">
            SINGLES & BEATS ARCHIVE
          </h1>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-2 text-xs font-mono-tag text-zinc-300">
              <span className="text-[#E8A317] font-bold text-base">{KJ_INFO.stats.verifiedSingles}</span> VERIFIED SINGLES
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-2 text-xs font-mono-tag text-zinc-300">
              <span className="text-[#E8A317] font-bold text-base">{KJ_INFO.stats.singlesPlays.toLocaleString()}</span> TOTAL PLAYS
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEARCH & FILTER CHIPS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-[#141414] border border-[#222] p-4">
          
          {/* Search box */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text"
              placeholder="Search singles by title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0A0A0A] border border-[#333] text-white pl-10 pr-4 py-2 text-sm font-['Chivo'] focus:outline-none focus:border-[#E8A317]"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 text-xs font-mono-tag transition-colors whitespace-nowrap ${
                filterType === 'all' 
                  ? 'bg-[#E8A317] text-black font-bold' 
                  : 'bg-[#0A0A0A] text-zinc-300 border border-[#333] hover:border-[#E8A317]'
              }`}
            >
              ALL SINGLES
            </button>
            <button
              onClick={() => setFilterType('pinned')}
              className={`px-4 py-2 text-xs font-mono-tag transition-colors whitespace-nowrap ${
                filterType === 'pinned' 
                  ? 'bg-[#E8A317] text-black font-bold' 
                  : 'bg-[#0A0A0A] text-zinc-300 border border-[#333] hover:border-[#E8A317]'
              }`}
            >
              PINNED
            </button>
            <button
              onClick={() => setFilterType('video')}
              className={`px-4 py-2 text-xs font-mono-tag transition-colors whitespace-nowrap ${
                filterType === 'video' 
                  ? 'bg-[#E8A317] text-black font-bold' 
                  : 'bg-[#0A0A0A] text-zinc-300 border border-[#333] hover:border-[#E8A317]'
              }`}
            >
              HAS VIDEO
            </button>
          </div>

        </div>
      </section>

      {/* 3. TOP 20 SINGLES: STACKED CARDS ON MOBILE (<768px), TABLE ON DESKTOP */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#222] flex items-center justify-between">
            <div className="text-xs font-mono-tag text-[#E8A317]">[TOP 20 RANKED VAULT]</div>
            <div className="text-xs font-mono-tag text-zinc-500">{filteredSingles.length} TRACKS</div>
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#222] bg-[#0A0A0A] text-[11px] font-mono-tag text-zinc-400">
                  <th className="py-3 px-4 w-16">#</th>
                  <th className="py-3 px-4">COVER & TITLE</th>
                  <th className="py-3 px-4">PLAYS</th>
                  <th className="py-3 px-4">DATE</th>
                  <th className="py-3 px-4">DURATION</th>
                  <th className="py-3 px-4 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1E1E1E] text-sm">
                {filteredSingles.map((track) => (
                  <tr key={track.id} className="hover:bg-[#1A1A1A] transition-colors group">
                    <td className="py-3 px-4 font-mono-tag text-zinc-500">
                      {track.id < 10 ? `0${track.id}` : track.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0A0A0A] border border-[#333] shrink-0 overflow-hidden">
                          <img 
                            src={track.coverUrl} 
                            alt={track.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              const parent = (e.target as HTMLElement).parentElement;
                              if (parent) {
                                parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-[#1A1A1A] text-[#E8A317] text-xs font-bold">KJ</div>`;
                              }
                            }}
                          />
                        </div>
                        <div>
                          <div className="font-['Space_Grotesk'] font-bold text-white group-hover:text-[#E8A317] transition-colors flex items-center gap-2 flex-wrap">
                            <span>{track.title}</span>
                            {track.pinned && (
                              <span className="px-1.5 py-0.5 bg-[#E8A317] text-black text-[9px] font-mono-tag font-bold">
                                PINNED
                              </span>
                            )}
                            {track.videoUrl && (
                              <span className="px-1.5 py-0.5 bg-[#E8A317]/20 text-[#E8A317] border border-[#E8A317]/50 text-[9px] font-mono-tag font-bold">
                                VIDEO
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono-tag text-zinc-500">BANDLAB RELEASE</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono-tag text-[#E8A317]">{track.plays}</td>
                    <td className="py-3 px-4 font-mono-tag text-zinc-400 text-xs">{track.date}</td>
                    <td className="py-3 px-4 font-mono-tag text-zinc-400 text-xs">{track.duration}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={track.trackUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 bg-[#0A0A0A] hover:bg-[#E8A317] hover:text-black border border-[#333] text-xs font-mono-tag text-zinc-300 transition-colors flex items-center gap-1"
                          title="BandLab"
                        >
                          <span>Play</span> <ExternalLink className="w-3 h-3" />
                        </a>
                        {track.videoUrl && (
                          <a 
                            href={track.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-2.5 py-1 bg-[#141414] hover:bg-[#E8A317] hover:text-black border border-[#E8A317]/50 text-xs font-mono-tag text-[#E8A317] transition-colors flex items-center gap-1"
                            title="Music Video"
                          >
                            <span>Video</span> <Video className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Card View (<768px) */}
          <div className="md:hidden divide-y divide-[#222] p-4 space-y-4">
            {filteredSingles.map((track) => (
              <div key={track.id} className="bg-[#0A0A0A] border border-[#222] p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#141414] border border-[#333] shrink-0 overflow-hidden">
                      <img 
                        src={track.coverUrl} 
                        alt={track.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-[#1A1A1A] text-[#E8A317] text-xs font-bold">KJ</div>`;
                          }
                        }}
                      />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono-tag text-zinc-500">#{track.id < 10 ? `0${track.id}` : track.id}</div>
                      <h4 className="font-['Space_Grotesk'] font-bold text-white text-base leading-snug">{track.title}</h4>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    {track.pinned && (
                      <span className="px-1.5 py-0.5 bg-[#E8A317] text-black text-[9px] font-mono-tag font-bold">
                        PINNED
                      </span>
                    )}
                    {track.videoUrl && (
                      <span className="px-1.5 py-0.5 bg-[#E8A317]/20 text-[#E8A317] border border-[#E8A317]/50 text-[9px] font-mono-tag font-bold">
                        VIDEO
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs font-mono-tag py-2 border-y border-zinc-900">
                  <div>
                    <span className="text-zinc-500 block">PLAYS</span>
                    <span className="text-[#E8A317] font-bold">{track.plays}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">DATE</span>
                    <span className="text-zinc-300">{track.date}</span>
                  </div>
                  <div>
                    <span className="text-zinc-500 block">DURATION</span>
                    <span className="text-zinc-300">{track.duration}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <a 
                    href={track.trackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 bg-[#141414] hover:bg-[#E8A317] hover:text-black border border-[#333] text-xs font-mono-tag text-center text-zinc-200 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Play on BandLab</span> <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  {track.videoUrl && (
                    <a 
                      href={track.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-[#141414] hover:bg-[#E8A317] hover:text-black border border-[#E8A317]/50 text-xs font-mono-tag text-[#E8A317] transition-colors flex items-center justify-center gap-1.5"
                    >
                      <span>Video</span> <Video className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. LATEST DROPS & IN PROGRESS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono-tag text-[#E8A317]">[SPOTLIGHT]</div>
            <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">LATEST DROPS SPOTLIGHT</h3>
            <div className="space-y-3">
              {KJ_INFO.latestDrops.map((drop, i) => (
                <div key={i} className="bg-[#0A0A0A] border border-[#222] p-4 flex justify-between items-center gap-2">
                  <div>
                    <div className="text-xs font-mono-tag text-zinc-500">{drop.date}</div>
                    <div className="font-['Space_Grotesk'] font-bold text-white text-base sm:text-lg">{drop.title}</div>
                  </div>
                  <span className="text-xs font-mono-tag text-[#E8A317] shrink-0">{drop.type}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-4">
            <div className="text-xs font-mono-tag text-[#E8A317]">[PIPELINE]</div>
            <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">IN PROGRESS</h3>
            <div className="space-y-3">
              {KJ_INFO.inProgress.map((item, i) => (
                <div key={i} className="bg-[#0A0A0A] border border-[#222] p-4 flex items-center gap-3">
                  <div className="w-2 h-2 bg-[#E8A317] rounded-full animate-pulse shrink-0" />
                  <div className="font-['Space_Grotesk'] font-bold text-white text-sm sm:text-base">{item}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. STREAMING ELSEWHERE SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 space-y-6">
          <div>
            <div className="text-xs font-mono-tag text-[#E8A317]">[OFF-BANDLAB CHANNELS]</div>
            <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">STREAMING ELSEWHERE</h3>
            <p className="text-zinc-400 text-sm mt-1">Official releases published across Spotify, Apple Music, YouTube Music, and SoundCloud.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {STREAMING_ELSEWHERE.map((item, i) => (
              <div key={i} className="bg-[#0A0A0A] border border-[#222] p-4 flex flex-col justify-between space-y-3 hover:border-[#E8A317]/50 transition-colors">
                <div>
                  <div className="text-[10px] font-mono-tag text-[#E8A317]">{item.platform}</div>
                  <h4 className="font-['Space_Grotesk'] font-bold text-white text-base mt-1">{item.title}</h4>
                  <div className="text-xs text-zinc-400 mt-0.5">{item.type}</div>
                  {item.note && (
                    <p className="text-xs text-amber-300/80 mt-2 italic border-l border-[#E8A317] pl-2">{item.note}</p>
                  )}
                </div>

                <a 
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tag text-[#E8A317] hover:underline pt-2 border-t border-zinc-900"
                >
                  <span>Stream Release</span> <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
