import React from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

interface ResultsSectionProps {
  onLaunchWarRoom: () => void;
}

const TRANSFORMATION_PAIRS = [
  {
    beforeTitle: 'Manual Follow Ups',
    beforeDetail:
      'Owners spend 2+ hours daily scrolling WhatsApp chats and Excel aging sheets to figure out whom to call.',
    afterTitle: 'Priority Decisions',
    afterDetail:
      'Wake up to Today’s 5 Critical Decisions ranked by exact rupee impact and relationship leverage.',
    metric: '18 min/day review',
  },
  {
    beforeTitle: 'Missed Opportunities',
    beforeDetail:
      'Regular wire buyers source switches and switchgear from competitors because no one spotted the project-stage clue.',
    afterTitle: 'Opportunity Discovery',
    afterDetail:
      'Opportunity Radar flags high-affinity cross-sells like ₹50,000 switch bundles before rival quotes arrive.',
    metric: '+₹2.4L/mo margin',
  },
  {
    beforeTitle: 'Poor Credit Decisions',
    beforeDetail:
      'Extra stock gets dispatched on verbal promises while existing overdue invoices quietly cross safe limits.',
    afterTitle: 'Lower Risk',
    afterDetail:
      'Risk Intelligence and the What-If Simulator test every ₹1L credit move before goods leave the warehouse.',
    metric: '-68% bad debt risk',
  },
  {
    beforeTitle: 'Slow Collections',
    beforeDetail:
      'Generic payment reminders get ignored, locking working capital in 45–60 day overdue receivables.',
    afterTitle: 'Faster Growth',
    afterDetail:
      'Context-aware Hinglish follow-ups tied to active inquiries accelerate collections without hurting trust.',
    metric: '42d → 26d DSO',
  },
];

export const ResultsSection: React.FC<ResultsSectionProps> = ({
  onLaunchWarRoom,
}) => {
  return (
    <section id="results" className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-sm font-medium text-[#00FF99] mb-2">
              Measured Operational Transformation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
              Before VyapaarOS vs. With Your AI COO
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#94A3B8]">
              When decisions stop bottlenecking on the business owner, cash cycles compress and
              high-margin opportunities compound automatically.
            </p>
          </div>

          <button
            type="button"
            onClick={onLaunchWarRoom}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#081120] bg-[#00FF99] rounded-lg hover:bg-[#34FFA8] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <span>Open Business War Room</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden divide-y divide-white/[0.08]">
          {/* Header Row */}
          <div className="hidden md:grid md:grid-cols-12 bg-[#081120]/70 px-6 py-3.5 text-xs font-semibold text-[#94A3B8]">
            <div className="col-span-5">Before (Owner-Bottlenecked Operations)</div>
            <div className="col-span-5 text-[#00FF99]">After (VyapaarOS AI COO)</div>
            <div className="col-span-2 text-right">Observed Impact</div>
          </div>

          {TRANSFORMATION_PAIRS.map((item) => (
            <div
              key={item.beforeTitle}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 items-center hover:bg-white/[0.02] transition-colors"
            >
              <div className="md:col-span-5 flex items-start gap-3">
                <XCircle className="w-5 h-5 text-[#FFB649] shrink-0 mt-0.5" />
                <div>
                  <div className="text-base font-semibold text-[#F8FAFC]">
                    {item.beforeTitle}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#94A3B8]">
                    {item.beforeDetail}
                  </p>
                </div>
              </div>

              <div className="md:col-span-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#00FF99] shrink-0 mt-0.5" />
                <div>
                  <div className="text-base font-semibold text-[#F8FAFC]">
                    {item.afterTitle}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#CBD5E1]">
                    {item.afterDetail}
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 md:text-right">
                <div className="font-mono text-lg font-bold text-[#00D4FF] tabular-nums">
                  {item.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
