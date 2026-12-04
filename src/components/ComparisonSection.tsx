import React, { useState } from 'react';
import { Check, Minus, X } from 'lucide-react';

interface PlatformRow {
  id: string;
  name: string;
  category: string;
  storesData: 'Full' | 'Partial' | 'Limited';
  showsReports: 'Full' | 'Partial' | 'None';
  tracksCustomers: 'Full' | 'Partial' | 'Limited';
  makesDecisions: 'Autonomous' | 'None';
  prioritizesTasks: 'Impact-Ranked' | 'Manual Only' | 'None';
  generatesActions: '1-Click Ready' | 'None';
  diagnosis: string;
  isVyapaar?: boolean;
}

const PLATFORMS: PlatformRow[] = [
  {
    id: 'salesforce',
    name: 'Salesforce',
    category: 'Enterprise CRM',
    storesData: 'Full',
    showsReports: 'Full',
    tracksCustomers: 'Full',
    makesDecisions: 'None',
    prioritizesTasks: 'Manual Only',
    generatesActions: 'None',
    diagnosis:
      'Built for corporate sales teams logging manual fields. Indian SMB owners do not have time to fill CRM forms after every WhatsApp voice note.',
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    category: 'Marketing & Sales CRM',
    storesData: 'Full',
    showsReports: 'Full',
    tracksCustomers: 'Full',
    makesDecisions: 'None',
    prioritizesTasks: 'Manual Only',
    generatesActions: 'None',
    diagnosis:
      'Tracks email drip funnels well, but misses Hinglish WhatsApp payment promises, supplier rate locks, and informal khata credit risk.',
  },
  {
    id: 'zoho',
    name: 'Zoho',
    category: 'SMB Suite & Books',
    storesData: 'Full',
    showsReports: 'Full',
    tracksCustomers: 'Full',
    makesDecisions: 'None',
    prioritizesTasks: 'Manual Only',
    generatesActions: 'None',
    diagnosis:
      'Stores invoices and shows aging reports, yet still forces the business owner to read 40 rows every morning and decide whom to call first.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Business',
    category: 'Messaging Channel',
    storesData: 'Limited',
    showsReports: 'None',
    tracksCustomers: 'Limited',
    makesDecisions: 'None',
    prioritizesTasks: 'None',
    generatesActions: 'None',
    diagnosis:
      'Where 80% of Indian B2B trade happens—but high-value RFQs, payment dates, and price complaints get buried in chronological chat scroll.',
  },
  {
    id: 'erp',
    name: 'ERP Systems',
    category: 'Inventory & Accounting',
    storesData: 'Full',
    showsReports: 'Full',
    tracksCustomers: 'Partial',
    makesDecisions: 'None',
    prioritizesTasks: 'None',
    generatesActions: 'None',
    diagnosis:
      'Excellent system of record for GST and stock ledgers, zero intelligence on relationship trust, competitor urgency, or cross-sell timing.',
  },
  {
    id: 'vyapaaros',
    name: 'VyapaarOS AI',
    category: 'Autonomous AI COO',
    storesData: 'Full',
    showsReports: 'Full',
    tracksCustomers: 'Full',
    makesDecisions: 'Autonomous',
    prioritizesTasks: 'Impact-Ranked',
    generatesActions: '1-Click Ready',
    diagnosis:
      'Unifies WhatsApp, calls, invoices, and credit ledgers into a single decision engine—telling the owner the exact 5 actions that protect cash and grow margin today.',
    isVyapaar: true,
  },
];

