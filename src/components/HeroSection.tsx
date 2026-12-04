import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  HeartHandshake,
  MessageSquare,
} from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { AiThinkingFeed } from './AiThinkingFeed';

interface HeroSectionProps {
  onLaunchWarRoom: () => void;
  onSeeLiveDemo: () => void;
}

interface PipelineNode {
  id: string;
  label: string;
  metric: string;
  sampleTitle: string;
  sampleDetail: string;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PIPELINE_NODES: PipelineNode[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp Messages',
    metric: 'Unstructured chats parsed',
    sampleTitle: 'Ramesh Agarwal · Shree Ganesh Electricals',
    sampleDetail: '"Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, 3 din aur ruk jao."',
    accent: '#00D4FF',
    icon: MessageSquare,
  },
  {
    id: 'invoices',
    label: 'Invoices',
    metric: 'Aging & GST synced',
    sampleTitle: 'INV-2048 · ₹85,000 Overdue',
    sampleDetail: '120 Coils FR Copper · Due Nov 16 · 18 days past due date',
    accent: '#FFB649',
    icon: FileText,
  },
  {
    id: 'relationships',
    label: 'Relationships',
    metric: 'Trust & leverage scored',
    sampleTitle: 'Trust Score 76/100 · High Leverage',
    sampleDetail: '2 missed payment promises, paired with urgent new Hinjewadi site quote',
    accent: '#00D4FF',
    icon: HeartHandshake,
  },
  {
    id: 'ai-coo',
    label: 'AI COO',
    metric: 'Multi-agent synthesis',
    sampleTitle: 'Context + Risk + Decision Agents',
    sampleDetail: 'Links Hinjewadi quote release directly to INV-2048 settlement & Supplier Delta PO',
    accent: '#A855F7',
    icon: Cpu,
  },
  {
    id: 'decisions',
    label: 'Business Decisions',
    metric: 'Ranked executive action',
    sampleTitle: 'Priority #1: Recover ₹85,000 before 12:30 PM',
    sampleDetail: 'One-click WhatsApp leverage script drafted & ready for owner dispatch',
    accent: '#00FF99',
    icon: CheckCircle2,
  },
];

