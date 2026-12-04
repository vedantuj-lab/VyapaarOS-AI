export type DemoRoleId = 'ai_coo' | 'owner' | 'supplier' | 'credit' | 'sales';

export interface DemoPersona {
  id: DemoRoleId;
  roleTitle: string;
  switcherLabel: string;
  description: string;
  email: string;
  password: string;
  accent: string;
  featured?: boolean;
  focusAreas: string[];
  headlineMetricLabel: string;
  headlineMetricValue: string;
}

export const EXECUTIVE_PROFILE = {
  userName: 'Rajesh Sharma',
  businessName: 'Shree Ambika Distributors',
  city: 'Pune · Mumbai Corridor',
  businessHealthPercent: 88,
  avatarUrl: '/src/assets/images/avatar_rajesh_sharma_1796398345911.jpg',
};

export const DEMO_PERSONAS: DemoPersona[] = [
  {
    id: 'ai_coo',
    roleTitle: 'AI COO',
    switcherLabel: 'AI COO',
    description: 'Full business intelligence view.',
    email: 'aicoo@vyapaaros.ai',
    password: 'Demo@123',
    accent: '#00D4FF',
    featured: true,
    focusAreas: [
      "Today's Decisions",
      'Revenue At Risk',
      'Opportunity Radar',
      'Relationship Radar',
      'Decision Timeline',
      'Business Memory Graph',
    ],
    headlineMetricLabel: 'Decisions Orchestrated',
    headlineMetricValue: '42 Active Signals',
  },
  {
    id: 'owner',
    roleTitle: 'Distributor Owner',
    switcherLabel: 'Owner',
    description: 'Responsible for customers, payments and growth.',
    email: 'distributor@vyapaaros.ai',
    password: 'Demo@123',
    accent: '#00FF99',
    focusAreas: ['Business Health', 'Growth', 'Revenue', 'Critical Decisions'],
    headlineMetricLabel: 'Business Health Index',
    headlineMetricValue: '88% Optimal',
  },
  {
    id: 'supplier',
    roleTitle: 'Supplier Manager',
    switcherLabel: 'Supplier Manager',
    description: 'Responsible for procurement and supplier relationships.',
    email: 'supplier@vyapaaros.ai',
    password: 'Demo@123',
    accent: '#A855F7',
    focusAreas: ['Supplier Ranking', 'Cost Savings', 'Procurement Decisions'],
    headlineMetricLabel: 'Margin Lock Opportunity',
    headlineMetricValue: '₹18,000 Today',
  },
  {
    id: 'credit',
    roleTitle: 'Credit Controller',
    switcherLabel: 'Credit Controller',
    description: 'Responsible for revenue protection and risk mitigation.',
    email: 'credit@vyapaaros.ai',
    password: 'Demo@123',
    accent: '#FFB649',
    focusAreas: ['Risk', 'Payment Delays', 'Collections', 'Revenue Protection'],
    headlineMetricLabel: 'Revenue At Risk',
    headlineMetricValue: '₹2,40,000 Flagged',
  },
  {
    id: 'sales',
    roleTitle: 'Sales Head',
    switcherLabel: 'Sales Head',
    description: 'Responsible for lead conversion and opportunities.',
    email: 'sales@vyapaaros.ai',
    password: 'Demo@123',
    accent: '#00D4FF',
    focusAreas: ['Leads', 'Opportunities', 'Customer Intent', 'Revenue Potential'],
    headlineMetricLabel: 'Verified Upsell Potential',
    headlineMetricValue: '₹5,16,000',
  },
];

export interface WorkspaceNotification {
  id: string;
  title: string;
  detail: string;
  timestamp: string;
  roleTarget: DemoRoleId;
  accent: string;
}

export const WORKSPACE_NOTIFICATIONS: WorkspaceNotification[] = [
  {
    id: 'NOTIF-01',
    title: 'Recovery Leverage Ready · ₹85,000',
    detail: 'Shree Ganesh Electricals requested a fresh Hinjewadi quote while INV-2048 sits 18d overdue.',
    timestamp: '4m ago',
    roleTarget: 'credit',
    accent: '#FFB649',
  },
  {
    id: 'NOTIF-02',
    title: 'Opportunity Found · 87% Switch Match',
    detail: 'Customer Alpha finishing Tower wiring; ₹52,000 Modular Switch bundle ready to pitch.',
    timestamp: '11m ago',
    roleTarget: 'sales',
    accent: '#00FF99',
  },
  {
    id: 'NOTIF-03',
    title: 'Copper LME Rate Lock Cutoff 5:00 PM',
    detail: 'Jindal Wire & Polymers holds pre-hike pricing + 45d credit on PO-8812 (save ₹10,080).',
    timestamp: '26m ago',
    roleTarget: 'supplier',
    accent: '#A855F7',
  },
  {
    id: 'NOTIF-04',
    title: 'Hot ₹4.2L BOQ Unanswered 19 Hours',
    detail: 'Metro Buildcon Infra confirmed 48h delivery wins the Bandra HT cable order.',
    timestamp: '42m ago',
    roleTarget: 'sales',
    accent: '#00D4FF',
  },
];

