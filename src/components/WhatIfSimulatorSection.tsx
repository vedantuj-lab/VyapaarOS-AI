import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Loader2,
  Play,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { CUSTOMERS, formatInr } from '../data/vyapaarData';
import { MagneticButton } from './MagneticButton';

interface SimulationResult {
  riskScore: number;
  expectedRevenueInr: number;
  cashFlowImpactInr: number;
  successProbability: number;
  confidenceRating: number;
  verdictLabel: string;
  executiveSummary: string;
  guardrails: string[];
  timelineProjection: Array<{
    horizon: string;
    netCashInr: number;
    collectionConfidence: number;
  }>;
}

const INITIAL_BASELINE: SimulationResult = {
  riskScore: 34,
  expectedRevenueInr: 148000,
  cashFlowImpactInr: -42000,
  successProbability: 82,
  confidenceRating: 91,
  verdictLabel: 'Approve with Guardrails',
  executiveSummary:
    'Extending ₹100,000 credit to Patel Enterprises captures high-velocity wire & switch demand with 94/100 trust, while temporarily locking ₹42,000 net working capital for 21 days.',
  guardrails: [
    'Collect 30% upfront (₹30,000) via UPI/RTGS on dispatch.',
    'Cap extension window at 21 days aligned with Tower A milestone.',
    'Bundle ₹52,000 Modular Switchgear lot to boost blended gross margin.',
  ],
  timelineProjection: [
    { horizon: 'Day 30', netCashInr: -42000, collectionConfidence: 76 },
    { horizon: 'Day 60', netCashInr: 86000, collectionConfidence: 88 },
    { horizon: 'Day 90', netCashInr: 148000, collectionConfidence: 94 },
  ],
};

const PRESET_SCENARIOS = [
  {
    label: 'Extend ₹100,000 credit (Patel Enterprises)',
    query: 'What if I extend ₹100,000 credit?',
    customerId: 'CUST-02',
  },
  {
    label: 'Extend ₹1.2L credit (Laxmi Hardware)',
    query: 'What if I extend ₹1.2 lakh credit to Laxmi Hardware Traders?',
    customerId: 'CUST-03',
  },
  {
    label: '2% early-settlement rebate on overdue',
    query:
      'What happens if I offer a 2% early payment discount to recover ₹2.3L overdue faster?',
    customerId: 'CUST-01',
  },
];

