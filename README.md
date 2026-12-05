# VyapaarOS AI

> **Autonomous Business Decision Engine for India's Relationship-Driven SMB Economy**

**Stop Managing Data. Start Managing Decisions.**

VyapaarOS AI is an AI Chief Operating Officer (AI COO) mission control platform built for Indian B2B distributors and SMB owners. Instead of adding another CRM, ERP, or passive reporting dashboard, VyapaarOS AI continuously ingests informal Hinglish WhatsApp conversations, GST invoices, payment histories, and supplier terms to output ranked, ready-to-execute daily business decisions.

---

## Core Operating Loop

Every surface across the platform follows a four-stage intelligence cycle:

```
COLLECT  ──▶  UNDERSTAND  ──▶  DECIDE  ──▶  ACT
```

1. **Collect** — Unifies unstructured WhatsApp chats, invoice aging ledgers, credit ceilings, and supplier quotes.
2. **Understand** — Maps causal entity relationships, buyer intent, payment promise patterns, and SKU co-purchase cycles.
3. **Decide** — Ranks critical daily moves by exact rupee impact, revenue risk, and model confidence.
4. **Act** — Prepares Hinglish/English WhatsApp follow-ups, credit holds, quote dispatches, and supplier PO approvals for single-click execution.

---

## Key Capabilities

- **Role-Based Command Entry Portal (`Launch War Room`)** — Full-screen persona selection featuring the **AI COO** showcase view alongside **Distributor Owner**, **Supplier Manager**, **Credit Controller**, and **Sales Head**, paired with one-click demo credential autofill and direct sign-in validation.
- **Instant Workspace Switcher** — Post-login command center for **Rajesh Sharma** (`Shree Ambika Distributors`, **88% Business Health**) with live notifications, command guardrail settings, and instant role switching without logging out.
- **Business War Room** — Top Priority Decisions ranked by rupee impact, revenue risk, relationship alerts, outstanding opportunities, and confidence, complete with editable action payloads and interactive 15-customer, 10-supplier, 25-invoice, and 50-WhatsApp dossiers.
- **Powered by Superlinked SIE (`How VyapaarOS Thinks`)** — Interactive semantic intelligence showcase visualizing the full pipeline (`Data Sources → Superlinked SIE → Decision Engine → AI COO`), four specialized engines (**Retrieval Engine**, **Classification Engine**, **Reranking Engine**, **Context Engine**), a click-to-inspect **Why Did AI Make This Decision?** explainability matrix (`Relationship Score`, `Risk Score`, `Opportunity Score`, `Revenue Impact`, `Confidence`), and a live 6-stage animated intelligence flow (`Customer Message → SIE Retrieval → SIE Classification → SIE Reranking → Decision Engine → Recommended Action`).
- **Business Memory Graph** — Interactive, zoomable 6-node causal knowledge graph tracing `Customer → Invoice → Delay → Supplier → Risk Alert → Decision Recommendation` with AI reasoning.
- **Relationship Radar** — Circular four-tier relationship health visualization segmented into **Strong**, **Growing**, **Weak**, and **At Risk** accounts.
- **Opportunity Discovery System** — Animated three-stage scan (`Scanning... → Analyzing... → Opportunity Found`) surfacing cross-sell revenue such as **87% chance Customer Alpha buys Switches (₹52,000)**.
- **Decision Timeline** — Four-horizon operational cadence spanning **Yesterday**, **Today**, **Tomorrow**, and **Future**.
- **What-If Decision Simulator** — Real server-side Gemini AI counterfactual engine evaluating scenarios (e.g., *"What if I extend ₹100,000 credit?"*) across **Revenue Impact**, **Cash Flow Impact**, **Risk Impact**, **Success Probability**, **Confidence Rating**, and 30/60/90-day liquidity projections.
- **Live 6-Stage Signal Flow** — Interactive Gemini-powered parser transforming raw invoice payloads and WhatsApp notes into structured risk assessments and action plans.
- **AI Intelligence Network & Core Orb** — Animated neural network backdrop, live AI thinking feed, floating decision cards, and an interactive bottom-right AI COO Core orb.

---

## Demo Personas & Login Credentials

Click **Launch War Room** anywhere on the page to enter directly via a persona card or sign in with the credentials below:

