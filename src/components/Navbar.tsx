import React from 'react';

interface NavbarProps {
  onLaunchWarRoom: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onLaunchWarRoom }) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#071120]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] rounded-sm"
        >
          VyapaarOS AI
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#94A3B8]"
        >
          <a
            href="#war-room"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#00D4FF]"
          >
            War Room
          </a>
          <a
            href="#superlinked-sie"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#00FF99]"
          >
            Superlinked SIE
          </a>
          <a
            href="#memory-graph"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#00D4FF]"
          >
            Memory Graph
          </a>
          <a
            href="#simulator"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#A855F7]"
          >
            Simulator
          </a>
          <a
            href="#results"
            className="hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 underline-offset-8 hover:underline decoration-[#00FF99]"
          >
            Results
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onLaunchWarRoom}
            className="px-4 py-2 text-xs font-semibold text-[#071120] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071120]"
          >
            Launch War Room
          </button>
        </div>
      </div>
    </header>
  );
};
