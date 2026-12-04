import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  HeartHandshake,
  Send,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  CRITICAL_DECISIONS,
  OPPORTUNITIES,
  formatInr,
  type CriticalDecision,
} from '../data/vyapaarData';
import { MagneticButton } from './MagneticButton';

interface WarRoomCinematicOverlayProps {
  open: boolean;
  onClose: () => void;
  onDecisionExecuted: () => void;
}

export const WarRoomCinematicOverlay: React.FC<WarRoomCinematicOverlayProps> = ({
  open,
  onClose,
  onDecisionExecuted,
}) => {
  const [selectedId, setSelectedId] = useState<string>(CRITICAL_DECISIONS[0].id);
  const [executedIds, setExecutedIds] = useState<Record<string, boolean>>({});
  const [notice, setNotice] = useState<string | null>(null);

  const active =
    CRITICAL_DECISIONS.find((d) => d.id === selectedId) ?? CRITICAL_DECISIONS[0];
  const isDone = Boolean(executedIds[active.id]);
  const executedCount = Object.values(executedIds).filter(Boolean).length;

  const handleExecute = (dec: CriticalDecision) => {
    setExecutedIds((prev) => ({ ...prev, [dec.id]: true }));
    setNotice(`Mission Control Executed: ${dec.primaryActionLabel} (${dec.entityName})`);
    onDecisionExecuted();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-50 bg-[#040914]/96 backdrop-blur-2xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="VyapaarOS AI War Room Mission Control"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.985 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[1360px] px-6 py-8 min-h-screen flex flex-col justify-between"
          >
            {/* Top Mission Control Bar */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.1]">
                <div>
                  <div className="font-mono text-xs text-[#00D4FF]">
                    VYAPAAROS AI · MISSION CONTROL VIEW
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] mt-1">
                    Business War Room Command Center
                  </h2>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right font-mono text-xs">
                    <div className="text-[#94A3B8]">Actions Executed</div>
                    <div className="text-sm font-bold text-[#00FF99] tabular-nums">
                      {executedCount} / 5 Complete
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#0F172A] border border-white/[0.15] rounded-lg hover:border-[#00D4FF]/60 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                    <span>Exit Command View</span>
                  </button>
                </div>
              </div>

              {/* 4 Mission Control Telemetry Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6">
                <div className="glass-surface rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs text-[#FFB649]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Revenue Risk</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#F8FAFC] mt-1 tabular-nums">
                    ₹2,40,000
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs text-[#00D4FF]">
                    <HeartHandshake className="w-3.5 h-3.5" />
                    <span>Relationship Alerts</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#F8FAFC] mt-1 tabular-nums">
                    5 Active
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs text-[#00FF99]">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Outstanding Opportunities</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    {formatInr(OPPORTUNITIES.reduce((s, o) => s + o.expectedRevenueInr, 0))}
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-4">
                  <div className="flex items-center gap-2 text-xs text-[#A855F7]">
                    <Send className="w-3.5 h-3.5" />
                    <span>Avg Decision Confidence</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#A855F7] mt-1 tabular-nums">
                    92.2%
                  </div>
                </div>
              </div>

              {/* Main 2-Column Command Deck */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 space-y-3">
                  {CRITICAL_DECISIONS.map((dec) => {
                    const selected = dec.id === active.id;
                    const done = Boolean(executedIds[dec.id]);
                    return (
                      <button
                        key={dec.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(dec.id);
                          setNotice(null);
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#0F172A] border-[#00D4FF]/75 shadow-[0_0_28px_-12px_rgba(0,212,255,0.6)]'
                            : 'bg-[#081120]/80 border-white/[0.08] hover:border-white/[0.2]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="font-mono font-semibold text-[#00D4FF]">
                            Priority {dec.priorityRank} · {dec.actionTag}
                          </span>
                          <span
                            className="font-mono font-semibold tabular-nums"
                            style={{ color: done ? '#00FF99' : '#CBD5E1' }}
                          >
                            {done ? 'Executed' : `${dec.confidence}% conf`}
                          </span>
                        </div>
                        <div
                          className={`text-sm font-semibold ${
                            done ? 'text-[#94A3B8] line-through' : 'text-[#F8FAFC]'
                          }`}
                        >
                          {dec.title}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-xs font-mono text-[#00FF99] tabular-nums">
                          <span>{dec.impactLabel}</span>
                          <span className="text-[#94A3B8]">{dec.riskLevel} Risk</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/[0.08]">
                      <div>
                        <div className="font-mono text-xs text-[#00D4FF]">
                          Priority {active.priorityRank} · {active.entityName}
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
                          {active.title}
                        </h3>
                      </div>
                      <div className="text-right font-mono">
                        <div className="text-xs text-[#94A3B8]">Expected Impact</div>
                        <div className="text-xl font-bold text-[#00FF99] tabular-nums">
                          {formatInr(active.impactInr)}
                        </div>
                      </div>
                    </div>

                    <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                      {active.whyNow}
                    </p>

                    <div className="mt-5 pt-5 border-t border-white/[0.08]">
                      <div className="text-xs font-semibold text-[#94A3B8] mb-2.5">
                        Verified Signal Chain
                      </div>
                      <ul className="space-y-2">
                        {active.evidenceChain.map((e) => (
                          <li key={e} className="flex items-start gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                            <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                            <span>{e}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 rounded-xl bg-[#071120] border border-white/[0.09] p-4">
                      <div className="text-xs font-semibold text-[#A855F7] mb-1">
                        Prepared Action Payload
                      </div>
                      <p className="text-sm text-[#F8FAFC] leading-relaxed">
                        &ldquo;{active.draftedMessage}&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/[0.08]">
                    {notice && (
                      <div className="mb-4 rounded-lg bg-[#00FF99]/10 border border-[#00FF99]/30 px-4 py-2.5 text-xs font-medium text-[#00FF99]">
                        {notice}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <MagneticButton
                        onClick={() => handleExecute(active)}
                        className={`inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                          isDone
                            ? 'bg-[#00FF99] text-[#071120]'
                            : 'bg-[#A855F7] text-[#F8FAFC] hover:bg-[#9333EA]'
                        }`}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isDone ? 'Executed' : active.primaryActionLabel}</span>
                      </MagneticButton>

                      <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                        Confidence: {active.confidence}% · {active.deadlineLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
