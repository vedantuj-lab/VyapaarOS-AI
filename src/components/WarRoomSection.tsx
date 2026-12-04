import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Expand,
  FileText,
  HeartHandshake,
  MessageSquare,
  RotateCcw,
  Search,
  Send,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  CRITICAL_DECISIONS,
  CUSTOMERS,
  INVOICES,
  OPPORTUNITIES,
  SUPPLIERS,
  WHATSAPP_CONVERSATIONS,
  formatInr,
  type CriticalDecision,
} from '../data/vyapaarData';
import { MagneticButton } from './MagneticButton';

type WarRoomTab = 'decisions' | 'customers' | 'suppliers' | 'invoices' | 'whatsapp';

interface WarRoomSectionProps {
  externalTab?: WarRoomTab;
  onTabChange?: (tab: WarRoomTab) => void;
  externalDecisionId?: string;
  onDecisionExecuted?: () => void;
  onEnterCinematicMode: () => void;
}

function getSeverityDisplay(severity: CriticalDecision['severity']) {
  switch (severity) {
    case 'Critical':
      return {
        label: 'Revenue Risk Recovery',
        color: '#FFB649',
        Icon: AlertTriangle,
      };
    case 'High':
      return {
        label: 'Follow-Up Action',
        color: '#A855F7',
        Icon: Clock,
      };
    case 'Ready':
      return {
        label: 'Recommended Action',
        color: '#A855F7',
        Icon: CheckCircle2,
      };
    case 'Hold':
      return {
        label: 'Relationship Alert',
        color: '#FFB649',
        Icon: ShieldAlert,
      };
    case 'Growth':
      return {
        label: 'Outstanding Opportunity',
        color: '#00FF99',
        Icon: TrendingUp,
      };
  }
}