export interface SalesLeadItem {
  id: string;
  accountName: string;
  contactName: string;
  city: string;
  dealValueInr: number;
  conversionProbability: number;
  urgencyWindow: string;
  intentSignal: string;
  recommendedNextMove: string;
}

export const SALES_LEADS: SalesLeadItem[] = [
  {
    id: 'LEAD-01',
    accountName: 'Metro Buildcon Infra',
    contactName: 'Vikram Deshmukh',
    city: 'Mumbai',
    dealValueInr: 420000,
    conversionProbability: 91,
    urgencyWindow: 'Respond within 2 hours',
    intentSignal: 'Confirmed PO award if 48-hour delivery guaranteed despite rival 2% lower quote (WA-31).',
    recommendedNextMove: 'Send 48-hr guaranteed quote using KEI Bhiwandi ex-stock drum.',
  },
  {
    id: 'LEAD-02',
    accountName: 'Tirupati Metro Rail Vendors',
    contactName: 'Arjun Nair',
    city: 'Kochi',
    dealValueInr: 350000,
    conversionProbability: 84,
    urgencyWindow: 'Tender upload today',
    intentSignal: 'Sample cable cleared inspection; urgently needs LSZH fire-survival PDF certificate (WA-16).',
    recommendedNextMove: 'Dispatch compliance dossier PDF + locked Phase 2 bulk rate sheet.',
  },
  {
    id: 'LEAD-03',
    accountName: 'Saraswati Realtech Ventures',
    contactName: 'Rajesh Kulkarni',
    city: 'Nashik',
    dealValueInr: 280000,
    conversionProbability: 79,
    urgencyWindow: 'Rate lock this week',
    intentSignal: 'Tower B slab casting finished; architect approved sample switchboard for 120 flats (WA-38).',
    recommendedNextMove: 'Lock Q2 Tower B rate contract with 30% booking advance.',
  },
  {
    id: 'LEAD-04',
    accountName: 'Vardhman Trade Links',
    contactName: 'Nitin Jain',
    city: 'Indore',
    dealValueInr: 112000,
    conversionProbability: 81,
    urgencyWindow: 'Seasonal pre-book',
    intentSignal: 'Requested summer ceiling fan rate card for 80-piece stock reservation (WA-09).',
    recommendedNextMove: 'Pass 2% Havells early-lift rebate while capturing 3% net margin.',
  },
];

export interface ProcurementDecisionItem {
  id: string;
  supplierName: string;
  actionType: 'Approve PO' | 'Rebate Target' | 'Warranty Claim' | 'Risk Switch';
  title: string;
  savingsOrValueInr: number;
  deadline: string;
  rationale: string;
  actionLabel: string;
}

export const PROCUREMENT_DECISIONS: ProcurementDecisionItem[] = [
  {
    id: 'PROC-01',
    supplierName: 'Jindal Wire & Polymers',
    actionType: 'Approve PO',
    title: 'Lock Pre-Hike Copper Rate on PO-8812 (₹2,40,000)',
    savingsOrValueInr: 10080,
    deadline: 'Today, 5:00 PM cutoff',
    rationale: '98% on-time record with 45-day supplier credit terms before tomorrow LME copper hike.',
    actionLabel: 'Approve & Release PO-8812',
  },
  {
    id: 'PROC-02',
    supplierName: 'L&T Switchgear Regional',
    actionType: 'Rebate Target',
    title: 'Trigger Q4 1.5% Turnover Rebate Slab',
    savingsOrValueInr: 9000,
    deadline: 'Month-end close',
    rationale: 'Currently at 82% of ₹6L quarterly target; shifting Navrang MCCB restock unlocks retroactive rebate.',
    actionLabel: 'Consolidate Q4 MCCB Lot',
  },
  {
    id: 'PROC-03',
    supplierName: 'Surya Roshni Lighting Hub',
    actionType: 'Warranty Claim',
    title: 'Adjust Approved ₹14,200 Replacement Credit Note',
    savingsOrValueInr: 14200,
    deadline: 'Next ledger settlement',
    rationale: '20-piece 150W highbay replacement credit approved in WA-22 but unadjusted on upcoming payable.',
    actionLabel: 'Apply Credit Note to Payable',
  },
  {
    id: 'PROC-04',
    supplierName: 'Shakti PVC Conduit Works',
    actionType: 'Risk Switch',
    title: 'Re-route Urgent Conduit PO to Backup Vendor',
    savingsOrValueInr: 18000,
    deadline: 'Immediate dispatch protection',
    rationale: '3rd consecutive dispatch delay pushed on-time score down to 74% (WA-25); protects client SLA.',
    actionLabel: 'Switch Conduit Allocation',
  },
];
