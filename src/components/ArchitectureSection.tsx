import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Database, Layers, Network, Shield, Workflow } from 'lucide-react';

interface ArchLayer {
  id: string;
  step: string;
  title: string;
  stackLabel: string;
  summary: string;
  details: string[];
  accent: string;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: 'ingestion',
    step: '01',
    title: 'Multi-Channel Ingestion',
    stackLabel: 'WhatsApp · Invoices · Customer Data · Supplier Data',
    summary:
      'Continuously normalizes unstructured Hinglish WhatsApp chats, PDF/Tally invoices, customer payment ledgers, and supplier rate sheets.',
    details: [
      'Event-driven ingestion pipelines via FastAPI webhooks',
      'OCR + structured entity parsing with Gemini multimodal models',
      'Zero manual data entry required from the business owner',
    ],
    accent: '#00D4FF',
  },
  {
    id: 'graph',
    step: '02',
    title: 'Business Context Graph',
    stackLabel: 'PostgreSQL Relational Ledger + Graph Edges',
    summary:
      'Resolves every phone number, GSTIN, invoice ID, and SKU into a persistent relationship memory across customers and suppliers.',
    details: [
      'Links informal chat promises directly to open invoice aging',
      'Tracks historical trust velocity, cheque returns, and margin rebates',
      'Maintains unified state across 15+ accounts and 10+ suppliers',
    ],
    accent: '#00D4FF',
  },
  {
    id: 'superlinked',
    step: '03',
    title: 'Superlinked SIE',
    stackLabel: 'Semantic Intelligence & Multi-Attribute Embeddings',
    summary:
      'Combines recency, monetary exposure, SKU buying affinity, and conversational sentiment into real-time vector retrieval.',
    details: [
      'Scores cross-sell likelihood (e.g., Wire buyers → Modular Switches)',
      'Weights payment delay drift against relationship tenure',
      'Sub-50ms contextual retrieval for every morning War Room cycle',
    ],
    accent: '#00FF99',
  },
  {
    id: 'decision',
    step: '04',
    title: 'Decision Engine',
    stackLabel: 'Gemini Reasoning + Financial Guardrails',
    summary:
      'Evaluates risk vs reward across cash recovery, credit holds, supplier PO timing, and high-urgency sales leads.',
    details: [
      'Eliminates dashboard noise by ranking the top 5 daily decisions',
      'Runs counterfactual What-If cash-flow checks before recommending credit',
      'Attaches verifiable invoice and WhatsApp citations to every decision',
    ],
    accent: '#FFB649',
  },
  {
    id: 'coo',
    step: '05',
    title: 'AI COO Interface',
    stackLabel: 'Next.js / React · TypeScript · Tailwind · Framer Motion · Clerk Auth',
    summary:
      'Presents the Business War Room command center where owners review evidence and trigger 1-click actions.',
    details: [
      'Pre-drafts culturally fluent Hinglish/English WhatsApp follow-ups',
      'Provides single-click PO approvals and credit hold enforcement',
      'Role-scoped executive access deployed on edge infrastructure',
    ],
    accent: '#00D4FF',
  },
  {
    id: 'outcome',
    step: '06',
    title: 'Measurable Business Outcome',
    stackLabel: 'Faster Collections · Lower Bad Debt · Higher Margin',
    summary:
      'Converts operational chaos into predictable working capital, protected pipeline, and compounding SMB growth.',
    details: [
      'Faster DSO recovery without damaging high-trust relationships',
      'Zero missed ₹4L+ leads due to delayed owner responses',
      'Proactive capture of supplier margin locks and SKU upsells',
    ],
    accent: '#00FF99',
  },
];

export const ArchitectureSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('superlinked');
  const activeLayer =
    ARCH_LAYERS.find((l) => l.id === selectedId) ?? ARCH_LAYERS[2];

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#071120]/85 relative">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              System Architecture
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Built for Autonomous Operational Intelligence
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Click any architecture layer to inspect how raw SMB signals transform into executive
              business outcomes.
            </p>
          </div>

          <div className="text-xs text-[#94A3B8]">
            Stack: <span className="text-[#F8FAFC]">Next.js · FastAPI · PostgreSQL · Gemini · Superlinked SIE · Clerk</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Architecture Flow Diagram */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {/* Layer 1: 4 Input Sources */}
            <div>
              <div className="text-xs font-semibold text-[#94A3B8] mb-3">
                Data Sources
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {['WhatsApp', 'Invoices', 'Customer Data', 'Supplier Data'].map(
                  (source) => (
                    <button
                      key={source}
                      type="button"
                      onClick={() => setSelectedId('ingestion')}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-center transition-colors cursor-pointer ${
                        selectedId === 'ingestion'
                          ? 'bg-[#00D4FF]/15 border-[#00D4FF]/60 text-[#F8FAFC]'
                          : 'bg-[#081120] border-white/[0.1] text-[#CBD5E1] hover:border-white/[0.25]'
                      }`}
                    >
                      {source}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex justify-center py-2.5" aria-hidden="true">
              <ArrowDown className="w-4 h-4 text-[#00D4FF]" />
            </div>

            {/* Vertical Intelligence Spine */}
            <div className="space-y-2.5">
              {ARCH_LAYERS.slice(1).map((layer, index) => {
                const isSelected = layer.id === selectedId;
                return (
                  <React.Fragment key={layer.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(layer.id)}
                      className={`w-full text-left flex items-center justify-between gap-4 px-5 py-3.5 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#081120] border-[#00D4FF]/65 shadow-[0_0_24px_-12px_rgba(0,212,255,0.5)]'
                          : 'bg-[#081120]/65 border-white/[0.08] hover:border-white/[0.2]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className="font-mono text-xs font-semibold tabular-nums"
                          style={{ color: layer.accent }}
                        >
                          {layer.step}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                            {layer.title}
                          </div>
                          <div className="text-xs text-[#94A3B8] truncate">
                            {layer.stackLabel}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-colors ${
                          isSelected ? 'text-[#00D4FF]' : 'text-[#64748B]'
                        }`}
                      />
                    </button>
                    {index < ARCH_LAYERS.slice(1).length - 1 && (
                      <div className="flex justify-center" aria-hidden="true">
                        <ArrowDown className="w-3.5 h-3.5 text-[#334155]" />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Right Layer Inspector */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#00D4FF] mb-4">
                {selectedId === 'graph' ? (
                  <Network className="w-4 h-4" />
                ) : selectedId === 'superlinked' ? (
                  <Layers className="w-4 h-4" />
                ) : selectedId === 'decision' ? (
                  <Workflow className="w-4 h-4" />
                ) : selectedId === 'outcome' ? (
                  <Shield className="w-4 h-4" />
                ) : (
                  <Database className="w-4 h-4" />
                )}
                <span>Layer {activeLayer.step} Specification</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                {activeLayer.title}
              </h3>
              <p className="font-mono text-xs text-[#94A3B8] mt-1">
                {activeLayer.stackLabel}
              </p>

              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                {activeLayer.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <div className="text-xs font-semibold text-[#94A3B8] mb-3">
                  Key Capabilities
                </div>
                <ul className="space-y-3">
                  {activeLayer.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: activeLayer.accent }}
                        aria-hidden="true"
                      />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#94A3B8]">
              <span>Architecture Guarantee</span>
              <span className="font-medium text-[#00FF99]">
                Decision-First Execution
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
