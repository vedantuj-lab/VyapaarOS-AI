import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  BrainCircuit,
  CheckCircle2,
  Clock,
  Crown,
  LogOut,
  MessageSquare,
  Settings,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Truck,
  X,
} from 'lucide-react';
import {
  CRITICAL_DECISIONS,
  CUSTOMERS,
  INVOICES,
  OPPORTUNITIES,
  SUPPLIERS,
  WHATSAPP_CONVERSATIONS,
  formatInr,
} from '../data/vyapaarData';
import {
  DEMO_PERSONAS,
  EXECUTIVE_PROFILE,
  PROCUREMENT_DECISIONS,
  SALES_LEADS,
  WORKSPACE_NOTIFICATIONS,
  type DemoRoleId,
} from '../data/roleAuthData';
import { MagneticButton } from './MagneticButton';
import { WarRoomSection } from './WarRoomSection';
import { OpportunityRadarSection } from './OpportunityRadarSection';
import { RelationshipRadarSection } from './RelationshipRadarSection';
import { DecisionTimelineSection } from './DecisionTimelineSection';
import { BusinessMemoryGraphSection } from './BusinessMemoryGraphSection';
import { SuperlinkedSieSection } from './SuperlinkedSieSection';
import { WhatIfSimulatorSection } from './WhatIfSimulatorSection';
import { ResultsSection } from './ResultsSection';

interface AuthenticatedWorkspaceProps {
  activeRole: DemoRoleId;
  onSwitchRole: (roleId: DemoRoleId) => void;
  onOpenRolePortal: () => void;
  onSignOut: () => void;
  onDecisionExecuted: () => void;
  selectedDecisionId: string;
}

const ROLE_ICON_MAP: Record<
  DemoRoleId,
  React.ComponentType<{ className?: string }>
> = {
  ai_coo: BrainCircuit,
  sales: TrendingUp,
  credit: ShieldAlert,
  supplier: Truck,
  owner: Crown,
};

