import React from 'react';

export function Marquee() {
  const text = "KJ - KO RECORDS ENTERTAINMENT - BRYAN TX - DM FOR BEATS - COLLAB & FEATURES ARE FREE -";
  return (
    <div className="bg-[#141414] border-y border-[#E8A317]/30 py-2.5 overflow-hidden whitespace-nowrap">
      <div className="inline-block animate-[marquee_25s_linear_infinite] text-xs font-mono-tag font-bold tracking-widest text-[#E8A317]">
        <span>{text} &nbsp;&nbsp;&nbsp;&nbsp; {text} &nbsp;&nbsp;&nbsp;&nbsp; {text}</span>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  );
}
