import React, { useState } from 'react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackText?: string;
  priority?: boolean;
  kenBurns?: boolean;
}

export function StudioImage({ src, alt, className = '', fallbackText = 'KJ', priority = false, kenBurns = false }: StudioImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className={`w-full h-full flex items-center justify-center bg-[#141414] text-[#E8A317] font-['Space_Grotesk'] font-bold text-sm sm:text-base p-2 text-center border border-[#333] ${className}`}>
        <span>{fallbackText}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#141414] ${className}`}>
      {/* Skeleton / shimmer placeholder */}
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#221c0e] to-[#141414] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        {...(priority ? { fetchPriority: 'high' } : {})}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${kenBurns ? 'animate-kenburns' : 'hover:scale-105 transition-transform duration-700'}`}
      />
      <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          50% { transform: scale(1.08); }
          100% { transform: scale(1); }
        }
        .animate-kenburns {
          animation: kenburns 12s infinite ease-in-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-kenburns {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
