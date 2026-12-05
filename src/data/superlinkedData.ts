export interface SieDataSourceNode {
  id: string;
  label: string;
  recordCount: string;
  sampleSnippet: string;
  vectorDimension: string;
}

export interface SieEngineModule {
  id: 'retrieval' | 'classification' | 'reranking' | 'context';
  index: string;
  title: string;
  description: string;
  color: string;
  metricLabel: string;
  metricValue: string;
  vectorSpace: string;
  liveSignals: string[];
}

export interface DecisionExplainabilityProfile {
  decisionId: string;
  shortTitle: string;
  entityName: string;
  relationshipScore: number;
  riskScore: number;
  opportunityScore: number;
  revenueImpactInr: number;
  confidence: number;
  retrievalProof: string;
  classificationProof: string;
  rerankingProof: string;
  recommendedAction: string;
}

export interface LiveSieFlowStage {
  id: string;
  stepNumber: string;
  label: string;
  engineTag: string;
  accent: string;
  payloadTitle: string;
  payloadDetail: string;
}

export const SIE_DATA_SOURCES: SieDataSourceNode[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    recordCount: '50 live threads',
    sampleSnippet: '"Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, 3 din aur ruk jao."',
    vectorDimension: 'Text + Hinglish Intent Embedding',
  },
  {
    id: 'invoices',
    label: 'Invoices',
    recordCount: '25 GST bills',
    sampleSnippet: 'INV-2048 · ₹85,000 due Nov 16 · 18 days overdue (Shree Ganesh Electricals)',
    vectorDimension: 'Monetary + Aging Recency Decay',
  },
  {
    id: 'payments',
    label: 'Payment Records',
    recordCount: '18mo settlement ledger',
    sampleSnippet: '2 promise deferrals logged; previous ₹1.18L wire order settled cleanly',
    vectorDimension: 'Velocity + Reliability Scalar',
  },
  {
    id: 'suppliers',
    label: 'Suppliers',
    recordCount: '10 distributor slabs',
    sampleSnippet: 'Jindal Wire LME copper hike tomorrow; PO-8812 saves 4.2% with 45d credit',
    vectorDimension: 'Margin Spread + Lead-Time Vector',
  },
  {
    id: 'history',
    label: 'Customer History',
    recordCount: '15 relationship graphs',
    sampleSnippet: 'Hinjewadi Phase 4 wire rough-in complete -> 87% switch transition match',
    vectorDimension: 'SKU Affinity Graph Embedding',
  },
];

export const SIE_ENGINE_MODULES: SieEngineModule[] = [
  {
    id: 'retrieval',
    index: '01',
    title: 'Retrieval Engine',
    description:
      'Retrieves customer conversations, invoices, payment history, and supplier context.',
    color: '#00D4FF',
    metricLabel: 'Context Recall',
    metricValue: '38ms Multi-Index',
    vectorSpace: 'WhatsApp Threads · GST Invoices · Credit Ledgers · Supplier Rate Cards',
    liveSignals: [
      'Recalled WA-01 payment deferral + WA-26 urgent Hinjewadi site quote for Shree Ganesh.',
      'Matched INV-2048 (₹85,000) overdue aging directly against active order pipeline.',
      'Fetched Jindal Wire 45-day credit offer (WA-03) ahead of tomorrow LME copper jump.',
    ],
  },
  {
    id: 'classification',
    index: '02',
    title: 'Classification Engine',
    description:
      'Identifies risk levels, customer intent, relationship strength, and opportunity categories.',
    color: '#00FF99',
    metricLabel: 'Signal Precision',
    metricValue: '96.4% Tagged',
    vectorSpace: 'Risk Tiers · Hinglish Intent · Loyalty Health · Cross-Sell Categories',
    liveSignals: [
      'Classified WA-04 ("purana saath mein clear karenge") as High Credit Risk + Cheque Flag.',
      'Classified Patel & Shree Ganesh finishing messages as 87% Switchgear Opportunity.',
      'Scored Metro Buildcon WA-31 ("48 hours mein doge toh PO aapka") as Speed-Sensitive Lead.',
    ],
  },
  {
    id: 'reranking',
    index: '03',
    title: 'Reranking Engine',
    description:
      'Ranks customers, suppliers, opportunities, and actions based on business impact.',
    color: '#FFB649',
    metricLabel: 'Impact Weighting',
    metricValue: 'Top 5 Daily Moves',
    vectorSpace: 'Rupee Impact × Time Urgency × Relationship Leverage × Margin Delta',
    liveSignals: [
      'Promoted ₹85,000 Recovery above passive reminders due to active new-site leverage.',
      'Prioritized ₹4.2L Metro Buildcon quote (19h unanswered) before competitor lock-in.',
      'Ranked Jindal Wire PO-8812 #1 procurement move (₹10,080 margin save expires 5 PM).',
    ],
  },
  {
    id: 'context',
    index: '04',
    title: 'Context Engine',
    description:
      'Builds a Business Memory Graph connecting customers, invoices, suppliers, risks, and decisions.',
    color: '#A855F7',
    metricLabel: 'Memory Nodes',
    metricValue: '6-Hop Causal Graph',
    vectorSpace: 'Customer ↔ Invoice ↔ Delay ↔ Supplier ↔ Risk Alert ↔ Decision',
    liveSignals: [
      'Connected Shree Ganesh late payment directly to working capital needed for Jindal PO.',
      'Linked Anchor 48-hr switch inventory to Patel Tower A interior finishing milestone.',
      'Bound Shakti PVC 3rd dispatch delay warning directly to downstream builder SLA risk.',
    ],
  },
];

