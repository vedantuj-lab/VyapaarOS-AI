import React from 'react';
import { ArrowRight, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';

interface FloatingDecisionCardsProps {
  onSelectDecision: (decisionId: string) => void;
}

const FLOATING_CARDS = [
  {
    id: 'DEC-01',
    floatClass: 'animate-float-slow',
    category: 'Cash Recovery',
    title: 'Recover ₹85,000',
    primaryMetric: 'Confidence 92%',
    secondaryMetric: 'Impact: High',
    detail: 'Shree Ganesh Electricals · INV-2048 overdue 18d with active quote leverage',
    accent: '#FFB649',
    icon: ShieldAlert,
  },
  {
    id: 'DEC-05',
    floatClass: 'animate-float-delayed',
    category: 'Growth Signal',
    title: 'Upsell Opportunity',
    primaryMetric: 'Potential Revenue ₹45,000',
    secondaryMetric: '87% Affinity',
    detail: 'Modular switchgear lot matched to ongoing wiring completion cycle',
    accent: '#00FF99',
    icon: TrendingUp,
  },
  {
    id: 'DEC-03',
    floatClass: 'animate-float-offset',
    category: 'Margin Optimization',
    title: 'Supplier Switch',
    primaryMetric: 'Savings ₹18,000',
    secondaryMetric: '45d Credit Lock',
    detail: 'Lock pre-hike copper pricing via Jindal Wire & Polymers before 5 PM',
    accent: '#A855F7',
    icon: Sparkles,
  },
];

export const FloatingDecisionCards: React.FC<FloatingDecisionCardsProps> = ({
  onSelectDecision,
}) => {
  return (
    <section className="border-b border-white/[0.08] py-16 lg:py-20 bg-[#060D1A]/75 relative overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-medium text-[#A855F7] mb-1.5">
              Autonomous Priority Stream
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F8FAFC]">
              Live Executive Decisions Ready for Sign-Off
            </h2>
          </div>
          <span className="font-mono text-xs text-[#94A3B8]">
            Click any decision card to open Mission Control
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FLOATING_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectDecision(card.id)}
                className={`${card.floatClass} text-left glass-panel rounded-2xl p-6 hud-card-hover cursor-pointer group flex flex-col justify-between`}
                style={{
                  boxShadow: `0 22px 50px -24px ${card.accent}44, inset 0 1px 0 rgba(248,250,252,0.07)`,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className="text-xs font-semibold"
                      style={{ color: card.accent }}
                    >
                      {card.category}
                    </span>
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.1]"
                      style={{
                        backgroundColor: `${card.accent}18`,
                        color: card.accent,
                      }}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="font-display text-2xl font-bold text-[#F8FAFC]">
                    {card.title}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums">
                    <span style={{ color: card.accent }} className="font-semibold">
                      {card.primaryMetric}
                    </span>
                    <span className="text-[#64748B]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#CBD5E1]">{card.secondaryMetric}</span>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-[#94A3B8]">
                    {card.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-[#00D4FF]">
                  <span>Inspect &amp; Execute</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
