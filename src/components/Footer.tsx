import React from 'react';
import { KJ_INFO } from '../data';
import { Disc, ExternalLink } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#1A1A1A] pt-12 pb-16 text-zinc-400 font-['Chivo',sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Col 1 */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#141414] border border-[#E8A317] flex items-center justify-center text-[#E8A317]">
                <Disc className="w-4 h-4" />
              </div>
              <span className="font-['Space_Grotesk'] text-lg font-bold text-white tracking-wider">
                KJ - KO RECORDS ENTERTAINMENT
              </span>
            </div>
            <p className="text-sm text-zinc-300 max-w-md">
              {KJ_INFO.bioVerbatim}
            </p>
            <div className="text-xs font-mono-tag text-[#E8A317]">
              STATION: BRYAN, TX, USA // SINCE 2018
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <h4 className="font-['Space_Grotesk'] text-xs font-bold tracking-widest text-zinc-500 uppercase font-mono-tag">
              [DIRECT CHANNELS]
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={KJ_INFO.socials.bandlab} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8A317] transition-colors flex items-center gap-1.5">
                  BandLab (@{KJ_INFO.handle}) <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={KJ_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8A317] transition-colors flex items-center gap-1.5">
                  Instagram <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={KJ_INFO.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8A317] transition-colors flex items-center gap-1.5">
                  YouTube (@korecords2.0) <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a href={KJ_INFO.socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-[#E8A317] transition-colors flex items-center gap-1.5">
                  TikTok <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <h4 className="font-['Space_Grotesk'] text-xs font-bold tracking-widest text-zinc-500 uppercase font-mono-tag">
              [VAULT STATS]
            </h4>
            <div className="space-y-1 text-xs font-mono-tag text-zinc-300">
              <div>SINGLES: {KJ_INFO.stats.verifiedSingles} VERIFIED</div>
              <div>ALBUMS: {KJ_INFO.stats.albumsCount} PROJECTS</div>
              <div>TRACKS: {KJ_INFO.stats.albumTracksCount} ARCHIVED</div>
              <div>TOTAL PLAYS: {KJ_INFO.stats.plays.toLocaleString()}</div>
            </div>
          </div>

        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono-tag text-zinc-500">
          <div>
            KO RECORDS ENTERTAINMENT
          </div>
          <div className="mt-4 sm:mt-0 text-[#E8A317]">
            BRYAN, TX, USA — BANDLAB @{KJ_INFO.handle}
          </div>
        </div>
      </div>
    </footer>
  );
}
