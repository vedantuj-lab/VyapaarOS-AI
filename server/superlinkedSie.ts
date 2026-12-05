import {
  CUSTOMERS,
  INVOICES,
  SUPPLIERS,
  WHATSAPP_CONVERSATIONS,
} from '../src/data/vyapaarData.ts';
import {
  DECISION_EXPLAINABILITY_PROFILES,
  LIVE_SIE_FLOW_STAGES,
  SIE_DATA_SOURCES,
  SIE_ENGINE_MODULES,
  type DecisionExplainabilityProfile,
  type LiveSieFlowStage,
} from '../src/data/superlinkedData.ts';

export interface SieRankingWeights {
  relationshipWeight: number;
  riskWeight: number;
  opportunityWeight: number;
  urgencyWeight: number;
}

export interface RankedDecisionExplainability extends DecisionExplainabilityProfile {
  compositeSieScore: number;
  rankPosition: number;
}

export interface SieEvaluationResult {
  query: string;
  accountMatched: string;
  retrievedCount: number;
  scores: {
    relationshipScore: number;
    riskScore: number;
    opportunityScore: number;
    confidence: number;
    compositeSieScore: number;
  };
  stages: LiveSieFlowStage[];
  processedAt: string;
}

let activeWeights: SieRankingWeights = {
  relationshipWeight: 0.25,
  riskWeight: 0.35,
  opportunityWeight: 0.25,
  urgencyWeight: 0.15,
};

function clampUnit(value: unknown, fallback: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) return fallback;
  return Math.max(0, Math.min(1, Number(value.toFixed(2))));
}

export function getSieWeights(): SieRankingWeights {
  return { ...activeWeights };
}

export function updateSieWeights(
  partial: Partial<SieRankingWeights>
): SieRankingWeights {
  activeWeights = {
    relationshipWeight: clampUnit(
      partial.relationshipWeight,
      activeWeights.relationshipWeight
    ),
    riskWeight: clampUnit(partial.riskWeight, activeWeights.riskWeight),
    opportunityWeight: clampUnit(
      partial.opportunityWeight,
      activeWeights.opportunityWeight
    ),
    urgencyWeight: clampUnit(
      partial.urgencyWeight,
      activeWeights.urgencyWeight
    ),
  };
  return getSieWeights();
}

export function rankDecisionsWithSie(
  weights: SieRankingWeights = activeWeights
): RankedDecisionExplainability[] {
  const weightSum =
    weights.relationshipWeight +
      weights.riskWeight +
      weights.opportunityWeight +
      weights.urgencyWeight || 1;

  const scored = DECISION_EXPLAINABILITY_PROFILES.map((profile) => {
    const rawScore =
      (profile.relationshipScore * weights.relationshipWeight +
        profile.riskScore * weights.riskWeight +
        profile.opportunityScore * weights.opportunityWeight +
        profile.confidence * weights.urgencyWeight) /
      weightSum;

    return {
      ...profile,
      compositeSieScore: Math.round(rawScore),
      rankPosition: 0,
    };
  }).sort((a, b) => b.compositeSieScore - a.compositeSieScore);

  return scored.map((item, idx) => ({
    ...item,
    rankPosition: idx + 1,
  }));
}

export function getSieOverviewPayload(weights?: SieRankingWeights) {
  const effectiveWeights = weights ?? activeWeights;
  return {
    engine: 'Superlinked SIE Multi-Attribute Intelligence Layer',
    weights: effectiveWeights,
    dataSources: SIE_DATA_SOURCES,
    engines: SIE_ENGINE_MODULES,
    rankedDecisions: rankDecisionsWithSie(effectiveWeights),
    liveFlowStages: LIVE_SIE_FLOW_STAGES,
    ledgerStats: {
      customersIndexed: CUSTOMERS.length,
      suppliersIndexed: SUPPLIERS.length,
      invoicesIndexed: INVOICES.length,
      whatsappThreadsIndexed: WHATSAPP_CONVERSATIONS.length,
    },
  };
}