export const DECISION_EXPLAINABILITY_PROFILES: DecisionExplainabilityProfile[] = [
  {
    decisionId: 'DEC-01',
    shortTitle: 'Recover ₹85,000 · Shree Ganesh Electricals',
    entityName: 'Shree Ganesh Electricals (Customer Alpha)',
    relationshipScore: 76,
    riskScore: 78,
    opportunityScore: 87,
    revenueImpactInr: 85000,
    confidence: 94,
    retrievalProof:
      'Retrieved INV-2048 (₹85,000, 18d overdue), 2 prior promise deferrals (WA-01, WA-27), and a brand-new Hinjewadi quote request (WA-26).',
    classificationProof:
      'Classified account as Loyal-but-Overextended (Trust 76/100) with urgent buying intent rather than willful default.',
    rerankingProof:
      'Reranked to Priority #1 because active quote demand creates rare leverage to recover ₹85,000 cash before noon without straining the relationship.',
    recommendedAction:
      'Send Hinglish leverage WhatsApp tying Hinjewadi quote release to ₹85,000 NEFT clearance before 4 PM.',
  },
  {
    decisionId: 'DEC-03',
    shortTitle: 'Approve Supplier PO · Jindal Wire (Save 4.2%)',
    entityName: 'Jindal Wire & Polymers',
    relationshipScore: 98,
    riskScore: 14,
    opportunityScore: 91,
    revenueImpactInr: 240000,
    confidence: 96,
    retrievalProof:
      'Retrieved WA-03 copper LME alert, 14 historical delivery records (98% on-time), and 45-day distributor credit terms.',
    classificationProof:
      'Classified vendor reliability as Preferred Tier-1 with immediate raw-material inflation urgency expiring at 5:00 PM.',
    rerankingProof:
      'Reranked #2 operational decision: ₹10,080 immediate gross margin lock + 45-day working capital cushion beats alternate supplier Finolex.',
    recommendedAction:
      'Approve & release PO-8812 (₹2,40,000) before 5:00 PM to lock yesterday copper benchmark.',
  },
  {
    decisionId: 'DEC-05',
    shortTitle: 'Upsell Modular Switches · Patel Enterprises',
    entityName: 'Patel Enterprises',
    relationshipScore: 94,
    riskScore: 12,
    opportunityScore: 87,
    revenueImpactInr: 52000,
    confidence: 87,
    retrievalProof:
      'Retrieved ₹3.1L wire purchase velocity, 3-day average payment turnaround, and Harshad Patel finishing-stage chat (WA-05, WA-29).',
    classificationProof:
      'Classified buyer as High-Trust Expansion Candidate entering electrical finishing phase with 87% switch affinity.',
    rerankingProof:
      'Reranked top growth play because Anchor Wholesaler confirmed 48-hr local stock readiness (WA-21) before rivals bid.',
    recommendedAction:
      'Dispatch ₹52,000 Modular Switchgear & Plates builder combo quote directly to Harshad Patel.',
  },
  {
    decisionId: 'DEC-04',
    shortTitle: 'Enforce Credit Hold · Laxmi Hardware Traders',
    entityName: 'Laxmi Hardware Traders',
    relationshipScore: 41,
    riskScore: 92,
    opportunityScore: 24,
    revenueImpactInr: 120000,
    confidence: 93,
    retrievalProof:
      'Retrieved ₹1,64,000 overdue ledger (INV-2050 31d + INV-2051 14d), ₹1.5L limit breach, and cheque return message WA-30.',
    classificationProof:
      'Classified WA-04 request for ₹1.2L extra stock as Critical Bad-Debt Exposure with deteriorating trust velocity.',
    rerankingProof:
      'Reranked top Risk Shield action to prevent total exposure escalating to ₹2,84,000 on unverified verbal promises.',
    recommendedAction:
      'Pause new ₹1,20,000 credit dispatch until ₹64,000 overdue clears via UPI/RTGS.',
  },
  {
    decisionId: 'DEC-02',
    shortTitle: '48-Hr Speed Quote · Metro Buildcon Infra',
    entityName: 'Metro Buildcon Infra',
    relationshipScore: 91,
    riskScore: 22,
    opportunityScore: 95,
    revenueImpactInr: 420000,
    confidence: 91,
    retrievalProof:
      'Retrieved unanswered 19-hr ₹4.2L BOQ (WA-02), delivery speed clue (WA-31), and KEI Depot ex-stock drum note (WA-23).',
    classificationProof:
      'Classified as Time-Critical High-Value EPC Lead where fulfillment speed overrides a 2% competitor discount.',
    rerankingProof:
      'Reranked #1 Revenue Protection priority due to ₹4,20,000 order size and closing evening decision window.',
    recommendedAction:
      'Lock KEI Bhiwandi drum allocation and send 48-hour guaranteed delivery BOQ within 2 hours.',
  },
];

