import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  BrainCircuit,
  Cpu,
  HeartHandshake,
  ShieldAlert,
  Zap,
} from 'lucide-react';
import { COO_AGENTS } from '../data/vyapaarData';

const AGENT_META: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; accent: string }
> = {
  context: { icon: BrainCircuit, accent: '#00D4FF' },
  relationship: { icon: HeartHandshake, accent: '#00FF99' },
  risk: { icon: ShieldAlert, accent: '#FFB649' },
  decision: { icon: Cpu, accent: '#A855F7' },
  action: { icon: Zap, accent: '#A855F7' },
};

export const AgentsSection: React.FC = () => {
  const [activeAgentIndex, setActiveAgentIndex] = useState<number>(0);
  const currentAgent = COO_AGENTS[activeAgentIndex];
  const meta = AGENT_META[currentAgent.id] ?? { icon: Activity, accent: '#00D4FF' };
  const ActiveIcon = meta.icon;

  return (
    <section id="agents" className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#081120]/80 relative">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#A855F7] mb-2">
              Autonomous Multi-Agent Operating System
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Meet Your AI COO
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Five specialized agents collaborate continuously—turning raw conversations and
              invoices into morning decisions.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveAgentIndex((prev) => (prev + 1) % COO_AGENTS.length)
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] bg-[#0F172A] border border-white/[0.12] rounded-lg hover:border-[#A855F7]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            <span>Step Next Agent</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#A855F7]" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Agent Selector Column */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {COO_AGENTS.map((agent, idx) => {
              const agentMeta = AGENT_META[agent.id] ?? { icon: Activity, accent: '#00D4FF' };
              const Icon = agentMeta.icon;
              const isSelected = idx === activeAgentIndex;
              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setActiveAgentIndex(idx)}
                  className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-4 hud-card-hover ${
                    isSelected
                      ? 'bg-[#0F172A] border-white/25'
                      : 'bg-[#071120]/75 border-white/[0.07] hover:border-white/[0.18]'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: `${agentMeta.accent}88`,
                          boxShadow: `0 12px 30px -18px ${agentMeta.accent}77`,
                        }
                      : undefined
                  }
                >
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08]"
                    style={{
                      backgroundColor: isSelected ? `${agentMeta.accent}1E` : '#071120',
                      color: isSelected ? agentMeta.accent : '#94A3B8',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#F8FAFC]">
                        {agent.index}. {agent.name}
                      </span>
                      <span
                        className="text-xs whitespace-nowrap"
                        style={{ color: isSelected ? agentMeta.accent : '#94A3B8' }}
                      >
                        {agent.role}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {agent.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Agent Reasoning Workspace */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <motion.div
              key={currentAgent.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex items-center gap-3.5">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl border"
                    style={{
                      backgroundColor: `${meta.accent}1A`,
                      borderColor: `${meta.accent}55`,
                      color: meta.accent,
                    }}
                  >
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-medium" style={{ color: meta.accent }}>
                      Agent {currentAgent.index} · {currentAgent.role}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                      {currentAgent.name}
                    </h3>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs text-[#94A3B8]">Primary Output</div>
                  <div className="text-sm font-semibold text-[#00FF99]">
                    {currentAgent.outputArtifact}
                  </div>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#CBD5E1]">
                {currentAgent.description}
              </p>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <div className="text-xs font-medium text-[#94A3B8] mb-2">
                  Signals Processed
                </div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#F8FAFC]">
                  {currentAgent.inputs.map((input, i) => (
                    <React.Fragment key={input}>
                      <span>{input}</span>
                      {i < currentAgent.inputs.length - 1 && (
                        <span className="text-[#64748B]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <div className="text-xs font-medium text-[#94A3B8] mb-3">
                  Live Synthesis on Today&apos;s Ledger
                </div>
                <div className="space-y-3">
                  {currentAgent.liveTrace.map((line, i) => (
                    <div
                      key={line}
                      className="flex items-start gap-3 rounded-xl bg-[#071120] border border-white/[0.07] px-4 py-3"
                    >
                      <span
                        className="font-mono text-xs mt-0.5 tabular-nums"
                        style={{ color: meta.accent }}
                      >
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-relaxed text-[#F8FAFC]">
                        {line}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
              <div className="text-xs text-[#94A3B8]">
                Handoff Chain:{' '}
                <span className="text-[#F8FAFC] font-medium">
                  {activeAgentIndex < COO_AGENTS.length - 1
                    ? `Feeds ${COO_AGENTS[activeAgentIndex + 1].name}`
                    : 'Publishes to Business War Room'}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {COO_AGENTS.map((a, idx) => (
                  <button
                    key={a.id}
                    type="button"
                    aria-label={`Select ${a.name}`}
                    onClick={() => setActiveAgentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === activeAgentIndex
                        ? 'w-7 bg-[#A855F7]'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