export const AuthenticatedWorkspace: React.FC<AuthenticatedWorkspaceProps> = ({
  activeRole,
  onSwitchRole,
  onOpenRolePortal,
  onSignOut,
  onDecisionExecuted,
  selectedDecisionId,
}) => {
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [readNotifIds, setReadNotifIds] = useState<Record<string, boolean>>({});
  const [avatarFailed, setAvatarFailed] = useState<boolean>(false);

  // Interactive role action state
  const [dispatchedLeadIds, setDispatchedLeadIds] = useState<Record<string, boolean>>({});
  const [collectedInvoiceIds, setCollectedInvoiceIds] = useState<Record<string, boolean>>({});
  const [heldCustomerIds, setHeldCustomerIds] = useState<Record<string, boolean>>({});
  const [approvedProcIds, setApprovedProcIds] = useState<Record<string, boolean>>({});

  // Settings controls
  const [creditHoldCeiling, setCreditHoldCeiling] = useState<number>(100);
  const [autoStreamEnabled, setAutoStreamEnabled] = useState<boolean>(true);

  const activePersona =
    DEMO_PERSONAS.find((p) => p.id === activeRole) ?? DEMO_PERSONAS[0];
  const ActiveRoleIcon = ROLE_ICON_MAP[activeRole];

  const unreadCount = WORKSPACE_NOTIFICATIONS.filter(
    (n) => !readNotifIds[n.id]
  ).length;

  const salesIntentSignals = useMemo(
    () =>
      WHATSAPP_CONVERSATIONS.filter(
        (m) => m.signalCategory === 'Lead' || m.signalCategory === 'Opportunity'
      ).slice(0, 6),
    []
  );

  const overdueInvoices = useMemo(
    () =>
      INVOICES.filter((inv) => inv.status === 'Overdue').sort(
        (a, b) => b.daysOverdue - a.daysOverdue
      ),
    []
  );

  const elevatedRiskCustomers = useMemo(
    () =>
      CUSTOMERS.filter(
        (c) => c.riskTier === 'Elevated' || c.riskTier === 'Moderate'
      ).sort((a, b) => a.trustScore - b.trustScore),
    []
  );

  const rankedSuppliers = useMemo(
    () =>
      [...SUPPLIERS].sort(
        (a, b) =>
          b.onTimeRate + b.priceCompetitiveness - (a.onTimeRate + a.priceCompetitiveness)
      ),
    []
  );

  const procurementSavingsUnlocked = PROCUREMENT_DECISIONS.reduce(
    (sum, item) => (approvedProcIds[item.id] ? sum + item.savingsOrValueInr : sum),
    0
  );

  const totalOpportunityValue = OPPORTUNITIES.reduce(
    (sum, o) => sum + o.expectedRevenueInr,
    0
  );

  const scrollToWorkspaceSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* TOP NAVIGATION: Profile Picture, Business Name, Role, Workspace Switcher, Notifications, Settings */}
      <header className="sticky top-0 z-40 border-b border-white/[0.09] bg-[#060D1A]/92 backdrop-blur-xl">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
          {/* Left: Profile Picture + Business Name + Role */}
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="relative h-10 w-10 shrink-0 rounded-full overflow-hidden border border-[#00D4FF]/55 bg-[#0F172A] flex items-center justify-center">
              {!avatarFailed ? (
                <img
                  src={EXECUTIVE_PROFILE.avatarUrl}
                  alt={EXECUTIVE_PROFILE.userName}
                  referrerPolicy="no-referrer"
                  onError={() => setAvatarFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="font-display text-xs font-bold text-[#00D4FF]">
                  RS
                </span>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm font-bold text-[#F8FAFC] truncate">
                  {EXECUTIVE_PROFILE.businessName}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                <span className="truncate">{EXECUTIVE_PROFILE.userName}</span>
                <span aria-hidden="true">·</span>
                <span
                  className="font-semibold whitespace-nowrap"
                  style={{ color: activePersona.accent }}
                >
                  {activePersona.roleTitle}
                </span>
              </div>
            </div>
          </div>

          {/* Center: Instant Workspace Switcher (without logging out) */}
          <nav
            aria-label="Workspace Switcher"
            className="hidden xl:flex items-center gap-1 p-1 rounded-xl bg-[#0F172A] border border-white/[0.09]"
          >
            {(
              ['ai_coo', 'sales', 'credit', 'supplier', 'owner'] as DemoRoleId[]
            ).map((roleId) => {
              const p = DEMO_PERSONAS.find((d) => d.id === roleId)!;
              const isSelected = activeRole === roleId;
              return (
                <button
                  key={roleId}
                  type="button"
                  onClick={() => onSwitchRole(roleId)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#00D4FF] text-[#060D1A]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {p.switcherLabel}
                </button>
              );
            })}
          </nav>

          {/* Right: Compact Switcher on smaller viewports + Notifications + Settings */}
          <div className="flex items-center gap-2.5 shrink-0 relative">
            <select
              aria-label="Switch Workspace Role"
              value={activeRole}
              onChange={(e) => onSwitchRole(e.target.value as DemoRoleId)}
              className="xl:hidden rounded-lg bg-[#0F172A] border border-white/[0.14] px-2.5 py-2 text-xs font-semibold text-[#F8FAFC] focus:outline-none focus:border-[#00D4FF]"
            >
              {(['ai_coo', 'sales', 'credit', 'supplier', 'owner'] as DemoRoleId[]).map(
                (roleId) => {
                  const p = DEMO_PERSONAS.find((d) => d.id === roleId)!;
                  return (
                    <option key={roleId} value={roleId}>
                      {p.switcherLabel}
                    </option>
                  );
                }
              )}
            </select>

            <button
              type="button"
              aria-label="Notifications"
              onClick={() => {
                setNotificationsOpen((o) => !o);
                setSettingsOpen(false);
              }}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] border border-white/[0.12] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFB649] text-[10px] font-mono font-bold text-[#060D1A] tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              aria-label="Workspace Settings"
              onClick={() => {
                setSettingsOpen((o) => !o);
                setNotificationsOpen(false);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] border border-white/[0.12] text-[#CBD5E1] hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer"
            >
              <Settings className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onSignOut}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#CBD5E1] bg-[#0F172A] border border-white/[0.12] rounded-lg hover:text-[#F8FAFC] hover:border-white/[0.25] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Exit Command</span>
            </button>

            {/* Notifications Popover */}
            {notificationsOpen && (
              <div className="absolute right-0 top-12 w-[330px] sm:w-[370px] glass-panel rounded-2xl p-4 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <span className="font-display text-sm font-bold text-[#F8FAFC]">
                    Command Alerts ({unreadCount} unread)
                  </span>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => setNotificationsOpen(false)}
                    className="text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-3 space-y-2.5 max-h-[340px] overflow-y-auto">
                  {WORKSPACE_NOTIFICATIONS.map((n) => {
                    const isRead = Boolean(readNotifIds[n.id]);
                    return (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setReadNotifIds((prev) => ({ ...prev, [n.id]: true }));
                          onSwitchRole(n.roleTarget);
                          setNotificationsOpen(false);
                        }}
                        className={`w-full text-left rounded-xl p-3 border transition-colors cursor-pointer ${
                          isRead
                            ? 'bg-[#071120]/60 border-white/[0.05] opacity-70'
                            : 'bg-[#071120] border-white/[0.12] hover:border-[#00D4FF]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold" style={{ color: n.accent }}>
                            {n.title}
                          </span>
                          <span className="font-mono text-[#64748B] shrink-0">
                            {n.timestamp}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#CBD5E1] leading-relaxed">
                          {n.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Settings Popover */}
            {settingsOpen && (
              <div className="absolute right-0 top-12 w-[310px] glass-panel rounded-2xl p-5 z-50">
                <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#F8FAFC]">
                    <SlidersHorizontal className="w-4 h-4 text-[#00D4FF]" />
                    <span>Command Settings</span>
                  </div>
                  <button
                    type="button"
                    aria-label="Close settings"
                    onClick={() => setSettingsOpen(false)}
                    className="text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-4 space-y-4 text-xs">
                  <div>
                    <div className="flex items-center justify-between text-[#CBD5E1] mb-1.5">
                      <span>Auto-Hold Credit Threshold</span>
                      <span className="font-mono text-[#FFB649] tabular-nums">
                        {creditHoldCeiling}% limit
                      </span>
                    </div>
                    <input
                      type="range"
                      min={90}
                      max={120}
                      step={5}
                      value={creditHoldCeiling}
                      onChange={(e) => setCreditHoldCeiling(Number(e.target.value))}
                      className="w-full accent-[#00D4FF] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[#CBD5E1]">Live Signal Ingestion</span>
                    <button
                      type="button"
                      onClick={() => setAutoStreamEnabled((s) => !s)}
                      className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                        autoStreamEnabled
                          ? 'bg-[#00FF99]/20 text-[#00FF99]'
                          : 'bg-[#071120] text-[#94A3B8]'
                      }`}
                    >
                      {autoStreamEnabled ? 'Active' : 'Paused'}
                    </button>
                  </div>

                  <div className="pt-3 border-t border-white/[0.08] space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsOpen(false);
                        onOpenRolePortal();
                      }}
                      className="w-full py-2 text-xs font-semibold text-[#060D1A] bg-[#00D4FF] rounded-lg hover:bg-[#38DFDF] cursor-pointer"
                    >
                      Open Role Login Portal
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSettingsOpen(false);
                        onSignOut();
                      }}
                      className="w-full py-2 text-xs font-semibold text-[#CBD5E1] bg-[#071120] border border-white/[0.12] rounded-lg hover:text-[#F8FAFC] cursor-pointer"
                    >
                      Return to Public Overview
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* POST-LOGIN EXECUTIVE BRIEFING: Welcome Back Rajesh Sharma · Business Health 88% · Immediate Priorities */}
      <section className="border-b border-white/[0.08] bg-[#071120]/85 py-10">
        <div className="mx-auto max-w-[1320px] px-6">
          <motion.div
            key={activeRole}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono mb-2">
                  <ActiveRoleIcon className="w-4 h-4 text-[#00D4FF]" />
                  <span style={{ color: activePersona.accent }} className="font-semibold">
                    {activePersona.roleTitle} Workspace
                  </span>
                  <span className="text-[#64748B]" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#94A3B8]">{activePersona.description}</span>
                </div>

                <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
                  Welcome Back {EXECUTIVE_PROFILE.userName}
                </h1>
                <p className="mt-1.5 text-sm text-[#94A3B8]">
                  {EXECUTIVE_PROFILE.businessName} · Autonomous operations synchronized across 50
                  WhatsApp chats, 25 invoices, and 15 active customer ledgers.
                </p>
              </div>

              {/* Business Health 88% Telemetry Module */}
              <div className="flex items-center gap-5 rounded-2xl bg-[#071120] border border-[#00FF99]/35 px-6 py-4 shrink-0">
                <div>
                  <div className="text-xs font-medium text-[#94A3B8]">Business Health</div>
                  <div className="font-mono text-3xl sm:text-4xl font-bold text-[#00FF99] tabular-nums">
                    {EXECUTIVE_PROFILE.businessHealthPercent}%
                  </div>
                </div>
                <div className="h-10 w-[1px] bg-white/[0.1]" aria-hidden="true" />
                <div className="text-xs space-y-1">
                  <div className="text-[#CBD5E1] font-medium">Optimal Range</div>
                  <div className="font-mono text-[#00D4FF] tabular-nums">
                    +4% vs Last Month
                  </div>
                </div>
              </div>
            </div>

            {/* Immediate Priorities Overview Strip */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs font-semibold text-[#94A3B8] mb-3">
                <span>Immediate Priorities</span>
                <span className="font-mono text-[#00D4FF]">
                  Instant Access Across Modules
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  {
                    label: "Today's Decisions",
                    value: `${CRITICAL_DECISIONS.length} Ranked`,
                    accent: '#00D4FF',
                    targetRole: 'ai_coo' as DemoRoleId,
                    anchor: 'war-room',
                  },
                  {
                    label: 'Revenue At Risk',
                    value: '₹2,40,000',
                    accent: '#FFB649',
                    targetRole: 'credit' as DemoRoleId,
                    anchor: 'credit-risk-console',
                  },
                  {
                    label: 'Opportunity Radar',
                    value: formatInr(totalOpportunityValue),
                    accent: '#00FF99',
                    targetRole: 'sales' as DemoRoleId,
                    anchor: 'opportunities',
                  },
                  {
                    label: 'Relationship Radar',
                    value: '84% Health',
                    accent: '#00D4FF',
                    targetRole: 'ai_coo' as DemoRoleId,
                    anchor: 'relationship-radar-wrap',
                  },
                  {
                    label: 'Decision Timeline',
                    value: '4 Horizons',
                    accent: '#A855F7',
                    targetRole: 'owner' as DemoRoleId,
                    anchor: 'decision-timeline-wrap',
                  },
                  {
                    label: 'Business Memory Graph',
                    value: '6-Node Chain',
                    accent: '#00D4FF',
                    targetRole: 'ai_coo' as DemoRoleId,
                    anchor: 'memory-graph',
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (activeRole === 'ai_coo') {
                        scrollToWorkspaceSection(item.anchor);
                      } else {
                        onSwitchRole(item.targetRole);
                      }
                    }}
                    className="text-left rounded-xl bg-[#071120]/85 border border-white/[0.08] p-3.5 hover:border-[#00D4FF]/50 transition-all cursor-pointer hud-card-hover"
                  >
                    <div className="text-[11px] text-[#94A3B8] truncate">{item.label}</div>
                    <div
                      className="font-mono text-sm font-bold mt-1 tabular-nums truncate"
                      style={{ color: item.accent }}
                    >
                      {item.value}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* ROLE 1: AI COO DASHBOARD (Default Judge Showcase — All Modules!)      */}
      {/* ===================================================================== */}
      {activeRole === 'ai_coo' && (
        <div>
          <WarRoomSection
            externalDecisionId={selectedDecisionId}
            onDecisionExecuted={onDecisionExecuted}
            onEnterCinematicMode={onOpenRolePortal}
          />
          <OpportunityRadarSection />
          <div id="relationship-radar-wrap">
            <RelationshipRadarSection />
          </div>
          <div id="decision-timeline-wrap">
            <DecisionTimelineSection />
          </div>
          <BusinessMemoryGraphSection />
          <SuperlinkedSieSection />
          <WhatIfSimulatorSection />
        </div>
      )}

      {/* ===================================================================== */}
      {/* ROLE 2: SALES DASHBOARD (Leads, Opportunities, Intent, Potential)     */}
      {/* ===================================================================== */}
      {activeRole === 'sales' && (
        <div>
          <section className="border-b border-white/[0.08] py-16 bg-[#071120]/80">
            <div className="mx-auto max-w-[1320px] px-6">
              <div className="mb-8">
                <p className="text-sm font-medium text-[#00D4FF] mb-1">
                  Sales Head Command Center
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F8FAFC]">
                  Leads, Customer Intent &amp; Revenue Potential
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Active Qualified Leads</div>
                  <div className="font-mono text-2xl font-bold text-[#00D4FF] mt-1 tabular-nums">
                    ₹11,62,000
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">4 high-velocity quotes</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Opportunity Potential</div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    {formatInr(totalOpportunityValue)}
                  </div>
                  <div className="text-xs text-[#00FF99] mt-1">5 cross-sell signals</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Customer Intent Signals</div>
                  <div className="font-mono text-2xl font-bold text-[#A855F7] mt-1 tabular-nums">
                    {salesIntentSignals.length} Urgent
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Parsed from WhatsApp</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Top Match Probability</div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    87% Match
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Customer Alpha Switches</div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Active Sales Leads */}
                <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Priority Lead Conversion Queue
                    </h3>
                    <span className="font-mono text-xs text-[#00D4FF]">
                      Ranked by Win Probability
                    </span>
                  </div>

                  <div className="space-y-4">
                    {SALES_LEADS.map((lead) => {
                      const sent = Boolean(dispatchedLeadIds[lead.id]);
                      return (
                        <div
                          key={lead.id}
                          className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4 flex flex-col gap-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <div className="text-sm font-bold text-[#F8FAFC]">
                                {lead.accountName} · {lead.city}
                              </div>
                              <div className="text-xs text-[#94A3B8]">
                                {lead.contactName} · {lead.urgencyWindow}
                              </div>
                            </div>
                            <div className="text-right font-mono tabular-nums">
                              <div className="text-base font-bold text-[#00FF99]">
                                {formatInr(lead.dealValueInr)}
                              </div>
                              <div className="text-xs text-[#00D4FF]">
                                {lead.conversionProbability}% win odds
                              </div>
                            </div>
                          </div>

                          <p className="text-xs text-[#CBD5E1] leading-relaxed">
                            {lead.intentSignal}
                          </p>

                          <div className="pt-2 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                            <span className="text-xs text-[#A855F7]">
                              Next: {lead.recommendedNextMove}
                            </span>
                            <MagneticButton
                              onClick={() => {
                                setDispatchedLeadIds((prev) => ({
                                  ...prev,
                                  [lead.id]: true,
                                }));
                                onDecisionExecuted();
                              }}
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                                sent
                                  ? 'bg-[#00FF99] text-[#060D1A]'
                                  : 'bg-[#00D4FF] text-[#060D1A] hover:bg-[#38DFDF]'
                              }`}
                            >
                              {sent ? 'Quote Dispatched' : 'Send Priority Quote'}
                            </MagneticButton>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Live Customer Intent Stream */}
                <div className="lg:col-span-5 glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2 pb-4 border-b border-white/[0.08] mb-5">
                    <MessageSquare className="w-4 h-4 text-[#00FF99]" />
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Live Customer Intent Feed
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {salesIntentSignals.map((sig) => (
                      <div
                        key={sig.id}
                        className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-3.5"
                      >
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-semibold text-[#F8FAFC]">
                            {sig.partyName}
                          </span>
                          <span className="font-mono text-[#00D4FF]">{sig.timestamp}</span>
                        </div>
                        <p className="text-xs text-[#94A3B8] italic">
                          &ldquo;{sig.message}&rdquo;
                        </p>
                        <div className="mt-2 text-xs font-semibold text-[#00FF99]">
                          Intent: {sig.extractedSignal}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <OpportunityRadarSection />
        </div>
      )}

      {/* ===================================================================== */}
      {/* ROLE 3: CREDIT DASHBOARD (Risk, Delays, Collections, Protection)      */}
      {/* ===================================================================== */}
      {activeRole === 'credit' && (
        <div>
          <section
            id="credit-risk-console"
            className="border-b border-white/[0.08] py-16 bg-[#071120]/80"
          >
            <div className="mx-auto max-w-[1320px] px-6">
              <div className="mb-8">
                <p className="text-sm font-medium text-[#FFB649] mb-1">
                  Credit Controller Mission Control
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F8FAFC]">
                  Risk, Payment Delays, Collections &amp; Revenue Protection
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Revenue At Risk</div>
                  <div className="font-mono text-2xl font-bold text-[#FFB649] mt-1 tabular-nums">
                    ₹2,40,000
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Immediate escalation</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Overdue Receivables</div>
                  <div className="font-mono text-2xl font-bold text-[#EF4444] mt-1 tabular-nums">
                    {formatInr(overdueInvoices.reduce((s, i) => s + i.amountInr, 0))}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">
                    {overdueInvoices.length} unpaid invoices
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Average Payment Delay</div>
                  <div className="font-mono text-2xl font-bold text-[#00D4FF] mt-1 tabular-nums">
                    17.0 Days
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Across overdue book</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Revenue Protection Shield</div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    ₹1,20,000 Saved
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">
                    Laxmi credit freeze active
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Collections & Payment Delays */}
                <div className="lg:col-span-7 glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Overdue Collections Queue
                    </h3>
                    <span className="font-mono text-xs text-[#FFB649]">
                      Sorted by Days Past Due
                    </span>
                  </div>

                  <div className="space-y-3">
                    {overdueInvoices.map((inv) => {
                      const reminded = Boolean(collectedInvoiceIds[inv.id]);
                      return (
                        <div
                          key={inv.id}
                          className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                        >
                          <div>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="font-mono font-bold text-[#00D4FF]">
                                {inv.id}
                              </span>
                              <span className="text-[#64748B]" aria-hidden="true">
                                ·
                              </span>
                              <span className="font-semibold text-[#F8FAFC]">
                                {inv.partyName}
                              </span>
                            </div>
                            <div className="text-xs text-[#94A3B8] mt-1">
                              {inv.itemsSummary} · Due {inv.dueDate}
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0">
                            <div className="text-right font-mono tabular-nums">
                              <div className="text-sm font-bold text-[#F8FAFC]">
                                {formatInr(inv.amountInr)}
                              </div>
                              <div className="text-xs text-[#FFB649]">
                                {inv.daysOverdue}d overdue
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                setCollectedInvoiceIds((prev) => ({
                                  ...prev,
                                  [inv.id]: true,
                                }));
                                onDecisionExecuted();
                              }}
                              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                                reminded
                                  ? 'bg-[#00FF99] text-[#060D1A]'
                                  : 'bg-[#A855F7] text-[#F8FAFC] hover:bg-[#9333EA]'
                              }`}
                            >
                              {reminded ? 'Recovery Sent' : 'Trigger Collection'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Risk Mitigation Guardrails */}
                <div className="lg:col-span-5 glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-2 pb-4 border-b border-white/[0.08] mb-5">
                    <AlertTriangle className="w-4 h-4 text-[#FFB649]" />
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Credit Exposure &amp; Risk Guardrails
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {elevatedRiskCustomers.map((cust) => {
                      const utilizationPct = Math.round(
                        (cust.outstandingInr / cust.creditLimitInr) * 100
                      );
                      const isHeld = Boolean(heldCustomerIds[cust.id]);
                      return (
                        <div
                          key={cust.id}
                          className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold text-[#F8FAFC]">
                              {cust.name}
                            </span>
                            <span className="font-mono text-xs text-[#FFB649] tabular-nums">
                              Trust {cust.trustScore}/100
                            </span>
                          </div>
                          <div className="mt-1 text-xs text-[#94A3B8] font-mono tabular-nums">
                            Exposure {formatInr(cust.outstandingInr)} /{' '}
                            {formatInr(cust.creditLimitInr)} ({utilizationPct}%)
                          </div>
                          <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                            <span className="text-xs text-[#CBD5E1] truncate">
                              {cust.recommendedNextMove}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setHeldCustomerIds((prev) => ({
                                  ...prev,
                                  [cust.id]: !isHeld,
                                }));
                                onDecisionExecuted();
                              }}
                              className={`px-3 py-1 text-xs font-semibold rounded-md shrink-0 cursor-pointer ${
                                isHeld
                                  ? 'bg-[#EF4444]/20 text-[#FCA5A5] border border-[#EF4444]/40'
                                  : 'bg-[#0F172A] text-[#00D4FF] border border-[#00D4FF]/40'
                              }`}
                            >
                              {isHeld ? 'Credit Held' : 'Enforce Hold'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <WhatIfSimulatorSection />
          <BusinessMemoryGraphSection />
        </div>
      )}

      {/* ===================================================================== */}
      {/* ROLE 4: SUPPLIER DASHBOARD (Ranking, Cost Savings, Procurement)       */}
      {/* ===================================================================== */}
      {activeRole === 'supplier' && (
        <div>
          <section className="border-b border-white/[0.08] py-16 bg-[#071120]/80">
            <div className="mx-auto max-w-[1320px] px-6">
              <div className="mb-8">
                <p className="text-sm font-medium text-[#A855F7] mb-1">
                  Supplier Manager Command Center
                </p>
                <h2 className="font-display text-3xl font-bold text-[#F8FAFC]">
                  Supplier Ranking, Cost Savings &amp; Procurement Decisions
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Top Ranked Vendor</div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    98% On-Time
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">
                    Jindal Wire &amp; Polymers
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Available Cost Savings</div>
                  <div className="font-mono text-2xl font-bold text-[#00D4FF] mt-1 tabular-nums">
                    ₹51,280
                  </div>
                  <div className="text-xs text-[#00FF99] mt-1 font-mono tabular-nums">
                    Captured: {formatInr(procurementSavingsUnlocked)}
                  </div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Active PO Commitments</div>
                  <div className="font-mono text-2xl font-bold text-[#A855F7] mt-1 tabular-nums">
                    {formatInr(SUPPLIERS.reduce((s, v) => s + v.activePoInr, 0))}
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Across 10 suppliers</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="text-xs text-[#94A3B8]">Delivery SLA Alert</div>
                  <div className="font-mono text-2xl font-bold text-[#FFB649] mt-1 tabular-nums">
                    1 Vendor
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">
                    Shakti PVC (74% rate)
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Procurement Decisions */}
                <div className="lg:col-span-6 glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Procurement Decisions &amp; Margin Locks
                    </h3>
                    <span className="font-mono text-xs text-[#A855F7]">
                      4 Pending Approvals
                    </span>
                  </div>

                  <div className="space-y-4">
                    {PROCUREMENT_DECISIONS.map((proc) => {
                      const approved = Boolean(approvedProcIds[proc.id]);
                      return (
                        <div
                          key={proc.id}
                          className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-4"
                        >
                          <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                            <span className="font-semibold text-[#A855F7]">
                              {proc.actionType} · {proc.supplierName}
                            </span>
                            <span className="font-mono font-bold text-[#00FF99] tabular-nums">
                              +{formatInr(proc.savingsOrValueInr)} Impact
                            </span>
                          </div>
                          <div className="text-sm font-bold text-[#F8FAFC]">
                            {proc.title}
                          </div>
                          <p className="mt-1.5 text-xs text-[#CBD5E1] leading-relaxed">
                            {proc.rationale}
                          </p>

                          <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                            <span className="font-mono text-[11px] text-[#94A3B8]">
                              {proc.deadline}
                            </span>
                            <MagneticButton
                              onClick={() => {
                                setApprovedProcIds((prev) => ({
                                  ...prev,
                                  [proc.id]: true,
                                }));
                                onDecisionExecuted();
                              }}
                              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                                approved
                                  ? 'bg-[#00FF99] text-[#060D1A]'
                                  : 'bg-[#A855F7] text-[#F8FAFC] hover:bg-[#9333EA]'
                              }`}
                            >
                              {approved ? 'Approved' : proc.actionLabel}
                            </MagneticButton>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Supplier Ranking Leaderboard */}
                <div className="lg:col-span-6 glass-panel rounded-2xl p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-5">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Supplier Reliability &amp; Cost Ranking
                    </h3>
                    <span className="font-mono text-xs text-[#00D4FF]">
                      10 Active Distributors
                    </span>
                  </div>

                  <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
                    {rankedSuppliers.map((sup, idx) => (
                      <div
                        key={sup.id}
                        className="rounded-xl bg-[#071120]/85 border border-white/[0.08] p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-[#00D4FF]">
                              #{idx + 1}
                            </span>
                            <span className="font-semibold text-[#F8FAFC] truncate">
                              {sup.name}
                            </span>
                          </div>
                          <div className="text-[11px] text-[#94A3B8] mt-0.5 truncate">
                            {sup.category} · {sup.creditTermsDays}d credit · {sup.leadTimeDays}d
                            lead
                          </div>
                        </div>

                        <div className="flex items-center gap-4 shrink-0 font-mono text-xs tabular-nums">
                          <div className="text-right">
                            <div className="text-[#94A3B8]">On-Time</div>
                            <div
                              className={
                                sup.onTimeRate >= 93
                                  ? 'text-[#00FF99] font-bold'
                                  : sup.onTimeRate >= 85
                                  ? 'text-[#00D4FF] font-bold'
                                  : 'text-[#FFB649] font-bold'
                              }
                            >
                              {sup.onTimeRate}%
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-[#94A3B8]">Price</div>
                            <div className="text-[#F8FAFC] font-bold">
                              {sup.priceCompetitiveness}/100
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ROLE 5: DISTRIBUTOR OWNER DASHBOARD (Health, Growth, Revenue, Decisions) */}
      {/* ===================================================================== */}
      {activeRole === 'owner' && (
        <div>
          <section className="border-b border-white/[0.08] py-12 bg-[#071120]/80">
            <div className="mx-auto max-w-[1320px] px-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass-surface rounded-xl p-5">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <Activity className="w-3.5 h-3.5 text-[#00FF99]" />
                    <span>Business Health</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#00FF99] mt-1 tabular-nums">
                    88%
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">All units synchronized</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <TrendingUp className="w-3.5 h-3.5 text-[#00D4FF]" />
                    <span>Projected Growth</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#00D4FF] mt-1 tabular-nums">
                    +24.6% QoQ
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">DSO compressed 42d → 26d</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <Sparkles className="w-3.5 h-3.5 text-[#00FF99]" />
                    <span>Revenue Opportunity</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#F8FAFC] mt-1 tabular-nums">
                    ₹10,65,000
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">Protected + expansion</div>
                </div>
                <div className="glass-surface rounded-xl p-5">
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8]">
                    <Clock className="w-3.5 h-3.5 text-[#A855F7]" />
                    <span>Critical Decisions</span>
                  </div>
                  <div className="font-mono text-2xl font-bold text-[#A855F7] mt-1 tabular-nums">
                    5 Today
                  </div>
                  <div className="text-xs text-[#94A3B8] mt-1">18-min daily sign-off</div>
                </div>
              </div>
            </div>
          </section>

          <WarRoomSection
            externalDecisionId={selectedDecisionId}
            onDecisionExecuted={onDecisionExecuted}
            onEnterCinematicMode={onOpenRolePortal}
          />
          <DecisionTimelineSection />
          <ResultsSection onLaunchWarRoom={() => onSwitchRole('ai_coo')} />
        </div>
      )}

      {/* Clean Footer Switch Action */}
      <footer className="py-8 bg-[#060D1A]/95 border-t border-white/[0.08]">
        <div className="mx-auto max-w-[1320px] px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <span>
            VyapaarOS AI · Active Role: <strong className="text-[#F8FAFC]">{activePersona.roleTitle}</strong>
          </span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onOpenRolePortal}
              className="text-[#00D4FF] hover:underline font-semibold cursor-pointer inline-flex items-center gap-1"
            >
              <span>Switch Persona in Login Portal</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="text-[#CBD5E1] hover:text-[#F8FAFC] cursor-pointer"
            >
              Exit to Public Showcase
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