export function evaluateCustomerSignalWithSie(
  rawMessage: string,
  weights: SieRankingWeights = activeWeights
): SieEvaluationResult {
  const query = rawMessage.trim();
  const lower = query.toLowerCase();

  // Stage 1: SIE Retrieval across Customers, WhatsApp, Invoices, and Suppliers
  const matchedCustomer =
    CUSTOMERS.find(
      (c) =>
        lower.includes(c.name.toLowerCase()) ||
        lower.includes(c.name.split(' ')[0].toLowerCase()) ||
        lower.includes(c.ownerName.split(' ')[0].toLowerCase()) ||
        lower.includes(c.city.toLowerCase())
    ) ??
    (lower.includes('48') || lower.includes('boq') || lower.includes('4.2')
      ? CUSTOMERS[3]
      : lower.includes('1.2') || lower.includes('udhar') || lower.includes('diwali')
      ? CUSTOMERS[2]
      : lower.includes('switch') || lower.includes('tower')
      ? CUSTOMERS[1]
      : CUSTOMERS[0]);

  const relatedInvoices = INVOICES.filter(
    (inv) => inv.partyName === matchedCustomer.name
  );
  const relatedChats = WHATSAPP_CONVERSATIONS.filter(
    (chat) => chat.partyName === matchedCustomer.name
  );
  const topOverdue = relatedInvoices.find((inv) => inv.status === 'Overdue');
  const preferredSupplier = SUPPLIERS[0];

  const retrievedCount =
    relatedInvoices.length + relatedChats.length + (preferredSupplier ? 1 : 0);

  // Stage 2: SIE Classification (Intent, Risk, Relationship, Opportunity)
  const hasUrgentLeadCue =
    /quote|boq|rate|hours|hr|order|chahiye|lakh|4\.2|tender/.test(lower);
  const hasPaymentDelayCue =
    /neft|ruk|din|delay|pending|clear|credit|udhar|limit|bounce/.test(lower);
  const hasUpsellCue = /switch|wire|finishing|tower|dimmer|fan|bundle/.test(lower);

  const relationshipScore = matchedCustomer.trustScore;
  const riskScore = Math.min(
    98,
    Math.max(
      12,
      Math.round(
        matchedCustomer.avgDelayDays * 2.4 +
          (matchedCustomer.outstandingInr / Math.max(1, matchedCustomer.creditLimitInr)) * 32 +
          (hasPaymentDelayCue ? 12 : 0)
      )
    )
  );
  const opportunityScore = Math.min(
    97,
    Math.max(
      30,
      Math.round(
        (matchedCustomer.trustScore * 0.55) +
          (hasUrgentLeadCue ? 28 : 10) +
          (hasUpsellCue ? 24 : 8)
      )
    )
  );
  const confidence = Math.min(
    98,
    84 + Math.min(12, relatedChats.length * 2 + relatedInvoices.length * 2)
  );

  // Stage 3: SIE Reranking using active weights
  const weightSum =
    weights.relationshipWeight +
      weights.riskWeight +
      weights.opportunityWeight +
      weights.urgencyWeight || 1;
  const compositeSieScore = Math.round(
    (relationshipScore * weights.relationshipWeight +
      riskScore * weights.riskWeight +
      opportunityScore * weights.opportunityWeight +
      confidence * weights.urgencyWeight) /
      weightSum
  );

  // Stage 4 & 5: Decision Engine & Recommended Action
  let decisionTitle = `Prioritize Context Follow-Up · ${matchedCustomer.name}`;
  let decisionDetail = matchedCustomer.recommendedNextMove;
  let actionScript = `Namaste ${matchedCustomer.ownerName.split(' ')[0]} ji, ${matchedCustomer.recommendedNextMove}`;

  if (riskScore >= 75 && hasUrgentLeadCue) {
    decisionTitle = `Conditional Leverage Collection · ${matchedCustomer.name}`;
    decisionDetail = `Link urgent quote response directly to clearing ${topOverdue ? `${topOverdue.id} (₹${topOverdue.amountInr.toLocaleString('en-IN')})` : `₹${matchedCustomer.outstandingInr.toLocaleString('en-IN')} overdue`} today.`;
    actionScript = `Namaste ${matchedCustomer.ownerName.split(' ')[0]} ji, aapka naya quote ready hai. Purana pending ₹${matchedCustomer.outstandingInr.toLocaleString('en-IN')} aaj NEFT clear karwa dijiye taaki dispatch lock ho sake.`;
  } else if (riskScore >= 80) {
    decisionTitle = `Enforce Credit Guardrail Hold · ${matchedCustomer.name}`;
    decisionDetail = `Exposure at ₹${matchedCustomer.outstandingInr.toLocaleString('en-IN')} vs ₹${matchedCustomer.creditLimitInr.toLocaleString('en-IN')} ceiling; pause new credit dispatch.`;
    actionScript = `${matchedCustomer.ownerName.split(' ')[0]} ji, ledger limit cross ho chuka hai—partial settlement clear hote hi agla dispatch release kar denge.`;
  } else if (hasUrgentLeadCue) {
    decisionTitle = `Fast-Track Quote Conversion · ${matchedCustomer.name}`;
    decisionDetail = `Trust ${relationshipScore}/100 with low delay (${matchedCustomer.avgDelayDays}d); reserve ex-stock allocation immediately.`;
    actionScript = `${matchedCustomer.ownerName.split(' ')[0]} ji, priority delivery slot confirm kar rahe hain—final GST quote share kar raha hoon.`;
  } else if (hasUpsellCue) {
    decisionTitle = `Trigger Cross-Sell Bundle · ${matchedCustomer.name}`;
    decisionDetail = `High buying velocity detected; pair finishing-stage Modular Switchgear lot while relationship trust sits at ${relationshipScore}/100.`;
    actionScript = `${matchedCustomer.ownerName.split(' ')[0]} ji, agle phase ke liye Modular Switches combo special builder rate pe reserve kiya hai.`;
  }

  const stages: LiveSieFlowStage[] = [
    {
      id: 'msg',
      stepNumber: '01',
      label: 'Customer Message',
      engineTag: 'Live Query Input',
      accent: '#94A3B8',
      payloadTitle: `${matchedCustomer.ownerName} · ${matchedCustomer.name}`,
      payloadDetail: `"${query}"`,
    },
    {
      id: 'retrieval',
      stepNumber: '02',
      label: 'SIE Retrieval',
      engineTag: 'Backend Multi-Index Recall',
      accent: '#00D4FF',
      payloadTitle: `${retrievedCount} Linked Records Fetched`,
      payloadDetail: `Matched ${relatedInvoices.length} invoices (${topOverdue ? `${topOverdue.id} ${topOverdue.daysOverdue}d overdue` : `₹${matchedCustomer.outstandingInr.toLocaleString('en-IN')} open`}), ${relatedChats.length} WhatsApp logs, and ${preferredSupplier.name} terms.`,
    },
    {
      id: 'classification',
      stepNumber: '03',
      label: 'SIE Classification',
      engineTag: 'Risk & Intent Tagging',
      accent: '#00FF99',
      payloadTitle: `Trust ${relationshipScore}/100 · Risk ${riskScore}/100 · Upsell ${opportunityScore}/100`,
      payloadDetail: `Tagged account as ${matchedCustomer.riskTier} Risk (${matchedCustomer.segment}, ${matchedCustomer.avgDelayDays}d avg delay).`,
    },
    {
      id: 'reranking',
      stepNumber: '04',
      label: 'SIE Reranking',
      engineTag: 'Weighted Impact Score',
      accent: '#FFB649',
      payloadTitle: `Composite SIE Score: ${compositeSieScore}/100`,
      payloadDetail: `Computed live with weights: Risk ${Math.round(weights.riskWeight * 100)}%, Relationship ${Math.round(weights.relationshipWeight * 100)}%, Opportunity ${Math.round(weights.opportunityWeight * 100)}%.`,
    },
    {
      id: 'decision',
      stepNumber: '05',
      label: 'Decision Engine',
      engineTag: 'AI COO Policy Synthesis',
      accent: '#A855F7',
      payloadTitle: decisionTitle,
      payloadDetail: decisionDetail,
    },
    {
      id: 'action',
      stepNumber: '06',
      label: 'Recommended Action',
      engineTag: 'Executable Owner Payload',
      accent: '#00FF99',
      payloadTitle: `Ready Execution Script (${confidence}% Confidence)`,
      payloadDetail: `"${actionScript}"`,
    },
  ];

  return {
    query,
    accountMatched: matchedCustomer.name,
    retrievedCount,
    scores: {
      relationshipScore,
      riskScore,
      opportunityScore,
      confidence,
      compositeSieScore,
    },
    stages,
    processedAt: new Date().toISOString(),
  };
}