function RadialGauge({
  value,
  label,
  sublabel,
  accent,
}: {
  value: number;
  label: string;
  sublabel: string;
  accent: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex items-center gap-3.5 rounded-xl bg-[#071120] border border-white/[0.08] p-4">
      <div className="relative h-16 w-16 shrink-0">
        <svg viewBox="0 0 80 80" className="h-16 w-16 -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="rgba(248, 250, 252, 0.1)"
            strokeWidth="6"
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={accent}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-500"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-mono text-sm font-bold text-[#F8FAFC] tabular-nums">
          {clamped}%
        </div>
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium text-[#94A3B8] truncate">{label}</div>
        <div
          className="text-xs sm:text-sm font-semibold mt-0.5 truncate"
          style={{ color: accent }}
        >
          {sublabel}
        </div>
      </div>
    </div>
  );
}

export const WhatIfSimulatorSection: React.FC = () => {
  const [scenario, setScenario] = useState<string>(
    'What if I extend ₹100,000 credit?'
  );
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('CUST-02');
  const [result, setResult] = useState<SimulationResult>(INITIAL_BASELINE);
  const [isAiResult, setIsAiResult] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedCustomer =
    CUSTOMERS.find((c) => c.id === selectedCustomerId) ?? CUSTOMERS[0];

  const runSimulation = async (customQuery?: string, customCustomerId?: string) => {
    const activeQuery = (customQuery ?? scenario).trim();
    const activeCust =
      CUSTOMERS.find((c) => c.id === (customCustomerId ?? selectedCustomerId)) ??
      selectedCustomer;

    if (!activeQuery) {
      setErrorMsg('Please enter a business decision scenario to simulate.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario: activeQuery,
          customerContext: {
            name: activeCust.name,
            city: activeCust.city,
            category: activeCust.segment,
            monthlyVolumeInr: activeCust.monthlyVolumeInr,
            outstandingInr: activeCust.outstandingInr,
            avgDelayDays: activeCust.avgDelayDays,
            trustScore: activeCust.trustScore,
            recentWhatsappSignal: activeCust.recommendedNextMove,
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Simulation failed.');
      }
      setResult({
        ...(data as SimulationResult),
        confidenceRating:
          typeof data.confidenceRating === 'number' ? data.confidenceRating : 90,
      });
      setIsAiResult(true);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to reach simulation engine.'
      );
    } finally {
      setLoading(false);
    }
  };

  const maxAbsTimeline = Math.max(
    1,
    ...(result.timelineProjection ?? []).map((t) => Math.abs(t.netCashInr))
  );

  return (
    <section
      id="simulator"
      className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#071120]/84 relative"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#A855F7] mb-2">
            What-If Decision Simulator · Powered by Gemini AI
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Stress-Test Credit, Risk &amp; Working Capital Moves Before Execution
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Test scenarios such as &ldquo;What if I extend ₹100,000 credit?&rdquo; to project Risk
            Impact, Revenue Impact, Cash Flow Impact, Success Probability, and Confidence Rating.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Futuristic Scenario Panel */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <label
                htmlFor="sim-customer"
                className="block text-xs font-semibold text-[#94A3B8] mb-2"
              >
                Target Account Context
              </label>
              <select
                id="sim-customer"
                value={selectedCustomerId}
                onChange={(e) => setSelectedCustomerId(e.target.value)}
                className="w-full rounded-xl bg-[#071120] border border-white/[0.12] px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#00D4FF]"
              >
                {CUSTOMERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.city}) — Trust {c.trustScore}/100
                  </option>
                ))}
              </select>

              <div className="mt-4 grid grid-cols-3 gap-3 rounded-xl bg-[#071120]/90 border border-white/[0.07] p-3.5 text-xs">
                <div>
                  <div className="text-[#94A3B8]">Outstanding</div>
                  <div className="font-mono font-semibold text-[#F8FAFC] mt-0.5 tabular-nums">
                    {formatInr(selectedCustomer.outstandingInr)}
                  </div>
                </div>
                <div>
                  <div className="text-[#94A3B8]">Avg Delay</div>
                  <div className="font-mono font-semibold text-[#FFB649] mt-0.5 tabular-nums">
                    {selectedCustomer.avgDelayDays} days
                  </div>
                </div>
                <div>
                  <div className="text-[#94A3B8]">Trust</div>
                  <div className="font-mono font-semibold text-[#00D4FF] mt-0.5 tabular-nums">
                    {selectedCustomer.trustScore}/100
                  </div>
                </div>
              </div>

              <label
                htmlFor="sim-query"
                className="block text-xs font-semibold text-[#94A3B8] mt-6 mb-2"
              >
                Simulation Prompt
              </label>
              <textarea
                id="sim-query"
                rows={3}
                value={scenario}
                onChange={(e) => setScenario(e.target.value)}
                placeholder="What if I extend ₹100,000 credit?"
                className="w-full rounded-xl bg-[#071120] border border-white/[0.12] p-3.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF]"
              />

              <div className="mt-4">
                <div className="text-xs text-[#94A3B8] mb-2">Scenario Presets</div>
                <div className="flex flex-wrap gap-2">
                  {PRESET_SCENARIOS.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => {
                        setScenario(preset.query);
                        setSelectedCustomerId(preset.customerId);
                        runSimulation(preset.query, preset.customerId);
                      }}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#071120] border border-white/[0.1] text-[#CBD5E1] hover:border-[#00D4FF]/50 hover:text-[#F8FAFC] transition-colors cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              {errorMsg && (
                <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-[#FFB649]/10 border border-[#FFB649]/35 p-3.5 text-xs text-[#FDE68A]">
                  <AlertCircle className="w-4 h-4 text-[#FFB649] shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <MagneticButton
                disabled={loading}
                onClick={() => runSimulation()}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#060D1A] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] shadow-[0_0_24px_-6px_rgba(0,212,255,0.55)] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Simulating Decision Matrix...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Run Simulation</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </div>

          {/* Right 5-Metric Futuristic Simulation HUD */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            {loading && (
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, repeat: Infinity }}
                style={{ transformOrigin: 'left' }}
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00D4FF] via-[#A855F7] to-[#00FF99]"
              />
            )}

            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div>
                  <div className="text-xs text-[#94A3B8]">
                    {isAiResult
                      ? 'Live Gemini AI COO Simulation'
                      : 'Loaded Baseline Matrix · Patel Enterprises (₹100,000 Credit)'}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-1">
                    {result.verdictLabel}
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#00FF99]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Decision Stress-Tested</span>
                </div>
              </div>

              {/* Primary Financial Impact Row: Revenue Impact & Cash Flow Impact */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#071120] border border-[#00FF99]/25 p-4">
                  <div className="text-xs text-[#94A3B8]">Revenue Impact</div>
                  <div className="font-mono text-3xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    {formatInr(result.expectedRevenueInr)}
                  </div>
                  <div className="text-xs text-[#00FF99]/80 mt-1">
                    Projected 90-day gross upside
                  </div>
                </div>

                <div className="rounded-xl bg-[#071120] border border-[#00D4FF]/25 p-4">
                  <div className="text-xs text-[#94A3B8]">Cash Flow Impact</div>
                  <div
                    className={`font-mono text-3xl font-bold mt-1 tabular-nums ${
                      result.cashFlowImpactInr >= 0 ? 'text-[#00FF99]' : 'text-[#00D4FF]'
                    }`}
                  >
                    {formatInr(result.cashFlowImpactInr)}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">
                    Net 30-day working capital delta
                  </div>
                </div>
              </div>

              {/* 3 Radial Telemetry Gauges: Risk Impact, Success Probability, Confidence Rating */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-white/[0.08]">
                <RadialGauge
                  value={result.riskScore}
                  label="Risk Impact"
                  sublabel={result.riskScore > 60 ? 'Elevated' : 'Controlled'}
                  accent="#FFB649"
                />

                <RadialGauge
                  value={result.successProbability}
                  label="Success Probability"
                  sublabel={result.successProbability >= 75 ? 'High Odds' : 'Moderate'}
                  accent="#A855F7"
                />

                <RadialGauge
                  value={result.confidenceRating}
                  label="Confidence Rating"
                  sublabel={result.confidenceRating >= 85 ? 'Verified Signal' : 'Directional'}
                  accent="#00D4FF"
                />
              </div>

              {/* 30 / 60 / 90 Day Liquidity Trajectory */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#F8FAFC]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>30 / 60 / 90-Day Liquidity Trajectory</span>
                  </span>
                  <span>Collection Confidence</span>
                </div>

                <div className="space-y-3">
                  {(result.timelineProjection ?? []).map((item) => {
                    const widthPct = Math.max(
                      14,
                      Math.round((Math.abs(item.netCashInr) / maxAbsTimeline) * 100)
                    );
                    const isPositive = item.netCashInr >= 0;
                    return (
                      <div key={item.horizon} className="grid grid-cols-12 items-center gap-3">
                        <span className="col-span-2 font-mono text-xs text-[#94A3B8]">
                          {item.horizon}
                        </span>
                        <div className="col-span-7 h-2.5 rounded-full bg-[#071120] overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${widthPct}%`,
                              backgroundColor: isPositive ? '#00FF99' : '#FFB649',
                            }}
                          />
                        </div>
                        <span className="col-span-3 text-right font-mono text-xs tabular-nums text-[#F8FAFC]">
                          {formatInr(item.netCashInr)} · {item.collectionConfidence}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <p className="text-sm leading-relaxed text-[#E2E8F0]">
                  {result.executiveSummary}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {(result.guardrails ?? []).map((g) => (
                    <li
                      key={g}
                      className="text-xs text-[#CBD5E1] flex items-start gap-2"
                    >
                      <span className="text-[#A855F7]" aria-hidden="true">
                        •
                      </span>
                      <span>{g}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