function renderCell(value: string, isHighlightCol: boolean, isVyapaarRow?: boolean) {
  if (value === 'Autonomous' || value === 'Impact-Ranked' || value === '1-Click Ready') {
    return (
      <span className="inline-flex items-center gap-1.5 font-semibold text-[#00FF99]">
        <Check className="w-4 h-4 shrink-0" />
        <span className="whitespace-nowrap">{value}</span>
      </span>
    );
  }
  if (value === 'Full') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-medium ${
          isVyapaarRow ? 'text-[#F8FAFC]' : 'text-[#CBD5E1]'
        }`}
      >
        <Check className="w-3.5 h-3.5 text-[#00D4FF] shrink-0" />
        <span>{value}</span>
      </span>
    );
  }
  if (value === 'Partial' || value === 'Limited' || value === 'Manual Only') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-[#FFB649]">
        <Minus className="w-3.5 h-3.5 shrink-0" />
        <span className="whitespace-nowrap">{value}</span>
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs ${
        isHighlightCol ? 'text-rose-400 font-medium' : 'text-[#64748B]'
      }`}
    >
      <X className="w-3.5 h-3.5 shrink-0" />
      <span>{value}</span>
    </span>
  );
}

export const ComparisonSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('vyapaaros');
  const activePlatform =
    PLATFORMS.find((p) => p.id === selectedId) ?? PLATFORMS[PLATFORMS.length - 1];

  return (
    <section className="border-b border-white/[0.08] py-20 lg:py-24">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#00D4FF] mb-2">
            Why Current Software Fails Indian SMBs
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F8FAFC]">
            Existing tools show data. VyapaarOS shows decisions.
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Select any platform row below to inspect where traditional CRMs and ERPs stall.
          </p>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-white/[0.08] text-xs font-semibold text-[#94A3B8]">
                  <th className="py-4 px-6">Platform</th>
                  <th className="py-4 px-4">Stores Data</th>
                  <th className="py-4 px-4">Shows Reports</th>
                  <th className="py-4 px-4">Tracks Customers</th>
                  <th className="py-4 px-4 text-[#00D4FF]">Makes Decisions</th>
                  <th className="py-4 px-4 text-[#00D4FF]">Prioritizes Tasks</th>
                  <th className="py-4 px-6 text-[#00FF99]">Generates Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {PLATFORMS.map((row) => {
                  const isSelected = row.id === selectedId;
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`cursor-pointer transition-colors ${
                        row.isVyapaar
                          ? 'bg-[#00D4FF]/[0.07] hover:bg-[#00D4FF]/[0.11]'
                          : isSelected
                          ? 'bg-white/[0.04]'
                          : 'hover:bg-white/[0.025]'
                      }`}
                    >
                      <td className="py-4 px-6">
                        <div className="font-semibold text-[#F8FAFC]">{row.name}</div>
                        <div className="text-xs text-[#94A3B8]">{row.category}</div>
                      </td>
                      <td className="py-4 px-4">{renderCell(row.storesData, false, row.isVyapaar)}</td>
                      <td className="py-4 px-4">{renderCell(row.showsReports, false, row.isVyapaar)}</td>
                      <td className="py-4 px-4">{renderCell(row.tracksCustomers, false, row.isVyapaar)}</td>
                      <td className="py-4 px-4 bg-white/[0.015]">
                        {renderCell(row.makesDecisions, true, row.isVyapaar)}
                      </td>
                      <td className="py-4 px-4 bg-white/[0.015]">
                        {renderCell(row.prioritizesTasks, true, row.isVyapaar)}
                      </td>
                      <td className="py-4 px-6 bg-[#00FF99]/[0.03]">
                        {renderCell(row.generatesActions, true, row.isVyapaar)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border-t border-white/[0.08] bg-[#081120]/70 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-medium text-[#00D4FF] mb-1">
                Architecture Diagnosis · {activePlatform.name}
              </div>
              <p className="text-sm text-[#CBD5E1] max-w-3xl">
                {activePlatform.diagnosis}
              </p>
            </div>
            {!activePlatform.isVyapaar && (
              <button
                type="button"
                onClick={() => setSelectedId('vyapaaros')}
                className="px-4 py-2 text-xs font-semibold text-[#081120] bg-[#00FF99] rounded-lg hover:bg-[#34FFA8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Compare VyapaarOS AI
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
