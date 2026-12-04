import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarClock, CheckCircle2, Clock, Sparkles, TrendingUp } from 'lucide-react';
import { TIMELINE_HORIZONS } from '../data/vyapaarData';

export const DecisionTimelineSection: React.FC = () => {
  const [activeId, setActiveId] = useState<'yesterday' | 'today' | 'tomorrow' | 'future'>('today');
  const activeHorizon =
    TIMELINE_HORIZONS.find((h) => h.id === activeId) ?? TIMELINE_HORIZONS[1];

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#081120]/80 relative">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#A855F7] mb-2">
              Continuous Autonomous Cadence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Decision Timeline
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#94A3B8]">
              From yesterday&apos;s settled recoveries to today&apos;s urgent follow-ups,
              tomorrow&apos;s opportunities, and future strategic growth moves.
            </p>
          </div>
        </div>

        {/* Horizontal 4-Horizon Selector Rail */}
        <div className="relative mb-8">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-1/2 left-10 right-10 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#00FF99]/40 via-[#00D4FF]/50 via-[#A855F7]/50 to-[#00FF99]/40"
          />

          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIMELINE_HORIZONS.map((item) => {
              const isSelected = item.id === activeId;
              const Icon =
                item.id === 'yesterday'
                  ? CheckCircle2
                  : item.id === 'today'
                  ? Clock
                  : item.id === 'tomorrow'
                  ? Sparkles
                  : TrendingUp;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`text-left glass-panel rounded-2xl p-5 transition-all cursor-pointer hud-card-hover ${
                    isSelected ? 'ring-1' : 'opacity-85 hover:opacity-100'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: `${item.accent}88`,
                          boxShadow: `0 18px 42px -20px ${item.accent}66`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className="font-mono text-xs font-semibold uppercase tracking-wider"
                      style={{ color: item.accent }}
                    >
                      {item.horizonLabel}
                    </span>
                    <Icon className="w-4 h-4" style={{ color: item.accent }} />
                  </div>

                  <div className="font-display text-lg font-bold text-[#F8FAFC]">
                    {item.headline}
                  </div>
                  <div className="mt-1 text-xs text-[#94A3B8]">
                    {item.statusText}
                  </div>

                  <div
                    className="mt-4 pt-3 border-t border-white/[0.08] font-mono text-xs font-semibold tabular-nums"
                    style={{ color: item.accent }}
                  >
                    {item.amountLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Horizon Execution Breakdown */}
        <motion.div
          key={activeHorizon.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="glass-panel rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#94A3B8] mb-1">
                <CalendarClock
                  className="w-4 h-4"
                  style={{ color: activeHorizon.accent }}
                />
                <span style={{ color: activeHorizon.accent }} className="font-semibold">
                  {activeHorizon.horizonLabel} Horizon
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeHorizon.agentOwner}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                {activeHorizon.headline}
              </h3>
            </div>

            <p className="text-sm text-[#CBD5E1] max-w-xl">
              {activeHorizon.summary}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeHorizon.milestones.map((m) => (
              <div
                key={`${activeHorizon.id}-${m.time}`}
                className="rounded-xl bg-[#071120] border border-white/[0.08] p-4"
              >
                <div
                  className="font-mono text-xs font-semibold tabular-nums mb-1.5"
                  style={{ color: activeHorizon.accent }}
                >
                  {m.time}
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  {m.action}
                </div>
                <div className="mt-2 text-xs text-[#94A3B8]">
                  Outcome: <span className="text-[#CBD5E1]">{m.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
