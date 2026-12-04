import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowDown,
  CheckCircle2,
  Cpu,
  FileUp,
  HeartHandshake,
  ListChecks,
  Loader2,
  Play,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { formatInr } from '../data/vyapaarData';

interface FlowStageOutput {
  partyName: string;
  invoiceNumber: string;
  amountInr: number;
  dueStatus: string;
  relationshipInsight: string;
  riskAssessment: string;
  riskLevel: string;
  decisionTitle: string;
  actionSteps: string[];
}

const SAMPLE_FLOW_INPUTS = [
  {
    id: 'ganesh',
    label: 'Shree Ganesh Electricals (₹85,000 Overdue)',
    invoiceText:
      'TAX INVOICE INV-2048 | Party: Shree Ganesh Electricals, Pune | Items: 1.5mm & 2.5mm FR Copper Coils (120 Boxes) | Total: ₹85,000 | Issued: 02-Nov-2026 | Due: 16-Nov-2026 (18 days overdue)',
    whatsappNote:
      'Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, 3 din aur ruk jao. Also Hinjewadi site quote chahiye next week.',
    baseline: {
      partyName: 'Shree Ganesh Electricals',
      invoiceNumber: 'INV-2048',
      amountInr: 85000,
      dueStatus: '18 days overdue (Due Nov 16)',
      relationshipInsight:
        'Trust Score 76/100 · Long-term Pune contractor, 2 recent promise extensions, active Hinjewadi expansion intent.',
      riskAssessment:
        'Moderate cash-lock risk; relationship intact so aggressive legal tone is counterproductive.',
      riskLevel: 'Elevated Liquidity Priority',
      decisionTitle: 'Recover ₹85,000 today using Hinjewadi quote leverage',
      actionSteps: [
        'Send WhatsApp linking new Hinjewadi quote release to today’s ₹85,000 NEFT.',
        'Call Ramesh Agarwal at 11:30 AM to confirm RTGS UTR.',
        'Auto-unlock Hinjewadi quotation immediately upon receipt.',
      ],
    },
  },
  {
    id: 'patel',
    label: 'Patel Enterprises (₹42,000 + Switch Upsell)',
    invoiceText:
      'TAX INVOICE INV-2049 | Party: Patel Enterprises, Ahmedabad | Items: 3.5C Armoured Cable 400m + Gland Kit | Total: ₹42,000 | Issued: 24-Nov-2026 | Due: 09-Dec-2026',
    whatsappNote:
      'Tower A ke liye 60 coil wire pahunch gaya. Agle hafte interior finishing start ho raha hai, switches bhi check karenge.',
    baseline: {
      partyName: 'Patel Enterprises',
      invoiceNumber: 'INV-2049',
      amountInr: 42000,
      dueStatus: 'Due in 5 days (On-time payer)',
      relationshipInsight:
        'Trust Score 94/100 · Pays 3 days early on average; Tower A entering finishing phase.',
      riskAssessment: 'Low credit risk (₹42K against ₹2.5L limit). High cross-sell readiness.',
      riskLevel: 'Low Risk · High Upsell',
      decisionTitle: 'Pitch ₹50,000 Anchor Roma Modular Switch Bundle Today',
      actionSteps: [
        'Reserve 48-hour Anchor Roma stock before 4% supplier price hike.',
        'Send curated builder combo quote to Harshad Patel via WhatsApp.',
        'Keep standard 30-day credit terms active.',
      ],
    },
  },
];

const PIPELINE_STAGES = [
  { id: 'upload', title: 'Invoice Uploaded', subtitle: 'PDF / Tally / Photo ingested', icon: FileUp },
  { id: 'extract', title: 'Data Extraction', subtitle: 'GSTIN, line items, due dates', icon: Sparkles },
  { id: 'relationship', title: 'Relationship Analysis', subtitle: 'WhatsApp tone & trust memory', icon: HeartHandshake },
  { id: 'risk', title: 'Risk Analysis', subtitle: 'Limit exposure & delay drift', icon: ShieldAlert },
  { id: 'decision', title: 'Decision Creation', subtitle: 'Ranked executive priority', icon: Cpu },
  { id: 'action', title: 'Action Plan', subtitle: '1-click WhatsApp & workflow', icon: ListChecks },
];

