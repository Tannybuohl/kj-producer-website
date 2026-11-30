import React, { useState } from 'react';
import { ALBUMS, KJ_INFO } from '../../data';
import { Disc, ExternalLink, ChevronDown, ChevronUp, Sparkles, Flame } from 'lucide-react';

export function Albums() {
  const [expandedAlbumId, setExpandedAlbumId] = useState<number | null>(1); // default expand first album

  const toggleAlbum = (id: number) => {
    setExpandedAlbumId(expandedAlbumId === id ? null : id);
  };

  return (
    <div className="space-y-16 pb-24 max-w-full overflow-x-hidden">
      
      {/* 1. HEADER & TOTALS */}
      <section className="pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-[#141414] border border-[#222] p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-[#E8A317] text-black text-[10px] font-mono-tag px-3 py-1 font-bold">
            [VAULT DISCOGRAPHY]
          </div>
          <div className="text-xs font-mono-tag text-[#E8A317] mb-2">[PROJECTS & TAPES]</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-['Space_Grotesk'] font-bold text-white mb-4 break-words">
            DISCOGRAPHY / ALBUMS & MIXTAPES
          </h1>
          <div className="flex flex-wrap gap-3 pt-2">
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-2 text-xs font-mono-tag text-zinc-300">
              <span className="text-[#E8A317] font-bold text-base">{KJ_INFO.stats.albumsCount}</span> ALBUMS & TAPES
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-2 text-xs font-mono-tag text-zinc-300">
              <span className="text-[#E8A317] font-bold text-base">{KJ_INFO.stats.albumTracksCount}</span> ALBUM TRACKS
            </div>
            <div className="bg-[#0A0A0A] border border-[#333] px-3 py-2 text-xs font-mono-tag text-zinc-300">
              <span className="text-[#E8A317] font-bold text-base">{KJ_INFO.stats.albumPlays.toLocaleString()}</span> ALBUM PLAYS
            </div>
          </div>
        </div>
      </section>

      {/* 2. ARCHIVAL SPOTLIGHTS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-xs font-mono-tag text-[#E8A317] mb-4">[ARCHIVAL SPOTLIGHTS]</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Spotlight 1: Life Is A Gamble */}
          <div className="bg-[#141414] border border-[#E8A317]/40 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-[#E8A317] text-black text-[10px] font-mono-tag font-bold">
                TOP-STREAMED ALBUM (1,171 PLAYS)
              </span>
              <span className="text-xs font-mono-tag text-zinc-400">26 Feb 2024</span>
            </div>
            <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">Life Is A Gamble</h3>
            <p className="text-xs font-mono-tag text-zinc-400">20 Tracks · 1,171 Total Plays</p>
            <p className="text-sm text-zinc-300">
              Top-streamed album with 1,171 plays, 20 tracks, released 26 Feb 2024.
            </p>
          </div>

          {/* Spotlight 2: Bryaghanistan */}
          <div className="bg-[#141414] border border-[#E8A317]/40 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-[#E8A317] text-black text-[10px] font-mono-tag font-bold">
                FIRST DRILL MIXTAPE
              </span>
              <span className="text-xs font-mono-tag text-zinc-400">~30 May 2024</span>
            </div>
            <h3 className="text-2xl font-['Space_Grotesk'] font-bold text-white">Bryaghanistan</h3>
            <p className="text-xs font-mono-tag text-zinc-400">21 Tracks · 688 Total Plays</p>
            <p className="text-sm text-zinc-300">
              First drill mixtape, 688 plays, 21 tracks, featuring Kasinatra, Tarzan, XP, Lil Dan, Cap6ix.
            </p>
          </div>

        </div>
      </section>

      {/* 3. COMPLETE CATALOGUE GRID & EXPANDABLE TRACKLISTS */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
        <div className="text-xs font-mono-tag text-[#E8A317]">[COMPLETE CATALOGUE (14 PROJECTS)]</div>

        <div className="space-y-4">
          {ALBUMS.map((album) => {
            const isExpanded = expandedAlbumId === album.id;
            const albumBandLabUrl = `https://www.bandlab.com/kjonthebeat_ceo/albums/${album.albumId}`;

            return (
              <div 
                key={album.id}
                className={`bg-[#141414] border transition-colors ${
                  isExpanded ? 'border-[#E8A317]' : 'border-[#222] hover:border-zinc-700'
                }`}
              >
                {/* Album Header Bar */}
                <div 
                  onClick={() => toggleAlbum(album.id)}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-[#0A0A0A] border border-[#333] shrink-0 overflow-hidden">
                      <img 
                        src={album.coverUrl} 
                        alt={album.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-[#1A1A1A] text-[#E8A317] text-xs font-bold p-1 text-center"><span>${album.title}</span></div>`;
                          }
                        }}
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-[#0A0A0A] border border-[#333] text-[10px] font-mono-tag text-[#E8A317]">
                          {album.type.toUpperCase()}
                        </span>
                        <span className="text-xs font-mono-tag text-zinc-400">{album.date}</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-['Space_Grotesk'] font-bold text-white mt-1">
                        {album.title}
                      </h3>
                      <div className="text-xs font-mono-tag text-zinc-400 mt-1">
                        {album.trackCount} TRACKS · {album.plays} PLAYS
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center">
                    <a 
                      href={albumBandLabUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-2 bg-[#0A0A0A] hover:bg-[#E8A317] hover:text-black border border-[#333] text-xs font-mono-tag text-zinc-300 transition-colors flex items-center gap-1.5"
                    >
                      <span>BandLab Album</span> <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <button 
                      className="p-2 bg-[#0A0A0A] border border-[#333] text-zinc-300 hover:text-[#E8A317]"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Expanded Tracklist */}
                {isExpanded && (
                  <div className="border-t border-[#222] bg-[#0E0E0E] p-6 space-y-6 animate-fadeIn overflow-hidden">
                    
                    {album.description && (
                      <blockquote className="text-sm font-['Chivo'] italic text-amber-300/90 border-l-2 border-[#E8A317] pl-4 py-1 bg-[#141414]/50 p-3">
                        {album.description}
                      </blockquote>
                    )}

                    <div className="text-xs font-mono-tag text-[#E8A317]">[VERIFIED TRACKLIST ({album.tracks.length} TRACKS SHOWN)]</div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {album.tracks.map((track, idx) => {
                        const hasNoCover = !track.coverUuid || track.coverUrl === undefined;
                        const isSpecialTile = track.title === "Not Lookin For Love" || track.title === "I Aint Done Yet" || track.title === "Rush Hour";

                        return (
                          <div key={idx} className="bg-[#141414] border border-[#222] p-3 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-[#0A0A0A] border border-[#333] shrink-0 overflow-hidden flex items-center justify-center">
                                {isSpecialTile || hasNoCover ? (
                                  <div className="text-[9px] font-mono-tag text-[#E8A317] text-center p-0.5">TILE</div>
                                ) : (
                                  <img 
                                    src={track.coverUrl} 
                                    alt={track.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                      const parent = (e.target as HTMLElement).parentElement;
                                      if (parent) {
                                        parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-[#1A1A1A] text-[#E8A317] text-[10px]">KJ</div>`;
                                      }
                                    }}
                                  />
                                )}
                              </div>
                              <div>
                                <div className="text-xs font-mono-tag text-zinc-500">#{idx + 1}</div>
                                <div className="font-['Space_Grotesk'] font-bold text-white text-sm">{track.title}</div>
                              </div>
                            </div>

                            <div className="text-right text-xs font-mono-tag">
                              <div className="text-[#E8A317]">{track.plays} PLAYS</div>
                              <div className="text-zinc-500">{track.duration}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="text-xs font-mono-tag text-zinc-500 italic pt-2">
                      * More tracks exist on BandLab. Album tracks link directly to the album container on BandLab.
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. FOOTER NOTE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center pt-8">
        <div className="bg-[#141414] border border-[#222] p-6 text-xs font-mono-tag text-zinc-400">
          ALL BEATS COMPOSED AND ENGINEERED BY KJ, KO RECORDS ENTERTAINMENT VAULT, BRYAN TX.
        </div>
      </section>

    </div>
  );
}
