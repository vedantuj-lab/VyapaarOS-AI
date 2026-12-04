import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { AI_THINKING_FEED } from '../data/vyapaarData';

export const AiThinkingFeed: React.FC = () => {
  const [index, setIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % AI_THINKING_FEED.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const current = AI_THINKING_FEED[index];
  const visibleHistory = [
    AI_THINKING_FEED[index],
    AI_THINKING_FEED[(index + 1) % AI_THINKING_FEED.length],
    AI_THINKING_FEED[(index + 2) % AI_THINKING_FEED.length],
  ];

  return (
    <div className="glass-surface rounded-2xl p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/[0.08]">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
          <Cpu className="w-4 h-4 text-[#00D4FF]" />
          <span>AI Thinking Feed</span>
        </div>
        <span className="font-mono text-[11px] text-[#94A3B8]">
          COLLECT → UNDERSTAND → DECIDE → ACT
        </span>
      </div>

      <div className="mt-3 space-y-2.5">
        <AnimatePresence mode="popLayout">
          {visibleHistory.map((item, idx) => (
            <motion.div
              key={`${item.id}-${index}-${idx}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: idx === 0 ? 1 : 0.65, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className={`rounded-xl px-3.5 py-2.5 border flex items-start justify-between gap-3 ${
                idx === 0
                  ? 'bg-[#071120] border-white/[0.14]'
                  : 'bg-[#071120]/50 border-white/[0.05]'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-xs">
                  <span
                    className="font-mono font-semibold"
                    style={{ color: item.accent }}
                  >
                    {item.stage}
                  </span>
                  <span className="text-[#64748B]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-[#F8FAFC] truncate">
                    {item.message}
                  </span>
                </div>
                <div className="text-[11px] text-[#94A3B8] mt-0.5 truncate">
                  {item.detail}
                </div>
              </div>
              {idx === 0 && (
                <span
                  className="font-mono text-[11px] shrink-0"
                  style={{ color: current.accent }}
                >
                  Active
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
