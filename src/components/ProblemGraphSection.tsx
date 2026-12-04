import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  FileSpreadsheet,
  GitBranch,
  MessageSquare,
  PhoneCall,
  ShieldAlert,
  Truck,
  UserPlus,
} from 'lucide-react';

interface ChannelSource {
  id: string;
  label: string;
  fragmentedNote: string;
  connectedInsight: string;
  metric: string;
  accent: string;
  x: number;
  y: number;
  icon: React.ComponentType<{ className?: string }>;
}

const CHANNELS: ChannelSource[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    fragmentedNote: '48 unread voice notes & Hinglish promises buried in personal chats',
    connectedInsight: 'Extracts payment commitments, urgent BOQ requests & price complaints automatically',
    metric: '50 threads',
    accent: '#00D4FF',
    x: 160,
    y: 80,
    icon: MessageSquare,
  },
  {
    id: 'calls',
    label: 'Calls',
    fragmentedNote: 'Verbal delivery commitments forgotten once the owner hangs up',
    connectedInsight: 'Logs promise dates and ties verbal follow-ups directly to pending invoice recovery',
    metric: '19 calls/day',
    accent: '#FFB649',
    x: 540,
    y: 80,
    icon: PhoneCall,
  },
  {
    id: 'invoices',
    label: 'Invoices',
    fragmentedNote: 'Static PDF bills sitting in Tally folders without relationship context',
    connectedInsight: 'Links overdue aging with buyer intent so collections never stall good accounts',
    metric: '25 invoices',
    accent: '#00FF99',
    x: 90,
    y: 230,
    icon: FileSpreadsheet,
  },
  {
    id: 'suppliers',
    label: 'Suppliers',
    fragmentedNote: 'Rate revisions and LME copper swings checked manually across 10 vendors',
    connectedInsight: 'Benchmarks 45-day credit terms, 98% on-time score & margin lock windows',
    metric: '10 suppliers',
    accent: '#00D4FF',
    x: 610,
    y: 230,
    icon: Truck,
  },
  {
    id: 'credit',
    label: 'Credit',
    fragmentedNote: 'Gut-feel credit extensions leading to silent bad-debt build-up',
    connectedInsight: 'Detects limit breaches & bounce flags before new stock leaves the godown',
    metric: '₹12.8L exposed',
    accent: '#FFB649',
    x: 160,
    y: 380,
    icon: ShieldAlert,
  },
  {
    id: 'leads',
    label: 'Leads',
    fragmentedNote: 'High-value ₹4.2L quotes lost because follow-up took 24+ hours',
    connectedInsight: 'Ranks unanswered RFQs by revenue & competitor speed threat in real time',
    metric: '₹11.4L pipeline',
    accent: '#00FF99',
    x: 540,
    y: 380,
    icon: UserPlus,
  },
];

