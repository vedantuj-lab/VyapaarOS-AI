/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { IntelligenceNetworkBackground } from './components/IntelligenceNetworkBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FloatingDecisionCards } from './components/FloatingDecisionCards';
import { ScrollStoryBanner } from './components/ScrollStoryBanner';
import { WarRoomSection } from './components/WarRoomSection';
import { BusinessMemoryGraphSection } from './components/BusinessMemoryGraphSection';
import { DecisionTimelineSection } from './components/DecisionTimelineSection';
import { RelationshipRadarSection } from './components/RelationshipRadarSection';
import { OpportunityRadarSection } from './components/OpportunityRadarSection';
import { WhatIfSimulatorSection } from './components/WhatIfSimulatorSection';
import { SuperlinkedSieSection } from './components/SuperlinkedSieSection';
import { AgentsSection } from './components/AgentsSection';
import { ProblemGraphSection } from './components/ProblemGraphSection';
import { ComparisonSection } from './components/ComparisonSection';
import { LiveFlowSection } from './components/LiveFlowSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ResultsSection } from './components/ResultsSection';
import { AiCooCoreOrb } from './components/AiCooCoreOrb';
import { Footer } from './components/Footer';
import { CommandEntryPortal } from './components/CommandEntryPortal';
import { AuthenticatedWorkspace } from './components/AuthenticatedWorkspace';
import type { DemoRoleId } from './data/roleAuthData';

export default function App() {
  const [warRoomTab, setWarRoomTab] = useState<
    'decisions' | 'customers' | 'suppliers' | 'invoices' | 'whatsapp'
  >('decisions');
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>('DEC-01');
  const [entryPortalOpen, setEntryPortalOpen] = useState<boolean>(false);
  const [authenticatedRole, setAuthenticatedRole] = useState<DemoRoleId | null>(null);
  const [decisionPulseKey, setDecisionPulseKey] = useState<number>(0);

  const scrollToWarRoom = (
    tab: 'decisions' | 'customers' | 'suppliers' | 'invoices' | 'whatsapp' = 'decisions'
  ) => {
    setWarRoomTab(tab);
    const el = document.getElementById('war-room');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDecisionExecuted = () => {
    setDecisionPulseKey((prev) => prev + 1);
  };

  const handleAuthenticate = (roleId: DemoRoleId) => {
    setEntryPortalOpen(false);
    setAuthenticatedRole(roleId);
    setDecisionPulseKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchRole = (roleId: DemoRoleId) => {
    setAuthenticatedRole(roleId);
    setDecisionPulseKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setAuthenticatedRole(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#060D1A] text-[#F8FAFC] relative">
      <IntelligenceNetworkBackground />

      <div className="relative z-10">
        {authenticatedRole ? (
          <AuthenticatedWorkspace
            activeRole={authenticatedRole}
            onSwitchRole={handleSwitchRole}
            onOpenRolePortal={() => setEntryPortalOpen(true)}
            onSignOut={handleSignOut}
            onDecisionExecuted={handleDecisionExecuted}
            selectedDecisionId={selectedDecisionId}
          />
        ) : (
          <>
            <Navbar onLaunchWarRoom={() => setEntryPortalOpen(true)} />

            <main>
              <HeroSection
                onLaunchWarRoom={() => setEntryPortalOpen(true)}
                onSeeLiveDemo={() => scrollToWarRoom('whatsapp')}
              />

              <FloatingDecisionCards
                onSelectDecision={(decisionId) => {
                  setSelectedDecisionId(decisionId);
                  setDecisionPulseKey((prev) => prev + 1);
                  scrollToWarRoom('decisions');
                }}
              />

              {/* 01. The Chaos */}
              <ScrollStoryBanner
                chapterNumber="01"
                chapterTitle="The Chaos"
                phase="COLLECT"
                summary="Every Indian SMB owner sits at the center of fragmented WhatsApp promises, overdue bills, and supplier risk."
                accent="#FFB649"
              />
              <ProblemGraphSection />
              <ComparisonSection />

              {/* 02. The Context */}
              <ScrollStoryBanner
                chapterNumber="02"
                chapterTitle="The Context"
                phase="COLLECT"
                summary="VyapaarOS unifies unstructured conversations, GST invoices, and credit limits into one causal Business Memory Graph."
                accent="#00D4FF"
              />
              <BusinessMemoryGraphSection />

              {/* 03. The Intelligence */}
              <ScrollStoryBanner
                chapterNumber="03"
                chapterTitle="The Intelligence"
                phase="UNDERSTAND"
                summary="Superlinked SIE Retrieval, Classification, Reranking, Relationship Radar, Opportunity Discovery, and Autonomous Agents."
                accent="#00FF99"
              />
              <SuperlinkedSieSection />
              <RelationshipRadarSection />
              <OpportunityRadarSection />
              <AgentsSection />

              {/* 04. The Decisions */}
              <ScrollStoryBanner
                chapterNumber="04"
                chapterTitle="The Decisions"
                phase="DECIDE"
                summary="Operational timelines and Mission Control rank what matters most today by exact rupee impact and confidence."
                accent="#00D4FF"
              />
              <DecisionTimelineSection />
              <WarRoomSection
                externalTab={warRoomTab}
                onTabChange={setWarRoomTab}
                externalDecisionId={selectedDecisionId}
                onDecisionExecuted={handleDecisionExecuted}
                onEnterCinematicMode={() => setEntryPortalOpen(true)}
              />

              {/* 05. The Actions */}
              <ScrollStoryBanner
                chapterNumber="05"
                chapterTitle="The Actions"
                phase="ACT"
                summary="Stress-test credit decisions with Gemini AI before committing capital, then deploy live 6-stage signal processing."
                accent="#A855F7"
              />
              <WhatIfSimulatorSection />
              <LiveFlowSection />

              {/* 06. Business Growth */}
              <ScrollStoryBanner
                chapterNumber="06"
                chapterTitle="Business Growth"
                phase="ACT"
                summary="Enterprise-grade decision architecture turning founder bottlenecks into compounding cash velocity."
                accent="#00FF99"
              />
              <ArchitectureSection />
              <ResultsSection onLaunchWarRoom={() => setEntryPortalOpen(true)} />
            </main>

            <Footer />
          </>
        )}
      </div>

      <CommandEntryPortal
        open={entryPortalOpen}
        onClose={() => setEntryPortalOpen(false)}
        onAuthenticate={handleAuthenticate}
      />

      <AiCooCoreOrb
        decisionPulseKey={decisionPulseKey}
        onEnterWarRoom={() => {
          if (authenticatedRole) {
            handleSwitchRole('ai_coo');
          } else {
            setEntryPortalOpen(true);
          }
        }}
      />
    </div>
  );
}

