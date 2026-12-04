import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  Truck,
  X,
} from 'lucide-react';
import {
  DEMO_PERSONAS,
  type DemoPersona,
  type DemoRoleId,
} from '../data/roleAuthData';
import { MagneticButton } from './MagneticButton';

interface CommandEntryPortalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticate: (roleId: DemoRoleId) => void;
}

const ROLE_ICON: Record<DemoRoleId, React.ComponentType<{ className?: string }>> = {
  ai_coo: BrainCircuit,
  owner: Crown,
  supplier: Truck,
  credit: ShieldAlert,
  sales: TrendingUp,
};

export const CommandEntryPortal: React.FC<CommandEntryPortalProps> = ({
  open,
  onClose,
  onAuthenticate,
}) => {
  const featuredPersona =
    DEMO_PERSONAS.find((p) => p.featured) ?? DEMO_PERSONAS[0];
  const secondaryPersonas = DEMO_PERSONAS.filter((p) => !p.featured);

  const [selectedPersonaId, setSelectedPersonaId] =
    useState<DemoRoleId>('ai_coo');
  const [email, setEmail] = useState<string>(featuredPersona.email);
  const [password, setPassword] = useState<string>(featuredPersona.password);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [unlockingRole, setUnlockingRole] = useState<DemoRoleId | null>(null);

  const handleSelectPersona = (persona: DemoPersona) => {
    setSelectedPersonaId(persona.id);
    setEmail(persona.email);
    setPassword(persona.password);
    setAuthError(null);
  };

  const triggerAuthenticatedEntry = (roleId: DemoRoleId) => {
    setAuthError(null);
    setUnlockingRole(roleId);
    window.setTimeout(() => {
      setUnlockingRole(null);
      onAuthenticate(roleId);
    }, 340);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    const matched = DEMO_PERSONAS.find(
      (p) => p.email.toLowerCase() === normalizedEmail
    );

    if (!matched) {
      setAuthError(
        'Unrecognized demo email. Select a persona credential card below to autofill.'
      );
      return;
    }

    if (password !== matched.password) {
      setAuthError('Invalid password. Use Demo@123 for any VyapaarOS AI demo persona.');
      return;
    }

    triggerAuthenticatedEntry(matched.id);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#040914]/96 backdrop-blur-2xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to VyapaarOS AI"
        >
          {/* Ambient depth lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed -top-36 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#00D4FF]/[0.08] blur-[150px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-0 right-0 h-[360px] w-[520px] rounded-full bg-[#A855F7]/[0.07] blur-[140px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.988 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.988 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto max-w-[1320px] px-6 py-8 lg:py-12"
          >
            {/* Portal Top Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.09]">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F172A] border border-[#00D4FF]/45 text-[#00D4FF]">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-display text-base font-bold text-[#F8FAFC]">
                    VyapaarOS AI
                  </div>
                  <div className="text-xs text-[#94A3B8]">
                    Executive Command Access · Role-Based Operations Portal
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#CBD5E1] bg-[#0F172A] border border-white/[0.14] rounded-lg hover:text-[#F8FAFC] hover:border-[#00D4FF]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-4 h-4" />
                <span>Return to Overview</span>
              </button>
            </div>

            {/* Entry Headline */}
            <div className="mt-8 mb-8 max-w-3xl">
              <div className="font-mono text-xs font-semibold text-[#00D4FF] mb-2">
                COMMAND CENTER INITIALIZATION
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
                Welcome to VyapaarOS AI
              </h1>
              <p className="mt-2.5 text-base sm:text-lg text-[#94A3B8]">
                Choose how you want to experience the business.
              </p>
            </div>

            {/* FEATURED AI COO PERSONA CARD + 4 ROLE CARDS */}
            <div className="space-y-5">
              {/* Featured AI COO Showcase Card */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className={`relative rounded-2xl p-6 sm:p-8 overflow-hidden border transition-all ${
                  selectedPersonaId === 'ai_coo'
                    ? 'border-[#00D4FF]/70 bg-gradient-to-br from-[#0F172A]/95 via-[#081120]/95 to-[#0A192F]/95 shadow-[0_24px_65px_-22px_rgba(0,212,255,0.45)]'
                    : 'border-white/[0.12] bg-[#0B1426]/90 hover:border-[#00D4FF]/45'
                }`}
              >
                {/* Subtle animated accent sheen */}
                <motion.div
                  aria-hidden="true"
                  animate={{ x: ['-25%', '115%'] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute top-0 bottom-0 w-40 bg-gradient-to-r from-transparent via-[#00D4FF]/[0.06] to-transparent skew-x-[-18deg]"
                />

                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-3">
                      <span className="font-semibold text-[#00D4FF]">
                        Featured Judge Showcase
                      </span>
                      <span className="text-[#64748B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#00FF99]">Recommended Default View</span>
                      <span className="text-[#64748B]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#94A3B8]">{featuredPersona.email}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00D4FF]/15 border border-[#00D4FF]/45 text-[#00D4FF]">
                        <BrainCircuit className="w-6 h-6" />
                      </div>
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
                          {featuredPersona.roleTitle}
                        </h2>
                        <p className="text-sm sm:text-base text-[#CBD5E1] mt-0.5">
                          {featuredPersona.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#94A3B8]">
                      {featuredPersona.focusAreas.map((area, idx) => (
                        <React.Fragment key={area}>
                          <span className="text-[#E2E8F0]">{area}</span>
                          {idx < featuredPersona.focusAreas.length - 1 && (
                            <span className="text-[#64748B]" aria-hidden="true">
                              ·
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                    <MagneticButton
                      onClick={() => triggerAuthenticatedEntry('ai_coo')}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#060D1A] bg-[#00D4FF] rounded-xl hover:bg-[#38DFDF] shadow-[0_0_28px_-6px_rgba(0,212,255,0.65)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {unlockingRole === 'ai_coo'
                          ? 'Initializing Command Center...'
                          : 'Enter AI COO Command View'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>

                    <button
                      type="button"
                      onClick={() => handleSelectPersona(featuredPersona)}
                      className="text-xs font-medium text-[#00D4FF] hover:underline cursor-pointer"
                    >
                      Autofill AI COO Login Below
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* 4 Role Persona Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {secondaryPersonas.map((persona, idx) => {
                  const Icon = ROLE_ICON[persona.id];
                  const isSelected = selectedPersonaId === persona.id;
                  const isUnlocking = unlockingRole === persona.id;

                  return (
                    <motion.div
                      key={persona.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.05 * (idx + 1) }}
                      onClick={() => handleSelectPersona(persona)}
                      className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between hud-card-hover ${
                        isSelected
                          ? 'bg-[#0F172A] border-white/30'
                          : 'bg-[#081120]/85 border-white/[0.08] hover:border-white/[0.22]'
                      }`}
                      style={
                        isSelected
                          ? {
                              borderColor: `${persona.accent}88`,
                              boxShadow: `0 18px 42px -22px ${persona.accent}66`,
                            }
                          : undefined
                      }
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.1]"
                            style={{
                              backgroundColor: `${persona.accent}1A`,
                              color: persona.accent,
                            }}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className="font-mono text-[11px] font-semibold tabular-nums"
                            style={{ color: persona.accent }}
                          >
                            {persona.headlineMetricValue}
                          </span>
                        </div>

                        <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                          {persona.roleTitle}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                          {persona.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-white/[0.07] text-[11px] text-[#CBD5E1]">
                          Focus: {persona.focusAreas.join(' · ')}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerAuthenticatedEntry(persona.id);
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer"
                          style={{
                            backgroundColor: `${persona.accent}1C`,
                            borderColor: `${persona.accent}55`,
                            color: '#F8FAFC',
                          }}
                        >
                          <span>
                            {isUnlocking
                              ? 'Launching...'
                              : `Launch as ${persona.switcherLabel}`}
                          </span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* DEMO LOGIN SECTION + CREDENTIAL CARDS */}
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left: Credential Sign-In Console */}
              <form
                onSubmit={handleFormSubmit}
                className="lg:col-span-5 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#A855F7] mb-2">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Direct Credential Authentication</span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                    Sign In to Role Workspace
                  </h2>
                  <p className="mt-1 text-xs text-[#94A3B8]">
                    Select any demo credential card on the right to autofill, or enter credentials
                    manually.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="portal-email"
                        className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                      >
                        Work Email
                      </label>
                      <input
                        id="portal-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setAuthError(null);
                        }}
                        placeholder="aicoo@vyapaaros.ai"
                        className="w-full rounded-xl bg-[#071120] border border-white/[0.14] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="portal-password"
                        className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="portal-password"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value);
                            setAuthError(null);
                          }}
                          placeholder="Demo@123"
                          className="w-full rounded-xl bg-[#071120] border border-white/[0.14] px-3.5 py-2.5 pr-10 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#00D4FF]"
                        />
                        <button
                          type="button"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          onClick={() => setShowPassword((prev) => !prev)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  {authError && (
                    <div className="mb-4 flex items-start gap-2 rounded-xl bg-[#FFB649]/10 border border-[#FFB649]/35 p-3 text-xs text-[#FDE68A]">
                      <AlertCircle className="w-4 h-4 text-[#FFB649] shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#F8FAFC] bg-[#A855F7] rounded-xl hover:bg-[#9333EA] shadow-[0_0_24px_-6px_rgba(168,85,247,0.55)] transition-colors cursor-pointer"
                  >
                    <KeyRound className="w-4 h-4" />
                    <span>Authenticate &amp; Enter Command Center</span>
                  </button>
                </div>
              </form>

              {/* Right: Demo Credential Cards */}
              <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                        Demo Login Credentials
                      </h2>
                      <p className="text-xs text-[#94A3B8]">
                        Click any credential card to autofill email &amp; password, or sign in
                        instantly.
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#00FF99]">
                      One-Click Autofill Ready
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {DEMO_PERSONAS.map((cred) => {
                      const active =
                        email.trim().toLowerCase() === cred.email.toLowerCase();
                      return (
                        <div
                          key={`cred-${cred.id}`}
                          className={`rounded-xl border p-4 transition-all ${
                            active
                              ? 'bg-[#0F172A] border-[#00D4FF]/65'
                              : 'bg-[#071120]/85 border-white/[0.08] hover:border-white/[0.2]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span
                              className="text-xs font-bold"
                              style={{ color: cred.accent }}
                            >
                              {cred.roleTitle}
                            </span>
                            {active && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#00FF99]" />
                            )}
                          </div>

                          <div className="space-y-1 font-mono text-xs">
                            <div className="text-[#94A3B8]">
                              Email:{' '}
                              <span className="text-[#F8FAFC]">{cred.email}</span>
                            </div>
                            <div className="text-[#94A3B8]">
                              Password:{' '}
                              <span className="text-[#F8FAFC]">{cred.password}</span>
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => handleSelectPersona(cred)}
                              className="text-xs font-medium text-[#00D4FF] hover:underline cursor-pointer"
                            >
                              Autofill Credentials
                            </button>
                            <button
                              type="button"
                              onClick={() => triggerAuthenticatedEntry(cred.id)}
                              className="text-xs font-semibold text-[#00FF99] hover:underline cursor-pointer"
                            >
                              Quick Enter →
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
