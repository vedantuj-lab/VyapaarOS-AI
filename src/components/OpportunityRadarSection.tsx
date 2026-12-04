import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Radar,
  Send,
  Sparkles,
} from 'lucide-react';
import { OPPORTUNITIES, formatInr } from '../data/vyapaarData';
import { MagneticButton } from './MagneticButton';

type DiscoveryStage = 'scanning' | 'analyzing' | 'found';

const RADAR_COORDS: Array<{ cx: number; cy: number }> = [
  { cx: 215, cy: 135 },
  { cx: 270, cy: 205 },
  { cx: 145, cy: 245 },
  { cx: 255, cy: 275 },
  { cx: 130, cy: 145 },
];

export const OpportunityRadarSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(OPPORTUNITIES[0].id);
  const [pitchedIds, setPitchedIds] = useState<Record<string, boolean>>({});
  const [discoveryStage, setDiscoveryStage] = useState<DiscoveryStage>('scanning');
  const [scanRunId, setScanRunId] = useState<number>(1);

  const selected =
    OPPORTUNITIES.find((o) => o.id === selectedId) ?? OPPORTUNITIES[0];
  const totalUpside = OPPORTUNITIES.reduce(
    (sum, o) => sum + o.expectedRevenueInr,
    0
  );
  const isPitched = Boolean(pitchedIds[selected.id]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDiscoveryStage('found');
      return;
    }

    setDiscoveryStage('scanning');
    const t1 = window.setTimeout(() => {
      setDiscoveryStage('analyzing');
    }, 550);
    const t2 = window.setTimeout(() => {
      setDiscoveryStage('found');
    }, 1150);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [scanRunId]);

  const triggerDiscoveryScan = (targetId?: string) => {
    if (targetId) {
      setSelectedId(targetId);
    }
    setScanRunId((prev) => prev + 1);
  };

  const stageLabel =
    discoveryStage === 'scanning'
      ? 'Scanning...'
      : discoveryStage === 'analyzing'
      ? 'Analyzing...'
      : 'Opportunity Found';

  const isScanning = discoveryStage !== 'found';

  return (
    <section
      id="opportunities"
      className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#081120]/82 relative"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00FF99] mb-2">
              Opportunity Discovery System · Autonomous Revenue Radar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Hidden Revenue Discovered Across Your Customer Graph
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Continuously scans WhatsApp project-stage clues and SKU co-purchase cycles to detect
              next-order opportunities before competitors quote.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <MagneticButton
              onClick={() => triggerDiscoveryScan()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#060D1A] bg-[#00FF99] rounded-lg hover:bg-[#34FFA8] shadow-[0_0_24px_-6px_rgba(0,255,153,0.5)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Radar className="w-3.5 h-3.5" />
              <span>Run Discovery Scan</span>
            </MagneticButton>

            <div className="text-left lg:text-right">
              <div className="text-xs text-[#94A3B8]">Detected Near-Term Upside</div>
              <div className="font-mono text-2xl font-bold text-[#00FF99] tabular-nums">
                {formatInr(totalUpside)}
              </div>
            </div>
          </div>
        </div>

        {/* Animated 3-Stage Discovery Progression Bar */}
        <div className="glass-panel rounded-2xl p-4 sm:p-5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            {(
              [
                { id: 'scanning', label: '01. Scanning...' },
                { id: 'analyzing', label: '02. Analyzing...' },
                { id: 'found', label: '03. Opportunity Found' },
              ] as const
            ).map((step, idx) => {
              const active = discoveryStage === step.id;
              const passed =
                discoveryStage === 'found' ||
                (discoveryStage === 'analyzing' && idx < 2) ||
                (discoveryStage === 'scanning' && idx === 0);
              return (
                <React.Fragment key={step.id}>
                  <span
                    className={`font-semibold transition-colors ${
                      active
                        ? 'text-[#00FF99]'
                        : passed
                        ? 'text-[#00D4FF]'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {step.label}
                  </span>
                  {idx < 2 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#F8FAFC]">
            <Sparkles className="w-4 h-4 text-[#00FF99] shrink-0" />
            <span>
              {selected.id === 'OPP-01'
                ? '87% chance Customer Alpha buys Switches · Potential Revenue ₹52,000'
                : `${selected.probability}% chance ${selected.customerName} buys ${selected.predictedCategory} · Potential Revenue ${formatInr(selected.expectedRevenueInr)}`}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Radar Scope */}
          <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-4">
              <span className="inline-flex items-center gap-2 text-[#F8FAFC] font-medium">
                <Compass className="w-4 h-4 text-[#00FF99]" />
                <span>Affinity vs Revenue Radar</span>
              </span>
              <span className="font-mono text-[#00FF99] tabular-nums">
                {stageLabel}
              </span>
            </div>

            <div className="mx-auto w-full max-w-[400px]">
              <svg
                viewBox="0 0 400 380"
                className="w-full h-auto block"
                role="img"
                aria-label="Opportunity Radar showing 5 cross-sell targets"
              >
                <defs>
                  <radialGradient id="radarWash" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#00FF99" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#00FF99" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="200" cy="190" r="155" fill="url(#radarWash)" />
                {[55, 105, 155].map((r) => (
                  <circle
                    key={r}
                    cx="200"
                    cy="190"
                    r={r}
                    fill="none"
                    stroke="rgba(248, 250, 252, 0.1)"
                    strokeWidth="1"
                  />
                ))}
                <line
                  x1="45"
                  y1="190"
                  x2="355"
                  y2="190"
                  stroke="rgba(248, 250, 252, 0.08)"
                />
                <line
                  x1="200"
                  y1="35"
                  x2="200"
                  y2="345"
                  stroke="rgba(248, 250, 252, 0.08)"
                />

                {/* Rotating sweep sector */}
                <motion.g
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: isScanning ? 2 : 13,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ transformOrigin: '200px 190px' }}
                >
                  <path
                    d="M200,190 L200,35 A155,155 0 0,1 310,80 Z"
                    fill="rgba(0, 255, 153, 0.12)"
                  />
                  <line
                    x1="200"
                    y1="190"
                    x2="200"
                    y2="35"
                    stroke="#00FF99"
                    strokeOpacity="0.6"
                    strokeWidth="1.5"
                  />
                </motion.g>

                {OPPORTUNITIES.map((opp, idx) => {
                  const pos = RADAR_COORDS[idx] ?? { cx: 200, cy: 190 };
                  const isActive = opp.id === selected.id;
                  return (
                    <g
                      key={opp.id}
                      onClick={() => triggerDiscoveryScan(opp.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          triggerDiscoveryScan(opp.id);
                        }
                      }}
                    >
                      {isActive && (
                        <motion.circle
                          cx={pos.cx}
                          cy={pos.cy}
                          r={isScanning ? 26 : 19}
                          fill="none"
                          stroke="#00FF99"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                          animate={{ scale: isScanning ? [0.85, 1.28, 1] : 1 }}
                          transition={{ duration: 0.6 }}
                        />
                      )}
                      <circle
                        cx={pos.cx}
                        cy={pos.cy}
                        r={isActive ? 9 : 6.5}
                        fill={isActive ? '#00FF99' : '#00D4FF'}
                      />
                      <text
                        x={pos.cx + 13}
                        y={pos.cy + 4}
                        fill={isActive ? '#F8FAFC' : '#94A3B8'}
                        fontSize="11"
                        fontWeight={isActive ? '700' : '500'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {opp.id === 'OPP-01' ? 'Customer Alpha' : opp.customerName.split(' ')[0]} ·{' '}
                        {opp.probability}%
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
              <span>Primary Match: Customer Alpha buys Switches</span>
              <span className="font-mono text-[#00FF99] tabular-nums">
                87% match · ₹52,000 potential
              </span>
            </div>
          </div>

          {/* Right: Animated Opportunity Discovery Card & Selector */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {OPPORTUNITIES.map((opp) => {
                const active = opp.id === selected.id;
                return (
                  <button
                    key={opp.id}
                    type="button"
                    onClick={() => triggerDiscoveryScan(opp.id)}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer hud-card-hover ${
                      active
                        ? 'bg-[#0F172A] border-[#00FF99]/65'
                        : 'bg-[#081120]/75 border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#F8FAFC] truncate">
                        {opp.customerName}
                      </span>
                      <span className="font-mono text-[#00FF99] tabular-nums shrink-0">
                        {formatInr(opp.expectedRevenueInr)}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-[#94A3B8] truncate">
                      {opp.predictedCategory}
                    </div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={`${selected.id}-${discoveryStage}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="glass-panel rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#00FF99]">
                      {stageLabel} · {selected.customerName}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
                      {selected.probability}% Chance Customer Purchases {selected.predictedCategory}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-xs text-[#94A3B8]">Potential Revenue</div>
                    <div className="font-mono text-2xl font-bold text-[#00FF99] tabular-nums">
                      {formatInr(selected.expectedRevenueInr)}
                    </div>
                  </div>
                </div>

                {/* Animated Discovery Chain */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
                  <div className="rounded-xl bg-[#071120] border border-white/[0.08] p-3.5">
                    <div className="text-[11px] text-[#00D4FF]">Frequently Buys</div>
                    <div className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                      {selected.currentCategory}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#00FF99] tabular-nums">
                    <ArrowRight className="w-4 h-4 hidden sm:block" />
                    <span>{selected.probability}% Match</span>
                  </div>

                  <div className="rounded-xl bg-[#071120] border border-[#00FF99]/40 p-3.5">
                    <div className="text-[11px] text-[#00FF99]">AI Discovers</div>
                    <div className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                      {selected.predictedCategory}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-5 border-t border-white/[0.08] space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-[#00D4FF]">
                      Signal Evidence
                    </div>
                    <p className="mt-1 text-sm text-[#E2E8F0]">
                      {selected.evidence}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#A855F7]">
                      Agent Action Planner
                    </div>
                    <p className="mt-1 text-sm text-[#CBD5E1]">
                      {selected.recommendedPitch}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <MagneticButton
                  onClick={() =>
                    setPitchedIds((prev) => ({ ...prev, [selected.id]: true }))
                  }
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isPitched
                      ? 'bg-[#00FF99] text-[#071120]'
                      : 'bg-[#A855F7] text-[#F8FAFC] hover:bg-[#9333EA] shadow-[0_0_24px_-6px_rgba(168,85,247,0.6)]'
                  }`}
                >
                  {isPitched ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Upsell Pitch Queued</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Send Cross-Sell Pitch</span>
                    </>
                  )}
                </MagneticButton>
                <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                  {Object.values(pitchedIds).filter(Boolean).length} of{' '}
                  {OPPORTUNITIES.length} pitched
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

