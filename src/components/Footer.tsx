import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060E1B] py-12">
      <div className="mx-auto max-w-[1320px] px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="font-display text-lg font-bold text-[#F8FAFC]">
            VyapaarOS AI
          </div>
          <p className="mt-1 text-xs text-[#94A3B8]">
            Autonomous Business Decision Engine for India&apos;s Relationship-Driven SMB Economy
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#94A3B8]"
        >
          <a href="#war-room" className="hover:text-[#F8FAFC] transition-colors">
            War Room
          </a>
          <a href="#problem-graph" className="hover:text-[#F8FAFC] transition-colors">
            Intelligence Graph
          </a>
          <a href="#agents" className="hover:text-[#F8FAFC] transition-colors">
            AI COO Agents
          </a>
          <a href="#simulator" className="hover:text-[#F8FAFC] transition-colors">
            What-If Simulator
          </a>
          <a href="#results" className="hover:text-[#F8FAFC] transition-colors">
            Results
          </a>
        </nav>

        <div className="text-xs text-[#64748B]">
          © 2026 VyapaarOS AI
        </div>
      </div>
    </footer>
  );
};