export const LIVE_SIE_FLOW_STAGES: LiveSieFlowStage[] = [
  {
    id: 'msg',
    stepNumber: '01',
    label: 'Customer Message',
    engineTag: 'Raw Unstructured Input',
    accent: '#94A3B8',
    payloadTitle: 'Ramesh Agarwal · 09:12 AM WhatsApp',
    payloadDetail:
      '"Bhaiya site bill pass hote hi ₹85,000 NEFT kar dunga, thoda 3 din aur ruk jao. Hinjewadi quote bhi chahiye."',
  },
  {
    id: 'retrieval',
    stepNumber: '02',
    label: 'SIE Retrieval',
    engineTag: 'Multi-Index Vector Recall',
    accent: '#00D4FF',
    payloadTitle: '3 Linked Memory Records Fetched (38ms)',
    payloadDetail:
      'Matched INV-2048 (₹85,000 overdue 18d) + 2 prior extension chats + Supplier Jindal Wire ₹2.4L PO cash requirement.',
  },
  {
    id: 'classification',
    stepNumber: '03',
    label: 'SIE Classification',
    engineTag: 'Risk & Intent Tagging',
    accent: '#00FF99',
    payloadTitle: 'Risk 78/100 · Trust 76/100 · Upsell 87%',
    payloadDetail:
      'Detected dual signal: payment deferral pattern combined with urgent new-project demand (Modular Switches +₹52K).',
  },
  {
    id: 'reranking',
    stepNumber: '04',
    label: 'SIE Reranking',
    engineTag: 'Impact × Leverage Scoring',
    accent: '#FFB649',
    payloadTitle: 'Elevated to Rank #1 Across Portfolio',
    payloadDetail:
      'Weighted ₹85,000 immediate cash unlock + 94% confidence higher than standard aging reminders without quote leverage.',
  },
  {
    id: 'decision',
    stepNumber: '05',
    label: 'Decision Engine',
    engineTag: 'AI COO Synthesis',
    accent: '#A855F7',
    payloadTitle: 'Conditional Quote Release Issued',
    payloadDetail:
      'Policy selected: tie Hinjewadi rate lock directly to today INV-2048 settlement so trust stays intact.',
  },
  {
    id: 'action',
    stepNumber: '06',
    label: 'Recommended Action',
    engineTag: 'One-Click Owner Execution',
    accent: '#00FF99',
    payloadTitle: 'Ready Hinglish Script + Call Alert',
    payloadDetail:
      '"Namaste Ramesh ji, Hinjewadi quote ready hai—aaj 4 PM tak INV-2048 ₹85,000 NEFT clear karwa dijiye taaki stock lock ho sake."',
  },
];