export const LiveFlowSection: React.FC = () => {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(SAMPLE_FLOW_INPUTS[0].id);
  const [invoiceText, setInvoiceText] = useState<string>(SAMPLE_FLOW_INPUTS[0].invoiceText);
  const [whatsappNote, setWhatsappNote] = useState<string>(SAMPLE_FLOW_INPUTS[0].whatsappNote);
  const [activeStep, setActiveStep] = useState<number>(5);
  const [isPlayingDemo, setIsPlayingDemo] = useState<boolean>(false);
  const [isAnalyzingAi, setIsAnalyzingAi] = useState<boolean>(false);
  const [flowOutput, setFlowOutput] = useState<FlowStageOutput>(
    SAMPLE_FLOW_INPUTS[0].baseline
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isPlayingDemo) return;
    setActiveStep(0);
    let step = 0;
    const interval = window.setInterval(() => {
      step += 1;
      if (step >= PIPELINE_STAGES.length) {
        window.clearInterval(interval);
        setIsPlayingDemo(false);
        return;
      }
      setActiveStep(step);
    }, 520);
    return () => window.clearInterval(interval);
  }, [isPlayingDemo]);

  const handleSelectPreset = (preset: (typeof SAMPLE_FLOW_INPUTS)[number]) => {
    setSelectedPresetId(preset.id);
    setInvoiceText(preset.invoiceText);
    setWhatsappNote(preset.whatsappNote);
    setFlowOutput(preset.baseline);
    setErrorMsg(null);
    setIsPlayingDemo(true);
  };

  const handleRunLiveAi = async () => {
    setIsAnalyzingAi(true);
    setErrorMsg(null);
    setActiveStep(1);

    try {
      const res = await fetch('/api/analyze-flow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invoiceText, whatsappNote }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Pipeline analysis failed.');
      }
      setFlowOutput(data as FlowStageOutput);
      setActiveStep(5);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to analyze pipeline payload.'
      );
    } finally {
      setIsAnalyzingAi(false);
    }
  };

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              Live Operating Flow
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              From Raw Invoice to Executive Action in Seconds
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              Watch how every uploaded invoice passes through extraction, relationship memory, risk
              scoring, and autonomous action planning.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SAMPLE_FLOW_INPUTS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                  selectedPresetId === preset.id
                    ? 'bg-[#00D4FF]/15 border-[#00D4FF]/60 text-[#F8FAFC]'
                    : 'bg-[#111827] border-white/[0.1] text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 6-Stage Animated Flow */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08] mb-4">
              <span className="text-sm font-semibold text-[#F8FAFC]">
                6-Stage Autonomous Pipeline
              </span>
              <button
                type="button"
                onClick={() => setIsPlayingDemo(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D4FF] hover:underline cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Replay Flow</span>
              </button>
            </div>

            <div className="space-y-2">
              {PIPELINE_STAGES.map((stage, idx) => {
                const Icon = stage.icon;
                const reached = idx <= activeStep;
                const current = idx === activeStep;
                return (
                  <React.Fragment key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left flex items-center justify-between gap-3 px-4 py-3 rounded-xl border transition-all cursor-pointer ${
                        current
                          ? 'bg-[#081120] border-[#00D4FF]/65'
                          : reached
                          ? 'bg-[#081120]/70 border-[#00FF99]/30'
                          : 'bg-[#081120]/30 border-white/[0.06] opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                            current
                              ? 'bg-[#00D4FF]/15 text-[#00D4FF]'
                              : reached
                              ? 'bg-[#00FF99]/15 text-[#00FF99]'
                              : 'bg-white/[0.05] text-[#64748B]'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#F8FAFC] truncate">
                            {stage.title}
                          </div>
                          <div className="text-xs text-[#94A3B8] truncate">
                            {stage.subtitle}
                          </div>
                        </div>
                      </div>
                      {reached && (
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            current ? 'text-[#00D4FF]' : 'text-[#00FF99]'
                          }`}
                        />
                      )}
                    </button>
                    {idx < PIPELINE_STAGES.length - 1 && (
                      <div className="flex justify-center" aria-hidden="true">
                        <ArrowDown
                          className={`w-3.5 h-3.5 ${
                            idx < activeStep ? 'text-[#00FF99]' : 'text-slate-700'
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Right: Live Input Payload + Stage Output */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="flow-invoice"
                    className="block text-xs font-semibold text-[#94A3B8] mb-2"
                  >
                    Incoming Invoice Payload
                  </label>
                  <textarea
                    id="flow-invoice"
                    rows={3}
                    value={invoiceText}
                    onChange={(e) => setInvoiceText(e.target.value)}
                    className="w-full rounded-xl bg-[#081120] border border-white/[0.1] p-3 text-xs text-[#F8FAFC] leading-relaxed focus:outline-none focus:border-[#00D4FF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="flow-whatsapp"
                    className="block text-xs font-semibold text-[#94A3B8] mb-2"
                  >
                    Matched WhatsApp Context
                  </label>
                  <textarea
                    id="flow-whatsapp"
                    rows={3}
                    value={whatsappNote}
                    onChange={(e) => setWhatsappNote(e.target.value)}
                    className="w-full rounded-xl bg-[#081120] border border-white/[0.1] p-3 text-xs text-[#F8FAFC] leading-relaxed focus:outline-none focus:border-[#00D4FF]"
                  />
                </div>
              </div>

              {errorMsg && (
                <div className="flex items-start gap-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 p-3.5 text-xs text-rose-200">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={isAnalyzingAi}
                  onClick={handleRunLiveAi}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#081120] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isAnalyzingAi ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Running Gemini Extraction...</span>
                    </>
                  ) : (
                    <span>Analyze Custom Payload with AI COO</span>
                  )}
                </button>
                <span className="text-xs text-[#94A3B8]">
                  Viewing Stage 0{activeStep + 1}: {PIPELINE_STAGES[activeStep].title}
                </span>
              </div>

              {/* Synthesized Pipeline Result */}
              <motion.div
                key={`${flowOutput.invoiceNumber}-${activeStep}`}
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2 }}
                className="pt-5 border-t border-white/[0.08] space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <div className="text-xs text-[#94A3B8]">Extracted Party</div>
                    <div className="text-sm font-semibold text-[#F8FAFC] mt-0.5">
                      {flowOutput.partyName}
                    </div>
                    <div className="font-mono text-xs text-[#00D4FF] mt-0.5">
                      {flowOutput.invoiceNumber}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#94A3B8]">Invoice Value</div>
                    <div className="font-mono text-xl font-bold text-[#F8FAFC] mt-0.5 tabular-nums">
                      {formatInr(flowOutput.amountInr)}
                    </div>
                    <div className="text-xs text-[#FFB649] mt-0.5">
                      {flowOutput.dueStatus}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#94A3B8]">Risk Classification</div>
                    <div className="text-sm font-semibold text-[#00FF99] mt-0.5">
                      {flowOutput.riskLevel}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <div className="text-xs font-semibold text-[#00D4FF] mb-1">
                      Relationship Analysis
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {flowOutput.relationshipInsight}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#FFB649] mb-1">
                      Risk Analysis
                    </div>
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {flowOutput.riskAssessment}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#081120] border border-[#00FF99]/30 p-4">
                  <div className="text-xs font-semibold text-[#00FF99] mb-1">
                    Created Decision & Action Plan
                  </div>
                  <div className="text-base font-bold text-[#F8FAFC] mb-2.5">
                    {flowOutput.decisionTitle}
                  </div>
                  <ul className="space-y-1.5">
                    {(flowOutput.actionSteps ?? []).map((step, i) => (
                      <li
                        key={step}
                        className="text-xs text-[#CBD5E1] flex items-start gap-2"
                      >
                        <span className="font-mono text-[#00D4FF]">0{i + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
