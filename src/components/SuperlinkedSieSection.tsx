import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  Cpu,
  Database,
  Layers,
  Loader2,
  Network,
  Pause,
  Play,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import {
  DECISION_EXPLAINABILITY_PROFILES,
  LIVE_SIE_FLOW_STAGES,
  SIE_DATA_SOURCES,
  SIE_ENGINE_MODULES,
  type DecisionExplainabilityProfile,
  type LiveSieFlowStage,
} from '../data/superlinkedData';
import { formatInr } from '../data/vyapaarData';
import { MagneticButton } from './MagneticButton';

interface SieWeights {
  relationshipWeight: number;
  riskWeight: number;
  opportunityWeight: number;
  urgencyWeight: number;
}

interface RankedDecisionItem extends DecisionExplainabilityProfile {
  compositeSieScore: number;
  rankPosition: number;
}

const ENGINE_ICONS = {
  retrieval: Database,
  classification: Sparkles,
  reranking: TrendingUp,
  context: Network,
};

const INITIAL_WEIGHTS: SieWeights = {
  relationshipWeight: 0.25,
  riskWeight: 0.35,
  opportunityWeight: 0.25,
  urgencyWeight: 0.15,
};

const INITIAL_RANKED: RankedDecisionItem[] =
  DECISION_EXPLAINABILITY_PROFILES.map((item, idx) => ({
    ...item,
    compositeSieScore: Math.round(
      item.relationshipScore * 0.25 +
        item.riskScore * 0.35 +
        item.opportunityScore * 0.25 +
        item.confidence * 0.15
    ),
    rankPosition: idx + 1,
  }));

const SAMPLE_SIGNAL_PRESETS = [
  {
    label: 'Shree Ganesh Payment + Quote',
    text: 'Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, thoda 3 din aur ruk jao. Hinjewadi quote bhi chahiye.',
  },
  {
    label: 'Metro Buildcon 48-Hr BOQ',
    text: 'Metro Buildcon: 4.2L ka HT cable BOQ bheja hai, agar delivery 48 hours mein doge toh PO aapka.',
  },
  {
    label: 'Patel Tower Finishing Switches',
    text: 'Patel Enterprises: Tower A wiring complete ho gaya, agle hafte modular switches chahiye.',
  },
];