export const ProblemGraphSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<'scattered' | 'unified'>('unified');
  const [selectedId, setSelectedId] = useState<string>('whatsapp');

  const selectedChannel =
    CHANNELS.find((c) => c.id === selectedId) ?? CHANNELS[0];

  return (
    <section
      id="problem-graph"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              The Operational Fragmentation Problem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Your Business Lives Everywhere.
            </h2>
            <p className="mt-2 text-xl sm:text-2xl font-medium text-[#94A3B8]">
              But your decisions shouldn&apos;t.
            </p>
          </div>

          {/* Interactive Mode Switch */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111827] border border-white/[0.08] self-start">
            <button
              type="button"
              onClick={() => setViewMode('scattered')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'scattered'
                  ? 'bg-[#FFB649] text-[#081120]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Scattered Reality
            </button>
            <button
              type="button"
              onClick={() => setViewMode('unified')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'unified'
                  ? 'bg-[#00D4FF] text-[#081120]'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              One Business Intelligence Graph
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Graph / Fragmented Canvas */}
          <div className="lg:col-span-8 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {viewMode === 'scattered' ? (
              <motion.div
                key="scattered"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-auto"
              >
                {CHANNELS.map((channel, idx) => {
                  const Icon = channel.icon;
                  const isSelected = channel.id === selectedId;
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setSelectedId(channel.id)}
                      style={{
                        transform: `translateY(${idx % 2 === 0 ? '0px' : '8px'})`,
                      }}
                      className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#081120] border-[#FFB649]/60'
                          : 'bg-[#081120]/55 border-white/[0.08] hover:border-white/[0.2]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <Icon className="w-4 h-4 text-[#FFB649]" />
                        <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                          {channel.metric}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">
                        {channel.label}
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {channel.fragmentedNote}
                      </p>
                      <div className="mt-3 text-[11px] font-medium text-[#FFB649]">
                        Disconnected silo · Owner manual check
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="unified"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="relative w-full"
              >
                <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-3">
                  <span>Interactive Context Graph · Click any signal node</span>
                  <span className="font-mono text-[#00FF99] tabular-nums">
                    6 Sources → 1 Decision Engine
                  </span>
                </div>

                <div className="relative w-full overflow-hidden rounded-xl bg-[#081120]/80 border border-white/[0.06]">
                  <svg
                    viewBox="0 0 700 460"
                    className="w-full h-auto block"
                    role="img"
                    aria-label="Unified Business Intelligence Graph connecting WhatsApp, Calls, Invoices, Suppliers, Credit, and Leads"
                  >
                    <defs>
                      <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <circle cx="350" cy="230" r="145" fill="url(#hubGlow)" />

                    {/* Cross-node intelligence edges */}
                    <g stroke="rgba(248,250,252,0.08)" strokeWidth="1" strokeDasharray="4 4">
                      <line x1="160" y1="80" x2="90" y2="230" />
                      <line x1="90" y1="230" x2="160" y2="380" />
                      <line x1="540" y1="80" x2="610" y2="230" />
                      <line x1="610" y1="230" x2="540" y2="380" />
                      <line x1="160" y1="80" x2="540" y2="380" />
                    </g>

                    {/* Spokes from each channel to central VyapaarOS Graph */}
                    {CHANNELS.map((ch) => {
                      const isActive = ch.id === selectedId;
                      return (
                        <line
                          key={`edge-${ch.id}`}
                          x1={ch.x}
                          y1={ch.y}
                          x2={350}
                          y2={230}
                          stroke={isActive ? ch.accent : 'rgba(0, 212, 255, 0.28)'}
                          strokeWidth={isActive ? 2.5 : 1.25}
                        />
                      );
                    })}

                    {/* Central Hub */}
                    <g>
                      <circle
                        cx="350"
                        cy="230"
                        r="68"
                        fill="#0B162B"
                        stroke="#00D4FF"
                        strokeWidth="2"
                      />
                      <circle
                        cx="350"
                        cy="230"
                        r="56"
                        fill="none"
                        stroke="rgba(0, 255, 153, 0.35)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="350"
                        y="222"
                        textAnchor="middle"
                        fill="#F8FAFC"
                        fontSize="13"
                        fontWeight="700"
                        fontFamily="Outfit, sans-serif"
                      >
                        VyapaarOS
                      </text>
                      <text
                        x="350"
                        y="241"
                        textAnchor="middle"
                        fill="#00D4FF"
                        fontSize="11"
                        fontWeight="600"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        Intelligence Graph
                      </text>
                    </g>

                    {/* Outer Channel Nodes */}
                    {CHANNELS.map((ch) => {
                      const isActive = ch.id === selectedId;
                      return (
                        <g
                          key={ch.id}
                          onClick={() => setSelectedId(ch.id)}
                          className="cursor-pointer"
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedId(ch.id);
                            }
                          }}
                        >
                          <rect
                            x={ch.x - 68}
                            y={ch.y - 28}
                            width="136"
                            height="56"
                            rx="12"
                            fill={isActive ? '#111F38' : '#0E1729'}
                            stroke={isActive ? ch.accent : 'rgba(248, 250, 252, 0.16)'}
                            strokeWidth={isActive ? 2 : 1}
                          />
                          <text
                            x={ch.x}
                            y={ch.y - 4}
                            textAnchor="middle"
                            fill="#F8FAFC"
                            fontSize="13"
                            fontWeight="600"
                            fontFamily="Outfit, sans-serif"
                          >
                            {ch.label}
                          </text>
                          <text
                            x={ch.x}
                            y={ch.y + 14}
                            textAnchor="middle"
                            fill={ch.accent}
                            fontSize="11"
                            fontFamily="JetBrains Mono, monospace"
                          >
                            {ch.metric}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Context Inspector */}
          <div className="lg:col-span-4 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#00D4FF] mb-4">
                <GitBranch className="w-4 h-4" />
                <span>Selected Signal Stream</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                {selectedChannel.label}
              </h3>
              <p className="font-mono text-xs text-[#94A3B8] mt-1 tabular-nums">
                {selectedChannel.metric} ingested continuously
              </p>

              <div className="mt-6 space-y-5">
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="text-xs font-semibold text-[#FFB649] mb-1.5">
                    Without VyapaarOS (Owner Bottleneck)
                  </div>
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">
                    {selectedChannel.fragmentedNote}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="text-xs font-semibold text-[#00FF99] mb-1.5">
                    Inside Business Intelligence Graph
                  </div>
                  <p className="text-sm leading-relaxed text-[#F8FAFC]">
                    {selectedChannel.connectedInsight}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Resulting Output</span>
              <span className="font-medium text-[#F8FAFC]">Ranked Executive Decision</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
