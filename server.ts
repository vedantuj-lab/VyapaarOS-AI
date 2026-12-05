import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import {
  evaluateCustomerSignalWithSie,
  getSieOverviewPayload,
  updateSieWeights,
  type SieRankingWeights,
} from './server/superlinkedSie.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.get('/api/sie/overview', (_req, res) => {
    res.json(getSieOverviewPayload());
  });

  app.post('/api/sie/weights', (req, res) => {
    const body = req.body as Partial<SieRankingWeights>;
    const updatedWeights = updateSieWeights(body);
    res.json(getSieOverviewPayload(updatedWeights));
  });

  app.post('/api/sie/evaluate', (req, res) => {
    const { message, weights } = req.body as {
      message?: string;
      weights?: Partial<SieRankingWeights>;
    };
    if (!message || !message.trim()) {
      res.status(400).json({ error: 'Please provide a customer message or signal to evaluate.' });
      return;
    }
    const effectiveWeights = weights ? updateSieWeights(weights) : undefined;
    const evaluation = evaluateCustomerSignalWithSie(message, effectiveWeights);
    res.json(evaluation);
  });

  app.post('/api/simulate', async (req, res) => {
    try {
      const { scenario, customerContext } = req.body as {
        scenario?: string;
        customerContext?: {
          name: string;
          city: string;
          category: string;
          monthlyVolumeInr: number;
          outstandingInr: number;
          avgDelayDays: number;
          trustScore: number;
          recentWhatsappSignal: string;
        };
      };

      if (!scenario || !scenario.trim()) {
        res.status(400).json({ error: 'Please enter a business scenario to simulate.' });
        return;
      }

      const ai = getGeminiClient();

      const prompt = `You are VyapaarOS AI, an autonomous Chief Operating Officer (COO) for an Indian B2B distribution SMB (electricals, cables, hardware, and industrial supplies).
Analyze the owner's what-if scenario and return a rigorous, quantitative decision assessment in INR.

Scenario Query: "${scenario.trim()}"
${
  customerContext
    ? `Target Account Context:
- Business Name: ${customerContext.name} (${customerContext.city}, ${customerContext.category})
- Monthly Volume: ₹${customerContext.monthlyVolumeInr.toLocaleString('en-IN')}
- Current Outstanding: ₹${customerContext.outstandingInr.toLocaleString('en-IN')}
- Average Payment Delay: ${customerContext.avgDelayDays} days
- Relationship Trust Score: ${customerContext.trustScore}/100
- Latest WhatsApp Signal: "${customerContext.recentWhatsappSignal}"`
    : 'Evaluate across the aggregate SMB portfolio (₹18.4L monthly receivables, 42-day average DSO).'
}

Provide realistic, decisive Indian SMB numbers:
- riskScore: integer 0-100 (higher = riskier)
- expectedRevenueInr: integer projected upside in INR
- cashFlowImpactInr: integer net 30-day working capital impact in INR (can be negative if cash gets locked in receivables)
- successProbability: integer 0-100
- confidenceRating: integer 0-100 representing model data confidence
- verdictLabel: short decisive status ("Approve with Guardrails", "Proceed", "Delay Credit", or "High Risk — Decline")
- executiveSummary: 2 crisp sentences explaining the operational trade-off
- guardrails: 3 concrete, actionable conditions or next steps (e.g., "Collect 40% advance via UPI/RTGS before dispatch")
- timelineProjection: 3 items for Day 30, Day 60, Day 90 net cash position in INR.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are an executive AI COO for Indian SMBs. Be concise, quantitative, and decisive. Never give generic chatbot filler.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              riskScore: { type: Type.INTEGER },
              expectedRevenueInr: { type: Type.INTEGER },
              cashFlowImpactInr: { type: Type.INTEGER },
              successProbability: { type: Type.INTEGER },
              confidenceRating: { type: Type.INTEGER },
              verdictLabel: { type: Type.STRING },
              executiveSummary: { type: Type.STRING },
              guardrails: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              timelineProjection: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    horizon: { type: Type.STRING },
                    netCashInr: { type: Type.INTEGER },
                    collectionConfidence: { type: Type.INTEGER },
                  },
                },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Simulation failed.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/analyze-flow', async (req, res) => {
    try {
      const { invoiceText, whatsappNote } = req.body as {
        invoiceText?: string;
        whatsappNote?: string;
      };

      if (!invoiceText || !invoiceText.trim()) {
        res.status(400).json({ error: 'Invoice text or payload is required.' });
        return;
      }

      const ai = getGeminiClient();

      const prompt = `Run the VyapaarOS 6-stage autonomous pipeline on this incoming Indian SMB document and WhatsApp context.
Invoice Payload:
${invoiceText.trim()}

WhatsApp Context:
${whatsappNote?.trim() || 'No new WhatsApp message attached.'}

Return structured extraction, relationship synthesis, risk evaluation, COO decision, and concrete action plan.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction:
            'You are VyapaarOS AI COO. Extract exact entities, assess relationship & credit risk, and issue a concrete operational decision.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              partyName: { type: Type.STRING },
              invoiceNumber: { type: Type.STRING },
              amountInr: { type: Type.INTEGER },
              dueStatus: { type: Type.STRING },
              relationshipInsight: { type: Type.STRING },
              riskAssessment: { type: Type.STRING },
              riskLevel: { type: Type.STRING },
              decisionTitle: { type: Type.STRING },
              actionSteps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Flow analysis failed.';
      const status = message.includes('GEMINI_API_KEY') ? 503 : 500;
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VyapaarOS AI server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