function useAnimatedCounter(target: number, durationMs = 1100): number {
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    let rafId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return value;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onLaunchWarRoom,
  onSeeLiveDemo,
}) => {
  const [activeStage, setActiveStage] = useState<number>(4);
  const [isAutoCycling, setIsAutoCycling] = useState<boolean>(true);

  const healthCount = Math.round(useAnimatedCounter(84));
  const riskLakh = useAnimatedCounter(2.4);
  const oppCount = Math.round(useAnimatedCounter(17));
  const decisionCount = Math.round(useAnimatedCounter(42));

  useEffect(() => {
    if (!isAutoCycling) return;
    const timer = window.setInterval(() => {
      setActiveStage((prev) => (prev + 1) % PIPELINE_NODES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isAutoCycling]);

  const currentNode = PIPELINE_NODES[activeStage];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full bg-[#00D4FF]/[0.07] blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-[360px] w-[420px] rounded-full bg-[#A855F7]/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Narrative + Magnetic CTAs + Business Intelligence Metrics */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#00D4FF] mb-5">
                <span>COLLECT</span>
                <span className="text-[#64748B]" aria-hidden="true">·</span>
                <span>UNDERSTAND</span>
                <span className="text-[#64748B]" aria-hidden="true">·</span>
                <span>DECIDE</span>
                <span className="text-[#64748B]" aria-hidden="true">·</span>
                <span className="text-[#00FF99]">ACT</span>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,4.5vw,4.1rem)] font-bold leading-[1.06] tracking-tight text-[#F8FAFC] max-w-2xl">
                Stop Managing Data.
                <span className="block text-[#94A3B8] mt-1">
                  Start Managing Decisions.
                </span>
              </h1>

              <p className="mt-5 max-w-[62ch] text-base sm:text-lg leading-relaxed text-[#CBD5E1]">
                VyapaarOS AI is an autonomous Chief Operating Officer for India&apos;s
                relationship-driven SMBs—connecting WhatsApp, invoices, payments, and risk into
                daily mission-control actions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton
                  onClick={onLaunchWarRoom}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#060D1A] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] shadow-[0_0_28px_-8px_rgba(0,212,255,0.65)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                >
                  <span>Launch War Room</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>

                <MagneticButton
                  onClick={onSeeLiveDemo}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F8FAFC] bg-[#0F172A]/85 border border-white/[0.15] rounded-lg hover:border-[#00D4FF]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D4FF]"
                >
                  <span>See Live Demo</span>
                </MagneticButton>
              </div>
            </div>

            {/* Business Intelligence Metrics + Real-Time AI Thinking Feed */}
            <div className="mt-10 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="glass-surface rounded-xl p-4 hud-card-hover">
                  <div className="text-xs text-[#94A3B8]">Relationship Health</div>
                  <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#00D4FF] tabular-nums">
                    {healthCount}%
                  </div>
                </div>

                <div className="glass-surface rounded-xl p-4 hud-card-hover">
                  <div className="text-xs text-[#94A3B8]">Revenue At Risk</div>
                  <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#FFB649] tabular-nums">
                    ₹{riskLakh.toFixed(1)}L
                  </div>
                </div>

                <div className="glass-surface rounded-xl p-4 hud-card-hover">
                  <div className="text-xs text-[#94A3B8]">Opportunities Detected</div>
                  <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#00FF99] tabular-nums">
                    {oppCount}
                  </div>
                </div>

                <div className="glass-surface rounded-xl p-4 hud-card-hover">
                  <div className="text-xs text-[#94A3B8]">Decisions Generated</div>
                  <div className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-[#A855F7] tabular-nums">
                    {decisionCount}
                  </div>
                </div>
              </div>

              <AiThinkingFeed />
            </div>
          </div>

          {/* Right Animated Decision Flow HUD */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="glass-panel rounded-2xl p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#F8FAFC]">
                    Animated Decision Flow
                  </h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    Continuous signal synthesis into ranked owner actions
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAutoCycling((prev) => !prev)}
                  className="px-3 py-1.5 text-xs font-medium rounded-md border border-white/[0.12] bg-[#071120]/80 text-[#CBD5E1] hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isAutoCycling ? 'Pause Flow' : 'Resume Flow'}
                </button>
              </div>

              <div className="my-4 space-y-1">
                {PIPELINE_NODES.map((node, index) => {
                  const Icon = node.icon;
                  const isActive = index === activeStage;
                  const isPassed = index <= activeStage;

                  return (
                    <React.Fragment key={node.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAutoCycling(false);
                          setActiveStage(index);
                        }}
                        className={`w-full text-left flex items-center justify-between gap-4 px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#071120] border-white/25'
                            : 'bg-[#071120]/50 border-white/[0.06] hover:border-white/[0.16]'
                        }`}
                        style={
                          isActive
                            ? {
                                borderColor: `${node.accent}88`,
                                boxShadow: `0 0 28px -12px ${node.accent}99`,
                              }
                            : undefined
                        }
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08]"
                            style={{
                              backgroundColor: isActive
                                ? `${node.accent}1F`
                                : 'rgba(15,23,42,0.75)',
                              color: isActive ? node.accent : '#94A3B8',
                            }}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                              {node.label}
                            </div>
                            <div className="text-xs text-[#94A3B8] truncate">
                              {node.metric}
                            </div>
                          </div>
                        </div>

                        <span
                          className="font-mono text-xs tabular-nums shrink-0"
                          style={{ color: isActive ? node.accent : '#64748B' }}
                        >
                          0{index + 1}
                        </span>
                      </button>

                      {index < PIPELINE_NODES.length - 1 && (
                        <div
                          className="relative flex justify-center h-4"
                          aria-hidden="true"
                        >
                          <div
                            className="w-[2px] h-full rounded-full transition-colors duration-300"
                            style={{
                              background: isPassed
                                ? `linear-gradient(180deg, ${node.accent}, ${PIPELINE_NODES[index + 1].accent})`
                                : 'rgba(148, 163, 184, 0.18)',
                            }}
                          />
                          {index === activeStage && (
                            <motion.div
                              initial={{ y: -4, opacity: 0.2 }}
                              animate={{ y: 10, opacity: 1 }}
                              transition={{
                                duration: 0.9,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }}
                              className="absolute top-0 h-2 w-2 rounded-full"
                              style={{
                                backgroundColor: PIPELINE_NODES[index + 1].accent,
                                boxShadow: `0 0 10px ${PIPELINE_NODES[index + 1].accent}`,
                              }}
                            />
                          )}
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <motion.div
                key={currentNode.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl bg-[#071120] border border-white/[0.09] p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-1.5">
                  <span style={{ color: currentNode.accent }} className="font-semibold">
                    {currentNode.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums truncate">
                    Stage 0{activeStage + 1} of 05
                  </span>
                </div>
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  {currentNode.sampleTitle}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                  {currentNode.sampleDetail}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