export const SuperlinkedSieSection: React.FC = () => {
  const [selectedSourceId, setSelectedSourceId] = useState<string>('whatsapp');
  const [selectedEngineId, setSelectedEngineId] = useState<
    'retrieval' | 'classification' | 'reranking' | 'context'
  >('retrieval');
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>('DEC-01');

  const [weights, setWeights] = useState<SieWeights>(INITIAL_WEIGHTS);
  const [rankedDecisions, setRankedDecisions] =
    useState<RankedDecisionItem[]>(INITIAL_RANKED);
  const [flowStages, setFlowStages] =
    useState<LiveSieFlowStage[]>(LIVE_SIE_FLOW_STAGES);

  const [activeFlowIdx, setActiveFlowIdx] = useState<number>(1);
  const [isFlowPlaying, setIsFlowPlaying] = useState<boolean>(true);
  const [customSignal, setCustomSignal] = useState<string>(
    SAMPLE_SIGNAL_PRESETS[0].text
  );

  const [backendSynced, setBackendSynced] = useState<boolean>(false);
  const [rerankingBusy, setRerankingBusy] = useState<boolean>(false);
  const [evaluatingBusy, setEvaluatingBusy] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/sie/overview')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load SIE'))))
      .then((data) => {
        if (!active) return;
        if (data.weights) setWeights(data.weights);
        if (Array.isArray(data.rankedDecisions) && data.rankedDecisions.length > 0) {
          setRankedDecisions(data.rankedDecisions);
        }
        if (Array.isArray(data.liveFlowStages) && data.liveFlowStages.length > 0) {
          setFlowStages(data.liveFlowStages);
        }
        setBackendSynced(true);
      })
      .catch(() => {
        if (active) setBackendSynced(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !isFlowPlaying) return;

    const timer = window.setInterval(() => {
      setActiveFlowIdx((prev) => (prev + 1) % flowStages.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isFlowPlaying, flowStages.length]);

  const handleApplyBackendWeights = async (nextWeights: SieWeights = weights) => {
    setRerankingBusy(true);
    setApiError(null);
    try {
      const res = await fetch('/api/sie/weights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextWeights),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to rerank decisions on backend.');
      }
      if (data.weights) setWeights(data.weights);
      if (Array.isArray(data.rankedDecisions)) {
        setRankedDecisions(data.rankedDecisions);
        setSelectedDecisionId(data.rankedDecisions[0]?.decisionId ?? 'DEC-01');
      }
      setBackendSynced(true);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error ? err.message : 'Unable to reach Superlinked SIE backend.'
      );
    } finally {
      setRerankingBusy(false);
    }
  };

  const handleEvaluateSignal = async (messageOverride?: string) => {
    const msg = (messageOverride ?? customSignal).trim();
    if (!msg) {
      setApiError('Please enter a customer WhatsApp message to evaluate.');
      return;
    }

    setEvaluatingBusy(true);
    setApiError(null);
    try {
      const res = await fetch('/api/sie/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg, weights }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to evaluate signal via backend SIE.');
      }
      if (Array.isArray(data.stages) && data.stages.length > 0) {
        setFlowStages(data.stages);
        setActiveFlowIdx(0);
        setIsFlowPlaying(true);
      }
      setBackendSynced(true);
    } catch (err: unknown) {
      setApiError(
        err instanceof Error ? err.message : 'Unable to reach Superlinked SIE backend.'
      );
    } finally {
      setEvaluatingBusy(false);
    }
  };

  const activeSource =
    SIE_DATA_SOURCES.find((s) => s.id === selectedSourceId) ?? SIE_DATA_SOURCES[0];
  const activeEngine =
    SIE_ENGINE_MODULES.find((m) => m.id === selectedEngineId) ??
    SIE_ENGINE_MODULES[0];
  const activeExplain =
    rankedDecisions.find((d) => d.decisionId === selectedDecisionId) ??
    rankedDecisions[0];
  const activeFlowStage = flowStages[activeFlowIdx] ?? flowStages[0];

  return (
    <section
      id="superlinked-sie"
      className="border-b border-white/[0.08] py-20 lg:py-28 bg-[#060D1A]/90 relative overflow-hidden"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[#00D4FF]/[0.06] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-0 h-[340px] w-[420px] rounded-full bg-[#A855F7]/[0.06] blur-[140px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 space-y-16">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#00D4FF] mb-2">
              POWERED BY SUPERLINKED SIE
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
              How VyapaarOS Thinks
            </h2>
            <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#00FF99]">
              Powered By Superlinked SIE
            </p>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              VyapaarOS is not wrapping a generic LLM prompt. Superlinked Semantic Intelligence
              Engine transforms fragmented chats, invoices, payment lags, and supplier terms into
              multi-attribute vector intelligence across both backend scoring and frontend control.
            </p>
          </div>

          <div className="glass-surface rounded-xl px-5 py-3.5 text-xs font-mono shrink-0">
            <div className="text-[#94A3B8]">
              {backendSynced ? 'Backend SIE Connected (/api/sie/*)' : 'Intelligence Core'}
            </div>
            <div className="text-sm font-bold text-[#00D4FF] mt-0.5 tabular-nums">
              Retrieval + Classification + Reranking + Context
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 1: FULL INTELLIGENCE PIPELINE VISUALIZATION                  */}
        {/* ================================================================= */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08] mb-7">
            <div>
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                End-to-End Superlinked Intelligence Pipeline
              </h3>
              <p className="text-xs text-[#94A3B8] mt-0.5">
                Click any data source below to trace how raw SMB records enter Superlinked SIE
              </p>
            </div>
            <span className="font-mono text-xs text-[#00D4FF]">
              Data Sources → Superlinked SIE → Decision Engine → AI COO
            </span>
          </div>

          {/* Tier 1: Data Sources */}
          <div>
            <div className="text-xs font-semibold text-[#94A3B8] mb-3">
              Layer 01 · Data Sources
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {SIE_DATA_SOURCES.map((src) => {
                const active = src.id === activeSource.id;
                return (
                  <button
                    key={src.id}
                    type="button"
                    onClick={() => setSelectedSourceId(src.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer hud-card-hover ${
                      active
                        ? 'bg-[#0F172A] border-[#00D4FF]/70 shadow-[0_12px_28px_-14px_rgba(0,212,255,0.55)]'
                        : 'bg-[#071120]/85 border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                  >
                    <div className="text-sm font-semibold text-[#F8FAFC]">
                      {src.label}
                    </div>
                    <div className="font-mono text-[11px] text-[#00D4FF] mt-1 tabular-nums">
                      {src.recordCount}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 rounded-xl bg-[#071120] border border-white/[0.08] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-[#E2E8F0]">
                <strong className="text-[#00D4FF]">{activeSource.label}:</strong>{' '}
                {activeSource.sampleSnippet}
              </span>
              <span className="font-mono text-[#94A3B8] shrink-0">
                {activeSource.vectorDimension}
              </span>
            </div>
          </div>

          {/* Flowing Animated Connector 1 */}
          <div className="relative flex justify-center py-4" aria-hidden="true">
            <div className="relative h-10 w-[2px] bg-gradient-to-b from-[#00D4FF] to-[#00FF99]">
              <motion.span
                animate={{ y: [0, 32], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
                className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]"
              />
            </div>
          </div>

          {/* Tier 2: SUPERLINKED SIE */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0F172A]/95 via-[#081120] to-[#0B172B] border border-[#00D4FF]/45 p-5 sm:p-6 shadow-[0_0_40px_-16px_rgba(0,212,255,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#00D4FF]" />
                <span className="font-display text-lg font-bold text-[#F8FAFC]">
                  SUPERLINKED SIE
                </span>
              </div>
              <span className="font-mono text-xs text-[#00FF99]">
                Unified Semantic Intelligence Layer
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SIE_ENGINE_MODULES.map((mod) => {
                const Icon = ENGINE_ICONS[mod.id];
                const isSelected = mod.id === activeEngine.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedEngineId(mod.id)}
                    className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#071120] border-white/30'
                        : 'bg-[#071120]/60 border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                    style={
                      isSelected
                        ? {
                            borderColor: `${mod.color}88`,
                            boxShadow: `0 0 22px -12px ${mod.color}`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#F8FAFC]">{mod.title}</span>
                      <Icon className="w-4 h-4 shrink-0" style={{ color: mod.color }} />
                    </div>
                    <div
                      className="font-mono text-[11px] mt-1 tabular-nums"
                      style={{ color: mod.color }}
                    >
                      {mod.metricValue}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flowing Animated Connector 2 -> Decision Engine -> AI COO */}
          <div className="relative flex justify-center py-4" aria-hidden="true">
            <div className="relative h-10 w-[2px] bg-gradient-to-b from-[#00FF99] to-[#FFB649]">
              <motion.span
                animate={{ y: [0, 32], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.4, delay: 0.4, repeat: Infinity, ease: 'linear' }}
                className="absolute -left-[3px] top-0 h-2 w-2 rounded-full bg-[#FFB649] shadow-[0_0_10px_#FFB649]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            <div className="md:col-span-5 rounded-xl bg-[#071120] border border-[#FFB649]/40 p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#FFB649]">
                  Layer 03 · Decision Engine
                </div>
                <div className="font-display text-base font-bold text-[#F8FAFC] mt-0.5">
                  Financial Guardrails &amp; Priority Ranking
                </div>
                <div className="text-xs text-[#94A3B8] mt-1">
                  Scores Risk Impact × Revenue Opportunity × Relationship Trust
                </div>
              </div>
              <Cpu className="w-6 h-6 text-[#FFB649] shrink-0" />
            </div>

            <div className="md:col-span-1 flex justify-center" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-[#A855F7] md:hidden" />
              <ArrowRight className="w-5 h-5 text-[#A855F7] hidden md:block" />
            </div>

            <div className="md:col-span-5 rounded-xl bg-[#071120] border border-[#A855F7]/50 p-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[11px] font-semibold text-[#A855F7]">
                  Layer 04 · AI COO
                </div>
                <div className="font-display text-base font-bold text-[#F8FAFC] mt-0.5">
                  Autonomous Executive Action Output
                </div>
                <div className="text-xs text-[#00FF99] mt-1">
                  Issues Today&apos;s 5 Critical Decisions + Drafted WhatsApp &amp; PO Payloads
                </div>
              </div>
              <BrainCircuit className="w-6 h-6 text-[#A855F7] shrink-0" />
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 2: FOUR INTERACTIVE SIE MODULES (4-CARD ENGINE INSPECTOR)    */}
        {/* ================================================================= */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                Four Specialized Superlinked SIE Modules
              </h3>
              <p className="text-sm text-[#94A3B8] mt-1">
                Select any engine to inspect live multi-attribute vector operations on your ledger
              </p>
            </div>
            <span className="font-mono text-xs text-[#00D4FF]">
              Click any engine card to inspect traces
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {SIE_ENGINE_MODULES.map((mod) => {
              const Icon = ENGINE_ICONS[mod.id];
              const isSelected = mod.id === activeEngine.id;
              return (
                <button
                  key={`card-${mod.id}`}
                  type="button"
                  onClick={() => setSelectedEngineId(mod.id)}
                  className={`text-left glass-panel rounded-2xl p-5 transition-all cursor-pointer hud-card-hover flex flex-col justify-between ${
                    isSelected ? 'bg-[#0F172A]' : 'opacity-85 hover:opacity-100'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: `${mod.color}88`,
                          boxShadow: `0 18px 40px -22px ${mod.color}77`,
                        }
                      : undefined
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1]"
                        style={{
                          backgroundColor: `${mod.color}1C`,
                          color: mod.color,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className="font-mono text-xs font-semibold tabular-nums"
                        style={{ color: mod.color }}
                      >
                        {mod.index} · {mod.metricValue}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-[#F8FAFC]">
                      {mod.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
                      {mod.description}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-3 border-t border-white/[0.08] text-xs font-semibold flex items-center justify-between"
                    style={{ color: mod.color }}
                  >
                    <span>{isSelected ? 'Active Trace Below' : 'Inspect Engine'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Engine Live Trace Detail Panel */}
          <motion.div
            key={activeEngine.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="glass-panel rounded-2xl p-6 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <div
                  className="font-mono text-xs font-semibold"
                  style={{ color: activeEngine.color }}
                >
                  SIE Module {activeEngine.index} · {activeEngine.metricLabel}:{' '}
                  {activeEngine.metricValue}
                </div>
                <h4 className="font-display text-xl font-bold text-[#F8FAFC] mt-0.5">
                  {activeEngine.title} — Live Ledger Vector Execution
                </h4>
              </div>
              <div className="text-xs text-[#94A3B8] font-mono">
                {activeEngine.vectorSpace}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeEngine.liveSignals.map((sig, i) => (
                <div
                  key={sig}
                  className="rounded-xl bg-[#071120] border border-white/[0.08] p-4"
                >
                  <div
                    className="font-mono text-xs font-semibold mb-1.5 tabular-nums"
                    style={{ color: activeEngine.color }}
                  >
                    Signal Trace 0{i + 1}
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                    {sig}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ================================================================= */}
        {/* PART 3: WHY DID AI MAKE THIS DECISION? + BACKEND RERANK TUNER     */}
        {/* ================================================================= */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div>
              <p className="font-mono text-xs font-semibold text-[#A855F7] mb-1.5">
                TRANSPARENT DECISION EXPLAINABILITY · BACKEND RERANKING
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                WHY DID AI MAKE THIS DECISION?
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Click any recommendation or tune backend SIE weights to watch priorities re-rank in real time.
              </p>
            </div>

            <div className="font-mono text-xs font-semibold text-[#00D4FF]">
              Powered by Superlinked Retrieval + Classification + Reranking
            </div>
          </div>

          {/* Interactive Backend Weight Tuner */}
          <div className="mt-5 rounded-xl bg-[#071120]/90 border border-white/[0.08] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F8FAFC]">
                <SlidersHorizontal className="w-4 h-4 text-[#FFB649]" />
                <span>Backend SIE Reranking Weights</span>
              </div>
              <button
                type="button"
                disabled={rerankingBusy}
                onClick={() => handleApplyBackendWeights()}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#060D1A] bg-[#FFB649] rounded-lg hover:bg-[#FFC76B] disabled:opacity-60 transition-colors cursor-pointer"
              >
                {rerankingBusy ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Reranking...</span>
                  </>
                ) : (
                  <span>Apply Backend Rerank</span>
                )}
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              {(
                [
                  {
                    key: 'relationshipWeight' as const,
                    label: 'Relationship',
                    accent: '#00D4FF',
                  },
                  {
                    key: 'riskWeight' as const,
                    label: 'Risk Shield',
                    accent: '#FFB649',
                  },
                  {
                    key: 'opportunityWeight' as const,
                    label: 'Opportunity',
                    accent: '#00FF99',
                  },
                  {
                    key: 'urgencyWeight' as const,
                    label: 'Confidence',
                    accent: '#A855F7',
                  },
                ] as const
              ).map((w) => (
                <label key={w.key} className="block">
                  <div className="flex items-center justify-between text-[#CBD5E1] mb-1">
                    <span>{w.label}</span>
                    <span
                      className="font-mono font-bold tabular-nums"
                      style={{ color: w.accent }}
                    >
                      {Math.round(weights[w.key] * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={weights[w.key]}
                    onChange={(e) =>
                      setWeights((prev) => ({
                        ...prev,
                        [w.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full accent-[#00D4FF] cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Recommendation Selector */}
            <div className="lg:col-span-4 space-y-2.5">
              {rankedDecisions.map((prof) => {
                const selected = prof.decisionId === activeExplain.decisionId;
                return (
                  <button
                    key={prof.decisionId}
                    type="button"
                    onClick={() => setSelectedDecisionId(prof.decisionId)}
                    className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#0F172A] border-[#00D4FF]/70 shadow-[0_12px_28px_-16px_rgba(0,212,255,0.5)]'
                        : 'bg-[#071120]/80 border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-1">
                      <span className="text-[#00D4FF]">
                        Rank #{prof.rankPosition} · {prof.decisionId}
                      </span>
                      <span className="text-[#FFB649] tabular-nums">
                        SIE {prof.compositeSieScore}/100 · {formatInr(prof.revenueImpactInr)}
                      </span>
                    </div>
                    <div className="text-sm font-semibold text-[#F8FAFC]">
                      {prof.shortTitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Visual Score & Reasoning Breakdown */}
            <motion.div
              key={activeExplain.decisionId}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              className="lg:col-span-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                  <h4 className="font-display text-xl font-bold text-[#F8FAFC]">
                    {activeExplain.entityName}
                  </h4>
                  <span className="font-mono text-xs text-[#00FF99]">
                    Powered by Superlinked Retrieval + Classification + Reranking
                  </span>
                </div>

                {/* 5 Required Decision Scores */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                  {[
                    {
                      label: 'Relationship Score',
                      value: `${activeExplain.relationshipScore}/100`,
                      pct: activeExplain.relationshipScore,
                      color: '#00D4FF',
                    },
                    {
                      label: 'Risk Score',
                      value: `${activeExplain.riskScore}/100`,
                      pct: activeExplain.riskScore,
                      color: '#FFB649',
                    },
                    {
                      label: 'Opportunity Score',
                      value: `${activeExplain.opportunityScore}/100`,
                      pct: activeExplain.opportunityScore,
                      color: '#00FF99',
                    },
                    {
                      label: 'Revenue Impact',
                      value: formatInr(activeExplain.revenueImpactInr),
                      pct: 92,
                      color: '#00FF99',
                    },
                    {
                      label: 'Confidence',
                      value: `${activeExplain.confidence}%`,
                      pct: activeExplain.confidence,
                      color: '#A855F7',
                    },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl bg-[#071120] border border-white/[0.08] p-3.5"
                    >
                      <div className="text-[11px] text-[#94A3B8] truncate">{m.label}</div>
                      <div
                        className="font-mono text-lg font-bold mt-1 tabular-nums truncate"
                        style={{ color: m.color }}
                      >
                        {m.value}
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${m.pct}%`, backgroundColor: m.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 3-Step Visual SIE Reasoning Chain */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-xl bg-[#071120] border border-[#00D4FF]/30 p-4">
                    <div className="font-mono text-xs font-semibold text-[#00D4FF] mb-1.5">
                      01 · SIE Retrieval
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {activeExplain.retrievalProof}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#071120] border border-[#00FF99]/30 p-4">
                    <div className="font-mono text-xs font-semibold text-[#00FF99] mb-1.5">
                      02 · SIE Classification
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {activeExplain.classificationProof}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#071120] border border-[#FFB649]/30 p-4">
                    <div className="font-mono text-xs font-semibold text-[#FFB649] mb-1.5">
                      03 · SIE Reranking
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {activeExplain.rerankingProof}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-[#0F172A] border border-[#A855F7]/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[11px] font-semibold text-[#A855F7]">
                    Synthesized AI COO Action
                  </div>
                  <div className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                    {activeExplain.recommendedAction}
                  </div>
                </div>
                <span className="font-mono text-xs font-semibold text-[#00FF99] shrink-0 tabular-nums">
                  {activeExplain.confidence}% Verified
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* PART 4: REAL-TIME ANIMATED FLOW WITH BACKEND LIVE EVALUATION      */}
        {/* ================================================================= */}
        <div className="glass-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08] mb-6">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                Real-Time Intelligence Creation Flow
              </h3>
              <p className="text-xs text-[#94A3B8] mt-1">
                Test any customer WhatsApp signal against the backend Superlinked SIE pipeline
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsFlowPlaying((p) => !p)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#F8FAFC] bg-[#071120] border border-white/[0.14] rounded-lg hover:border-[#00D4FF]/60 transition-colors cursor-pointer"
            >
              {isFlowPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>Pause Live Stream</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#00FF99]" />
                  <span>Resume Live Stream</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Backend Signal Tester */}
          <div className="mb-6 rounded-xl bg-[#071120]/90 border border-white/[0.09] p-4">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                aria-label="Customer message for backend SIE evaluation"
                value={customSignal}
                onChange={(e) => setCustomSignal(e.target.value)}
                placeholder="Enter a Hinglish or English WhatsApp customer message..."
                className="flex-1 rounded-lg bg-[#0B1426] border border-white/[0.14] px-3.5 py-2.5 text-xs sm:text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF]"
              />
              <MagneticButton
                disabled={evaluatingBusy}
                onClick={() => handleEvaluateSignal()}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#060D1A] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {evaluatingBusy ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Running SIE...</span>
                  </>
                ) : (
                  <span>Run Backend SIE Pipeline</span>
                )}
              </MagneticButton>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-[11px] text-[#94A3B8]">Signal Presets:</span>
              {SAMPLE_SIGNAL_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setCustomSignal(preset.text);
                    handleEvaluateSignal(preset.text);
                  }}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[#0B1426] border border-white/[0.1] text-[#CBD5E1] hover:border-[#00D4FF]/50 hover:text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {apiError && (
              <div className="mt-3 flex items-center gap-2 text-xs text-[#FFB649]">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{apiError}</span>
              </div>
            )}
          </div>

          {/* Animated Horizontal / Vertical 6-Stage Flow */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
            {flowStages.map((stage, idx) => {
              const isCurrent = idx === activeFlowIdx;
              return (
                <div key={stage.id} className="relative flex flex-col">
                  <button
                    type="button"
                    onClick={() => {
                      setIsFlowPlaying(false);
                      setActiveFlowIdx(idx);
                    }}
                    className={`relative text-left rounded-xl p-4 border transition-all cursor-pointer flex-1 ${
                      isCurrent
                        ? 'bg-[#0F172A] border-white/30'
                        : 'bg-[#071120]/80 border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                    style={
                      isCurrent
                        ? {
                            borderColor: `${stage.accent}88`,
                            boxShadow: `0 16px 36px -18px ${stage.accent}88`,
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center justify-between text-xs font-mono mb-2">
                      <span style={{ color: stage.accent }} className="font-bold">
                        {stage.stepNumber}
                      </span>
                      {isCurrent && (
                        <motion.span
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.2, repeat: Infinity }}
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: stage.accent,
                            boxShadow: `0 0 8px ${stage.accent}`,
                          }}
                        />
                      )}
                    </div>
                    <div className="font-display text-sm font-bold text-[#F8FAFC]">
                      {stage.label}
                    </div>
                    <div className="text-[11px] text-[#94A3B8] mt-1">
                      {stage.engineTag}
                    </div>
                  </button>

                  {/* Animated Particle Link Between Stages */}
                  {idx < flowStages.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="hidden lg:block absolute top-1/2 -right-3 w-3 h-[2px] z-10 overflow-visible"
                      style={{ backgroundColor: `${stage.accent}55` }}
                    >
                      <motion.span
                        animate={{ x: [0, 12], opacity: [0.2, 1, 0.2] }}
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.15,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        className="block h-1.5 w-1.5 -mt-[2px] rounded-full"
                        style={{
                          backgroundColor: flowStages[idx + 1].accent,
                          boxShadow: `0 0 8px ${flowStages[idx + 1].accent}`,
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active Stage Real-Time Payload */}
          <motion.div
            key={`${activeFlowStage.id}-${activeFlowStage.payloadTitle}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="mt-6 rounded-xl bg-[#071120] border border-white/[0.1] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          >
            <div>
              <div
                className="font-mono text-xs font-semibold"
                style={{ color: activeFlowStage.accent }}
              >
                Stage {activeFlowStage.stepNumber} · {activeFlowStage.label} (
                {activeFlowStage.engineTag})
              </div>
              <div className="text-base font-bold text-[#F8FAFC] mt-1">
                {activeFlowStage.payloadTitle}
              </div>
              <p className="text-sm text-[#CBD5E1] mt-1 leading-relaxed">
                {activeFlowStage.payloadDetail}
              </p>
            </div>
            <div className="font-mono text-xs text-[#94A3B8] shrink-0 tabular-nums">
              {activeFlowIdx + 1} / {flowStages.length} Stages
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