export const WarRoomSection: React.FC<WarRoomSectionProps> = ({
  externalTab,
  onTabChange,
  externalDecisionId,
  onDecisionExecuted,
  onEnterCinematicMode,
}) => {
  const [internalTab, setInternalTab] = useState<WarRoomTab>('decisions');
  const activeTab = externalTab ?? internalTab;
  const setActiveTab = (tab: WarRoomTab) => {
    setInternalTab(tab);
    onTabChange?.(tab);
  };

  const [selectedDecisionId, setSelectedDecisionId] = useState<string>(
    CRITICAL_DECISIONS[0].id
  );

  useEffect(() => {
    if (externalDecisionId) {
      setSelectedDecisionId(externalDecisionId);
      setInternalTab('decisions');
    }
  }, [externalDecisionId]);

  const [executedIds, setExecutedIds] = useState<Record<string, boolean>>({});
  const [deferredIds, setDeferredIds] = useState<Record<string, boolean>>({});
  const [customDrafts, setCustomDrafts] = useState<Record<string, string>>({});
  const [executionNotice, setExecutionNotice] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [customerRiskFilter, setCustomerRiskFilter] = useState<string>('All');
  const [invoiceStatusFilter, setInvoiceStatusFilter] = useState<string>('All');
  const [waCategoryFilter, setWaCategoryFilter] = useState<string>('All');

  const activeDecision =
    CRITICAL_DECISIONS.find((d) => d.id === selectedDecisionId) ??
    CRITICAL_DECISIONS[0];

  const executedCount = Object.values(executedIds).filter(Boolean).length;

  const unlockedLiquidityInr = useMemo(() => {
    return CRITICAL_DECISIONS.reduce((sum, d) => {
      if (executedIds[d.id]) {
        return sum + d.impactInr;
      }
      return sum;
    }, 0);
  }, [executedIds]);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CUSTOMERS.filter((c) => {
      const matchesRisk =
        customerRiskFilter === 'All' || c.riskTier === customerRiskFilter;
      const matchesQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.ownerName.toLowerCase().includes(q);
      return matchesRisk && matchesQuery;
    });
  }, [searchQuery, customerRiskFilter]);

  const filteredSuppliers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SUPPLIERS.filter(
      (s) =>
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredInvoices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INVOICES.filter((inv) => {
      const matchesStatus =
        invoiceStatusFilter === 'All' || inv.status === invoiceStatusFilter;
      const matchesQuery =
        !q ||
        inv.id.toLowerCase().includes(q) ||
        inv.partyName.toLowerCase().includes(q) ||
        inv.itemsSummary.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [searchQuery, invoiceStatusFilter]);

  const filteredMessages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return WHATSAPP_CONVERSATIONS.filter((msg) => {
      const matchesCat =
        waCategoryFilter === 'All' || msg.signalCategory === waCategoryFilter;
      const matchesQuery =
        !q ||
        msg.partyName.toLowerCase().includes(q) ||
        msg.message.toLowerCase().includes(q) ||
        msg.extractedSignal.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, waCategoryFilter]);

  const handleExecuteDecision = (decision: CriticalDecision) => {
    setExecutedIds((prev) => ({ ...prev, [decision.id]: true }));
    setDeferredIds((prev) => ({ ...prev, [decision.id]: false }));
    setExecutionNotice(
      `Executed "${decision.primaryActionLabel}" for ${decision.entityName}.`
    );
    onDecisionExecuted?.();
  };

  const handleDeferDecision = (decision: CriticalDecision) => {
    setDeferredIds((prev) => ({ ...prev, [decision.id]: true }));
    setExecutedIds((prev) => ({ ...prev, [decision.id]: false }));
    setExecutionNotice(
      `Deferred decision for ${decision.entityName} by 24 hours.`
    );
  };

  const handleResetWarRoom = () => {
    setExecutedIds({});
    setDeferredIds({});
    setExecutionNotice('All 5 priority decisions restored to active mission queue.');
  };

  const currentDraft =
    customDrafts[activeDecision.id] ?? activeDecision.draftedMessage;
  const isExecuted = Boolean(executedIds[activeDecision.id]);
  const isDeferred = Boolean(deferredIds[activeDecision.id]);
  const activeSeverity = getSeverityDisplay(activeDecision.severity);
  const ActiveSeverityIcon = activeSeverity.Icon;

  const totalOpportunityValue = OPPORTUNITIES.reduce(
    (sum, o) => sum + o.expectedRevenueInr,
    0
  );

  return (
    <section
      id="war-room"
      className="border-b border-white/[0.08] py-20 lg:py-24 bg-[#071120]/84 relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[#00D4FF]/[0.06] blur-[150px]"
      />

      <div className="relative mx-auto max-w-[1320px] px-6">
        {/* Mission Control Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#00D4FF] mb-2">
              Business War Room · AI COO Mission Control Center
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Top Priority Decisions
            </h2>
            <p className="mt-2 max-w-2xl text-base text-[#94A3B8]">
              NASA-grade decision command unifying revenue risk, relationship alerts, outstanding
              opportunities, decision confidence, and immediate action execution.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={onEnterCinematicMode}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#060D1A] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] shadow-[0_0_24px_-6px_rgba(0,212,255,0.6)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Expand className="w-3.5 h-3.5" />
              <span>Enter Cinematic Command View</span>
            </MagneticButton>

            <button
              type="button"
              onClick={handleResetWarRoom}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium text-[#CBD5E1] bg-[#0F172A] border border-white/[0.12] rounded-lg hover:text-[#F8FAFC] hover:border-white/[0.25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Queue</span>
            </button>
          </div>
        </div>

        {/* 4 Core Mission Control Dimensions: Revenue Risk, Relationship Alerts, Outstanding Opportunities, Recommended Actions */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6 mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <AlertTriangle className="w-3.5 h-3.5 text-[#FFB649]" />
              <span>Revenue Risk</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#FFB649] tabular-nums">
              ₹2,40,000
            </div>
            <div className="mt-1 text-xs text-[#94A3B8]">
              3 overdue accounts + ₹1.2L hold
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <HeartHandshake className="w-3.5 h-3.5 text-[#00D4FF]" />
              <span>Relationship Alerts</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#00D4FF] tabular-nums">
              5 Active
            </div>
            <div className="mt-1 text-xs text-[#94A3B8]">
              2 promise extensions · 1 cheque flag
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <TrendingUp className="w-3.5 h-3.5 text-[#00FF99]" />
              <span>Outstanding Opportunities</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#00FF99] tabular-nums">
              {formatInr(totalOpportunityValue)}
            </div>
            <div className="mt-1 text-xs text-[#94A3B8]">
              Top match: 87% Switch bundle (₹52K)
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
              <Send className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>Recommended Actions</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-[#A855F7] tabular-nums">
              {executedCount} / 5 Executed
            </div>
            <div className="mt-1 text-xs text-[#00FF99] font-mono tabular-nums">
              Unlocked: {formatInr(unlockedLiquidityInr)}
            </div>
          </div>
        </div>

        {/* Workspace Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div
            role="tablist"
            aria-label="War Room views"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#0F172A] border border-white/[0.08]"
          >
            {(
              [
                { id: 'decisions', label: 'Top Priority Decisions' },
                { id: 'customers', label: 'Relationship Dossiers (15)' },
                { id: 'suppliers', label: 'Supplier Network (10)' },
                { id: 'invoices', label: 'Invoice Signals (25)' },
                { id: 'whatsapp', label: 'WhatsApp Feed (50)' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearchQuery('');
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#00D4FF] text-[#071120]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab !== 'decisions' && (
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${activeTab}...`}
                aria-label={`Filter ${activeTab}`}
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#0F172A] border border-white/[0.12] rounded-lg text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF]"
              />
            </div>
          )}
        </div>

        {/* MAIN VIEW: TOP PRIORITY DECISIONS */}
        {activeTab === 'decisions' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 flex flex-col gap-3">
              {CRITICAL_DECISIONS.map((decision) => {
                const isSelected = decision.id === activeDecision.id;
                const done = Boolean(executedIds[decision.id]);
                const deferred = Boolean(deferredIds[decision.id]);
                const sev = getSeverityDisplay(decision.severity);
                const SevIcon = sev.Icon;

                return (
                  <button
                    key={decision.id}
                    type="button"
                    onClick={() => {
                      setSelectedDecisionId(decision.id);
                      setExecutionNotice(null);
                    }}
                    className={`text-left p-5 rounded-xl border transition-all cursor-pointer hud-card-hover ${
                      isSelected
                        ? 'bg-[#0F172A] border-[#00D4FF]/70 shadow-[0_16px_38px_-18px_rgba(0,212,255,0.48)]'
                        : 'bg-[#081120]/85 border-white/[0.08] hover:border-white/[0.22]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 text-xs mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-mono font-semibold text-[#00D4FF] tabular-nums shrink-0">
                          Priority {decision.priorityRank}
                        </span>
                        <span className="text-[#64748B]" aria-hidden="true">
                          ·
                        </span>
                        <SevIcon
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: done ? '#00FF99' : sev.color }}
                        />
                        <span
                          className="font-medium truncate"
                          style={{ color: done ? '#00FF99' : sev.color }}
                        >
                          {done
                            ? 'Action Executed'
                            : deferred
                            ? 'Deferred 24h'
                            : sev.label}
                        </span>
                      </div>

                      <span
                        className={`font-mono text-xs font-medium tabular-nums shrink-0 ${
                          decision.riskLevel === 'Critical'
                            ? 'text-[#FFB649]'
                            : decision.riskLevel === 'Elevated'
                            ? 'text-[#00D4FF]'
                            : 'text-[#00FF99]'
                        }`}
                      >
                        {decision.riskLevel} Risk
                      </span>
                    </div>

                    <div
                      className={`text-base font-semibold leading-snug ${
                        done ? 'text-[#94A3B8] line-through' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {decision.title}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/[0.06] grid grid-cols-3 gap-3 text-xs">
                      <div>
                        <div className="text-[#94A3B8]">Expected Impact</div>
                        <div className="font-mono font-semibold text-[#00FF99] mt-0.5 truncate tabular-nums">
                          {decision.impactLabel}
                        </div>
                      </div>
                      <div>
                        <div className="text-[#94A3B8]">Value / Potential</div>
                        <div className="font-mono font-semibold text-[#F8FAFC] mt-0.5 tabular-nums">
                          {formatInr(decision.revenuePotentialInr)}
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center justify-between text-[#94A3B8]">
                          <span>Confidence</span>
                          <span className="font-mono text-[#00D4FF] tabular-nums">
                            {decision.confidence}%
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full rounded-full bg-[#071120] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#00D4FF] to-[#00FF99]"
                            style={{ width: `${decision.confidence}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Decision Execution Console */}
            <div className="lg:col-span-6 glass-panel rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <motion.div
                key={activeDecision.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.16 }}
              >
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div>
                    <div className="flex items-center gap-2 text-xs mb-2">
                      <span className="font-mono font-semibold text-[#00D4FF]">
                        Priority {activeDecision.priorityRank}
                      </span>
                      <span className="text-[#64748B]" aria-hidden="true">
                        ·
                      </span>
                      <ActiveSeverityIcon
                        className="w-4 h-4"
                        style={{ color: isExecuted ? '#00FF99' : activeSeverity.color }}
                      />
                      <span
                        className="font-semibold"
                        style={{ color: isExecuted ? '#00FF99' : activeSeverity.color }}
                      >
                        {isExecuted
                          ? 'Action Executed'
                          : isDeferred
                          ? 'Deferred 24 Hours'
                          : activeSeverity.label}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#F8FAFC]">
                      {activeDecision.title}
                    </h3>
                    <div className="mt-1 text-xs text-[#94A3B8]">
                      Action Window: {activeDecision.deadlineLabel}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-white/[0.08]">
                  <div>
                    <div className="text-[11px] text-[#94A3B8]">Expected Business Impact</div>
                    <div className="font-mono text-sm font-bold text-[#00FF99] mt-0.5 tabular-nums">
                      {formatInr(activeDecision.impactInr)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#94A3B8]">Decision Confidence</div>
                    <div className="font-mono text-sm font-bold text-[#00D4FF] mt-0.5 tabular-nums">
                      {activeDecision.confidence}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#94A3B8]">Revenue Potential</div>
                    <div className="font-mono text-sm font-bold text-[#F8FAFC] mt-0.5 tabular-nums">
                      {formatInr(activeDecision.revenuePotentialInr)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#94A3B8]">Risk Level</div>
                    <div
                      className={`font-mono text-sm font-bold mt-0.5 ${
                        activeDecision.riskLevel === 'Critical'
                          ? 'text-[#FFB649]'
                          : activeDecision.riskLevel === 'Elevated'
                          ? 'text-[#00D4FF]'
                          : 'text-[#00FF99]'
                      }`}
                    >
                      {activeDecision.riskLevel}
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="text-xs font-semibold text-[#00D4FF] mb-2">
                    AI COO Operational Reasoning
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed text-[#E2E8F0]">
                    {activeDecision.whyNow}
                  </p>
                </div>

                <div className="mt-5 pt-5 border-t border-white/[0.08]">
                  <div className="text-xs font-semibold text-[#94A3B8] mb-3">
                    Linked Intelligence Trail
                  </div>
                  <ul className="space-y-2">
                    {activeDecision.evidenceChain.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-5 border-t border-white/[0.08]">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <label
                      htmlFor="drafted-action-msg"
                      className="text-xs font-semibold text-[#A855F7]"
                    >
                      Action Planner · Prepared Payload ({activeDecision.entityName})
                    </label>
                    <span className="text-xs text-[#64748B]">Editable before execution</span>
                  </div>
                  <textarea
                    id="drafted-action-msg"
                    rows={3}
                    value={currentDraft}
                    onChange={(e) =>
                      setCustomDrafts((prev) => ({
                        ...prev,
                        [activeDecision.id]: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl bg-[#071120] border border-white/[0.1] p-3.5 text-sm text-[#F8FAFC] leading-relaxed focus:outline-none focus:border-[#A855F7]"
                  />
                </div>
              </motion.div>

              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                {executionNotice && (
                  <div className="mb-4 rounded-lg bg-[#00FF99]/10 border border-[#00FF99]/30 px-4 py-2.5 text-xs font-medium text-[#00FF99]">
                    {executionNotice}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <MagneticButton
                      onClick={() => handleExecuteDecision(activeDecision)}
                      className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isExecuted
                          ? 'bg-[#00FF99] text-[#071120]'
                          : 'bg-[#A855F7] text-[#F8FAFC] hover:bg-[#9333EA] shadow-[0_0_24px_-6px_rgba(168,85,247,0.65)]'
                      }`}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>
                        {isExecuted
                          ? 'Action Executed'
                          : activeDecision.primaryActionLabel}
                      </span>
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => handleDeferDecision(activeDecision)}
                      className="px-4 py-2.5 text-xs font-medium text-[#CBD5E1] bg-[#071120] border border-white/[0.12] rounded-lg hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Defer 24 Hours
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('whatsapp')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#00D4FF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inspect WhatsApp Signals</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DOSSIER VIEWS (15 Customers / 10 Suppliers / 25 Invoices / 50 WhatsApp) */}
        {activeTab === 'customers' && (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08]">
              <div className="text-sm font-semibold text-[#F8FAFC]">
                15 Relationship Intelligence Dossiers
              </div>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#071120] border border-white/[0.08]">
                {['All', 'Low', 'Moderate', 'Elevated'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setCustomerRiskFilter(tier)}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      customerRiskFilter === tier
                        ? 'bg-[#00D4FF] text-[#071120]'
                        : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {tier} Risk
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
              {filteredCustomers.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#F8FAFC] truncate">
                        {c.name}
                      </span>
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          c.riskTier === 'Low'
                            ? 'text-[#00FF99]'
                            : c.riskTier === 'Moderate'
                            ? 'text-[#00D4FF]'
                            : 'text-[#FFB649]'
                        }`}
                      >
                        {c.trustScore}/100
                      </span>
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      {c.ownerName} · {c.city}
                    </div>
                    <p className="mt-3 text-xs text-[#CBD5E1] leading-relaxed">
                      {c.recommendedNextMove}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-[#94A3B8]">
                      Out: <strong className="text-[#F8FAFC]">{formatInr(c.outstandingInr)}</strong>
                    </span>
                    <span className="text-[#FFB649]">{c.avgDelayDays}d delay</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
              <div className="text-sm font-semibold text-[#F8FAFC]">
                10 Supplier Margin &amp; Reliability Profiles
              </div>
              <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
                {filteredSuppliers.length} suppliers
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
              {filteredSuppliers.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#F8FAFC]">{s.name}</div>
                      <div className="text-xs text-[#94A3B8]">
                        {s.contactPerson} · {s.city} · {s.category}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold ${
                        s.rating === 'Preferred'
                          ? 'text-[#00FF99]'
                          : s.rating === 'Standard'
                          ? 'text-[#00D4FF]'
                          : 'text-[#FFB649]'
                      }`}
                    >
                      {s.rating}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                    <div>
                      <span className="text-[#94A3B8]">On-Time: </span>
                      <span className="text-[#00FF99]">{s.onTimeRate}%</span>
                    </div>
                    <div>
                      <span className="text-[#94A3B8]">Terms: </span>
                      <span className="text-[#F8FAFC]">{s.creditTermsDays}d</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#A855F7]">{formatInr(s.activePoInr)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'invoices' && (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08]">
              <div className="text-sm font-semibold text-[#F8FAFC] flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#00D4FF]" />
                <span>25 Invoice Memory Signals</span>
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#071120] border border-white/[0.08]">
                {['All', 'Overdue', 'Due Soon', 'Pending Approval', 'Paid'].map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setInvoiceStatusFilter(st)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        invoiceStatusFilter === st
                          ? 'bg-[#00D4FF] text-[#071120]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="divide-y divide-white/[0.06] max-h-[520px] overflow-y-auto">
              {filteredInvoices.map((inv) => (
                <div
                  key={inv.id}
                  className="px-6 py-3.5 hover:bg-white/[0.025] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#00D4FF]">
                        {inv.id}
                      </span>
                      <span className="text-[#64748B]" aria-hidden="true">·</span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {inv.partyName}
                      </span>
                      <span className="text-[#64748B]" aria-hidden="true">·</span>
                      <span className="text-[#94A3B8]">{inv.partyType}</span>
                    </div>
                    <div className="text-xs text-[#94A3B8] mt-0.5">
                      {inv.itemsSummary}
                    </div>
                  </div>

                  <div className="flex items-center gap-5 shrink-0 font-mono text-xs tabular-nums">
                    <span className="text-[#94A3B8]">Due {inv.dueDate}</span>
                    <span className="text-sm font-semibold text-[#F8FAFC]">
                      {formatInr(inv.amountInr)}
                    </span>
                    <span
                      className={`font-semibold ${
                        inv.status === 'Overdue'
                          ? 'text-[#FFB649]'
                          : inv.status === 'Paid'
                          ? 'text-[#00FF99]'
                          : inv.status === 'Pending Approval'
                          ? 'text-[#A855F7]'
                          : 'text-[#00D4FF]'
                      }`}
                    >
                      {inv.status}
                      {inv.daysOverdue > 0 ? ` (${inv.daysOverdue}d)` : ''}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'whatsapp' && (
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.08]">
              <div className="text-sm font-semibold text-[#F8FAFC]">
                50 WhatsApp Context Signals
              </div>
              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#071120] border border-white/[0.08]">
                {['All', 'Collection', 'Lead', 'Credit', 'Opportunity', 'Supply'].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setWaCategoryFilter(cat)}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        waCategoryFilter === cat
                          ? 'bg-[#00D4FF] text-[#071120]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="divide-y divide-white/[0.06] max-h-[520px] overflow-y-auto">
              {filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="px-6 py-4 hover:bg-white/[0.025] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-1">
                      <span className="font-mono text-[#00D4FF]">{msg.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#F8FAFC]">
                        {msg.partyName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{msg.contactName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p className="text-sm text-[#E2E8F0] leading-relaxed">
                      &ldquo;{msg.message}&rdquo;
                    </p>
                  </div>

                  <div className="lg:text-right shrink-0">
                    <div className="text-xs font-medium text-[#94A3B8]">
                      {msg.signalCategory} Signal
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#00FF99] mt-0.5">
                      {msg.extractedSignal}
                    </div>
                  </div>
                </div>
              ))}
              {filteredMessages.length === 0 && (
                <div className="py-10 text-center text-sm text-[#94A3B8]">
                  No WhatsApp signals match your filter.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
