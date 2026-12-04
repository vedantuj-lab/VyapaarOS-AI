import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Cpu, X } from 'lucide-react';
import { AI_THINKING_FEED } from '../data/vyapaarData';

interface AiCooCoreOrbProps {
  decisionPulseKey: number;
  onEnterWarRoom: () => void;
}

export const AiCooCoreOrb: React.FC<AiCooCoreOrbProps> = ({
  decisionPulseKey,
  onEnterWarRoom,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [hovered, setHovered] = useState<boolean>(false);
  const [feedIdx, setFeedIdx] = useState<number>(0);
  const [bursting, setBursting] = useState<boolean>(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFeedIdx((prev) => (prev + 1) % AI_THINKING_FEED.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (decisionPulseKey === 0) return;
    setBursting(true);
    const t = window.setTimeout(() => setBursting(false), 1200);
    return () => window.clearTimeout(t);
  }, [decisionPulseKey]);

  const currentThought = AI_THINKING_FEED[feedIdx];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-[310px] sm:w-[340px] glass-panel rounded-2xl p-5"
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#00D4FF]" />
                <span className="font-display text-sm font-bold text-[#F8FAFC]">
                  AI COO Intelligence Core
                </span>
              </div>
              <button
                type="button"
                aria-label="Close Intelligence Core panel"
                onClick={() => setExpanded(false)}
                className="p-1 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3.5 grid grid-cols-4 gap-1.5 text-center font-mono text-[10px]">
              {(['COLLECT', 'UNDERSTAND', 'DECIDE', 'ACT'] as const).map((phase) => {
                const active = currentThought.stage === phase;
                return (
                  <div
                    key={phase}
                    className={`py-1.5 rounded-md border transition-colors ${
                      active
                        ? 'bg-[#00D4FF]/15 border-[#00D4FF]/60 text-[#F8FAFC]'
                        : 'bg-[#071120] border-white/[0.06] text-[#64748B]'
                    }`}
                  >
                    {phase}
                  </div>
                );
              })}
            </div>

            <div className="mt-3.5 rounded-xl bg-[#071120] border border-white/[0.08] p-3.5">
              <div
                className="text-xs font-semibold"
                style={{ color: currentThought.accent }}
              >
                {currentThought.message}
              </div>
              <p className="mt-1 text-xs text-[#CBD5E1] leading-relaxed">
                {currentThought.detail}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                onEnterWarRoom();
              }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#071120] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] transition-colors cursor-pointer"
            >
              <span>Enter War Room Mission Control</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glowing Intelligence Core Orb */}
      <button
        type="button"
        aria-label="AI COO Intelligence Core"
        onClick={() => setExpanded((prev) => !prev)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group relative flex h-16 w-16 items-center justify-center rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
      >
        {/* Outer Halo */}
        <motion.span
          aria-hidden="true"
          animate={{
            scale: bursting ? [1, 1.55, 1.1] : hovered ? 1.18 : [1, 1.12, 1],
            opacity: bursting ? [0.85, 0.15, 0.5] : [0.35, 0.65, 0.35],
          }}
          transition={{
            duration: bursting ? 0.9 : 3.2,
            repeat: bursting ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00D4FF]/40 via-[#A855F7]/35 to-[#00FF99]/40 blur-md"
        />

        {/* Rotating Orbital Ring */}
        <motion.span
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{
            duration: hovered || bursting ? 4 : 12,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-1 rounded-full border border-dashed border-[#00D4FF]/55"
        />

        {/* Core Sphere */}
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#0F172A] via-[#081120] to-[#071120] border border-[#00D4FF]/70 shadow-[0_0_24px_rgba(0,212,255,0.45),inset_0_0_14px_rgba(168,85,247,0.4)]">
          <span
            className="h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#00D4FF] via-[#A855F7] to-[#00FF99]"
            style={{
              boxShadow: '0 0 14px rgba(0, 212, 255, 0.9)',
            }}
          />
        </span>
      </button>
    </div>
  );
};
