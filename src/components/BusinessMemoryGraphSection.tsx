import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BrainCircuit,
  Maximize2,
  Network,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MEMORY_CHAINS } from '../data/vyapaarData';

const NODE_COORDS: Array<{ x: number; y: number }> = [
  { x: 105, y: 78 },
  { x: 355, y: 78 },
  { x: 140, y: 198 },
  { x: 345, y: 198 },
  { x: 115, y: 318 },
  { x: 345, y: 318 },
];

export const BusinessMemoryGraphSection: React.FC = () => {
  const [chainIndex, setChainIndex] = useState<number>(0);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState<number>(5);
  const [zoom, setZoom] = useState<number>(1);

  const activeChain = MEMORY_CHAINS[chainIndex];
  const activeNode =
    activeChain.nodes[selectedNodeIdx] ?? activeChain.nodes[0];

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  return (
    <section
      id="memory-graph"
      className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#071120]/80 relative"
    >
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              Business Memory Graph · Interactive Knowledge Engine
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Trace Every Recommendation Across Entities
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#94A3B8]">
              Zoom and explore connected customers, invoices, delays, suppliers, and risk alerts to
              see the exact reasoning behind each AI COO decision.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0F172A] border border-white/[0.08] self-start">
            {MEMORY_CHAINS.map((chain, idx) => (
              <button
                key={chain.id}
                type="button"
                onClick={() => {
                  setChainIndex(idx);
                  setSelectedNodeIdx(chain.nodes.length - 1);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  chainIndex === idx
                    ? 'bg-[#00D4FF] text-[#071120]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                Graph 0{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Interactive Zoomable Knowledge Graph */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08] mb-4">
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#F8FAFC]">
                  {activeChain.title}
                </div>
                <div className="text-xs text-[#94A3B8] mt-0.5 truncate">
                  {activeChain.subtitle}
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  aria-label="Zoom out graph"
                  onClick={handleZoomOut}
                  className="p-2 rounded-lg bg-[#071120] border border-white/[0.1] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="font-mono text-xs text-[#94A3B8] w-11 text-center tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  aria-label="Zoom in graph"
                  onClick={handleZoomIn}
                  className="p-2 rounded-lg bg-[#071120] border border-white/[0.1] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Reset graph zoom"
                  onClick={handleZoomReset}
                  className="p-2 rounded-lg bg-[#071120] border border-white/[0.1] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#071120]/90 border border-white/[0.06] overflow-hidden">
              <div
                className="transition-transform duration-300 ease-out origin-center"
                style={{ transform: `scale(${zoom})` }}
              >
                <svg
                  viewBox="0 0 465 390"
                  className="w-full h-auto block"
                  role="img"
                  aria-label="Interactive Business Memory Knowledge Graph"
                >
                  {/* Causal Pathway Edges */}
                  {activeChain.nodes.slice(0, -1).map((node, idx) => {
                    const from = NODE_COORDS[idx];
                    const to = NODE_COORDS[idx + 1];
                    const isHighlighted =
                      idx === selectedNodeIdx || idx + 1 === selectedNodeIdx;
                    return (
                      <g key={`edge-${node.id}`}>
                        <line
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={isHighlighted ? node.accent : 'rgba(0, 212, 255, 0.28)'}
                          strokeWidth={isHighlighted ? 2.5 : 1.5}
                        />
                        <motion.circle
                          r="3"
                          fill={activeChain.nodes[idx + 1].accent}
                          animate={{
                            cx: [from.x, to.x],
                            cy: [from.y, to.y],
                          }}
                          transition={{
                            duration: 2.0,
                            repeat: Infinity,
                            delay: idx * 0.35,
                            ease: 'linear',
                          }}
                        />
                      </g>
                    );
                  })}

                  {/* Secondary feedback loop from Decision Recommendation back to Customer */}
                  <line
                    x1={NODE_COORDS[5].x}
                    y1={NODE_COORDS[5].y}
                    x2={NODE_COORDS[0].x}
                    y2={NODE_COORDS[0].y}
                    stroke="rgba(168, 85, 247, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />

                  {activeChain.nodes.map((node, idx) => {
                    const pos = NODE_COORDS[idx];
                    const isSelected = idx === selectedNodeIdx;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedNodeIdx(idx)}
                        className="cursor-pointer"
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedNodeIdx(idx);
                          }
                        }}
                      >
                        {isSelected && (
                          <rect
                            x={pos.x - 86}
                            y={pos.y - 31}
                            width="172"
                            height="62"
                            rx="14"
                            fill="none"
                            stroke={node.accent}
                            strokeOpacity="0.55"
                            strokeWidth="1.5"
                            strokeDasharray="4 3"
                          />
                        )}
                        <rect
                          x={pos.x - 80}
                          y={pos.y - 25}
                          width="160"
                          height="50"
                          rx="11"
                          fill={isSelected ? '#0F172A' : '#081120'}
                          stroke={isSelected ? node.accent : 'rgba(248, 250, 252, 0.16)'}
                          strokeWidth={isSelected ? 2 : 1}
                        />
                        <text
                          x={pos.x}
                          y={pos.y - 3}
                          textAnchor="middle"
                          fill="#F8FAFC"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="Outfit, sans-serif"
                        >
                          {node.label}
                        </text>
                        <text
                          x={pos.x}
                          y={pos.y + 14}
                          textAnchor="middle"
                          fill={node.accent}
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.metric}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              {activeChain.nodes.map((node, idx) => (
                <React.Fragment key={`seq-${node.id}`}>
                  <button
                    type="button"
                    onClick={() => setSelectedNodeIdx(idx)}
                    className={`px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                      idx === selectedNodeIdx
                        ? 'bg-[#0F172A] text-[#F8FAFC] border-white/30'
                        : 'bg-transparent text-[#94A3B8] border-white/[0.08] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {idx + 1}. {node.entityType}
                  </button>
                  {idx < activeChain.nodes.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-[#64748B]" aria-hidden="true" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Decision Reasoning Panel */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
            >
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#00D4FF]">
                  <Network className="w-4 h-4" />
                  <span>Node 0{selectedNodeIdx + 1} · {activeNode.entityType}</span>
                </div>
                <span
                  className="font-mono text-xs font-semibold tabular-nums"
                  style={{ color: activeNode.accent }}
                >
                  {activeNode.metric}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F8FAFC] mt-5">
                {activeNode.label}
              </h3>

              <div className="mt-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A855F7] mb-2">
                  <BrainCircuit className="w-4 h-4" />
                  <span>Reasoning Behind Decision</span>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                  {activeNode.whyAiDecided}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-4">
                <div>
                  <div className="text-xs text-[#94A3B8]">Verified Memory Source</div>
                  <div className="font-mono text-xs text-[#00D4FF] mt-1">
                    {activeNode.evidenceRef}
                  </div>
                </div>

                <div className="rounded-xl bg-[#071120] border border-white/[0.08] p-4">
                  <div className="text-xs font-semibold text-[#00FF99] mb-1">
                    Recommended Action Step
                  </div>
                  <div className="text-sm font-semibold text-[#F8FAFC]">
                    {activeNode.decisionAction}
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Explore Causal Chain</span>
              <button
                type="button"
                onClick={() =>
                  setSelectedNodeIdx((prev) => (prev + 1) % activeChain.nodes.length)
                }
                className="font-semibold text-[#00D4FF] hover:underline cursor-pointer"
              >
                Next Connected Node →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