| Role | Access Scope | Email | Password |
| :--- | :--- | :--- | :--- |
| **AI COO** *(Featured)* | Full intelligence showcase across all modules | `aicoo@vyapaaros.ai` | `Demo@123` |
| **Distributor Owner** | Business health, growth, revenue, critical decisions | `distributor@vyapaaros.ai` | `Demo@123` |
| **Supplier Manager** | Supplier ranking, cost savings, procurement decisions | `supplier@vyapaaros.ai` | `Demo@123` |
| **Credit Controller** | Risk exposure, payment delays, collections, holds | `credit@vyapaaros.ai` | `Demo@123` |
| **Sales Head** | Pipeline leads, opportunities, buyer intent, upside | `sales@vyapaaros.ai` | `Demo@123` |

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 8, Tailwind CSS v4, Motion (`motion/react`), Lucide Icons
- **Backend & AI Proxy:** Express 4 (`tsx server.ts`), `@google/genai` (`gemini-4-hydrogen` via server-side `/api/*` routes)

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your Gemini API key (required for live What-If Simulator and 6-Stage Signal Flow requests):

```env
GEMINI_API_KEY="your_gemini_api_key"
APP_URL="http://localhost:3000"
```

### 3. Run Development Server

Starts Express + Vite middleware on **port 3000**:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Type Check & Production Build

```bash
npm run lint
npm run build
NODE_ENV=production npm start
```

---

## Backend API Endpoints

- `GET /api/health` — Server health check (`{ "ok": true }`).
- `GET /api/sie/overview` — Returns backend Superlinked SIE weights, data sources, four SIE engines, ranked explainability profiles, and 6-stage flow traces.
- `POST /api/sie/weights` — Updates Superlinked SIE ranking weights (`relationshipWeight`, `riskWeight`, `opportunityWeight`, `urgencyWeight`) and returns dynamically reranked decisions.
- `POST /api/sie/evaluate` — Runs a live customer message through backend SIE Retrieval, Classification, Reranking, Decision Engine, and Recommended Action stages.
- `POST /api/simulate` — Evaluates a business what-if scenario against selected customer ledger context and returns structured financial impact metrics (`riskScore`, `expectedRevenueInr`, `cashFlowImpactInr`, `successProbability`, `confidenceRating`, guardrails, and 30/60/90-day projections).
- `POST /api/analyze-flow` — Processes raw invoice text and WhatsApp context through Gemini to extract party metadata, risk evaluation, and next-step actions.

---

## Project Structure

```text
├── server.ts                          # Express server, Vite middleware, /api/sie/* & Gemini routes
├── server/
│   └── superlinkedSie.ts              # Modular backend Superlinked SIE Retrieval, Classification & Reranking engine
├── index.html                         # HTML entry and font/metadata setup
├── src/
│   ├── App.tsx                        # Public showcase + authenticated workspace orchestration
│   ├── index.css                      # Tailwind CSS v4 theme tokens and mission-control styling
│   ├── data/
│   │   ├── vyapaarData.ts             # SMB dataset (15 customers, 10 suppliers, 25 invoices, 50 chats)
│   │   ├── roleAuthData.ts            # Demo personas, credentials, notifications, sales & procurement data
│   │   └── superlinkedData.ts         # Superlinked SIE sources, 4 engines, explainability & flow traces
│   └── components/
│       ├── CommandEntryPortal.tsx     # Full-screen role selection & demo login portal
│       ├── AuthenticatedWorkspace.tsx # Post-login top bar, workspace switcher & 5 role dashboards
│       ├── SuperlinkedSieSection.tsx  # Interactive Superlinked SIE pipeline & decision explainability
│       ├── HeroSection.tsx            # Hero HUD, animated decision pipeline, intelligence metrics
│       ├── WarRoomSection.tsx         # Mission Control priority decisions & dossiers
│       ├── BusinessMemoryGraphSection.tsx
│       ├── RelationshipRadarSection.tsx
│       ├── OpportunityRadarSection.tsx
│       ├── DecisionTimelineSection.tsx
│       ├── WhatIfSimulatorSection.tsx
│       ├── LiveFlowSection.tsx
│       ├── AgentsSection.tsx
│       ├── ArchitectureSection.tsx
│       └── ...
└── .env.example
```
