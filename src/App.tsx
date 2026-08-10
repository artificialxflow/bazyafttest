import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProcessSteps } from './components/ProcessSteps';
import { WasteCategoryGrid } from './components/WasteCategoryGrid';
import { AudienceSplit } from './components/AudienceSplit';
import { RecyclingMap } from './components/RecyclingMap';
import { ImpactStats } from './components/ImpactStats';
import { Testimonials } from './components/Testimonials';
import { BottomCTA } from './components/BottomCTA';
import { Footer } from './components/Footer';

import { PickupModal } from './components/PickupModal';
import { CompanyModal } from './components/CompanyModal';
import { AiWasteClassifierModal } from './components/AiWasteClassifierModal';
import { RewardsDrawer } from './components/RewardsDrawer';
import { ChecklistModal } from './components/ChecklistModal';
import { AuthModal } from './components/AuthModal';

import { PickupRequest } from './types';

export default function App() {
  const [pickupModalOpen, setPickupModalOpen] = useState(false);
  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [rewardsDrawerOpen, setRewardsDrawerOpen] = useState(false);
  const [checklistModalOpen, setChecklistModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const [selectedCatIdForPickup, setSelectedCatIdForPickup] = useState<string | undefined>(undefined);
  const [userPoints, setUserPoints] = useState<number>(1450); // Starting green points
  const [lastRequest, setLastRequest] = useState<PickupRequest | null>(null);

  const handleOpenPickupWithCategory = (catId?: string) => {
    setSelectedCatIdForPickup(catId);
    setPickupModalOpen(true);
  };

  const handlePickupSuccess = (req: PickupRequest) => {
    setLastRequest(req);
    // Add earned points to user wallet!
    setUserPoints(prev => prev + req.totalPointsEarned);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dir-rtl selection:bg-emerald-500 selection:text-white flex flex-col font-vazirmatn">
      
      {/* Top Navbar Header */}
      <Header
        onOpenPickupModal={() => handleOpenPickupWithCategory()}
        onOpenAiModal={() => setAiModalOpen(true)}
        onOpenRewardsDrawer={() => setRewardsDrawerOpen(true)}
        onOpenAuthModal={() => setAuthModalOpen(true)}
        onOpenChecklistModal={() => setChecklistModalOpen(true)}
        userPoints={userPoints}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenPickupModal={() => handleOpenPickupWithCategory()}
          onOpenAiModal={() => setAiModalOpen(true)}
          onSelectCategoryFilter={(catId) => handleOpenPickupWithCategory(catId)}
        />

        {/* Process Steps (How it works) */}
        <ProcessSteps />

        {/* Waste Categories Grid */}
        <WasteCategoryGrid
          onOpenPickupWithCategory={(catId) => handleOpenPickupWithCategory(catId)}
        />

        {/* Audience Split (Individuals vs Companies) */}
        <AudienceSplit
          onOpenPickupModal={() => handleOpenPickupWithCategory()}
          onOpenCompanyModal={() => setCompanyModalOpen(true)}
        />

        {/* Recycling Map for Babol */}
        <RecyclingMap />

        {/* Impact Metrics Banner */}
        <ImpactStats />

        {/* Testimonials */}
        <Testimonials />

        {/* Bottom CTA Banner */}
        <BottomCTA
          onOpenPickupModal={() => handleOpenPickupWithCategory()}
          onOpenCompanyModal={() => setCompanyModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenChecklistModal={() => setChecklistModalOpen(true)}
      />

      {/* Modals & Overlays */}
      <PickupModal
        isOpen={pickupModalOpen}
        onClose={() => setPickupModalOpen(false)}
        initialCategoryId={selectedCatIdForPickup}
        onSubmitSuccess={handlePickupSuccess}
      />

      <CompanyModal
        isOpen={companyModalOpen}
        onClose={() => setCompanyModalOpen(false)}
      />

      <AiWasteClassifierModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        onOpenPickup={() => handleOpenPickupWithCategory()}
      />

      <RewardsDrawer
        isOpen={rewardsDrawerOpen}
        onClose={() => setRewardsDrawerOpen(false)}
        userPoints={userPoints}
      />

      <ChecklistModal
        isOpen={checklistModalOpen}
        onClose={() => setChecklistModalOpen(false)}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(userName) => {
          console.log("Logged in user:", userName);
        }}
      />

    </div>
  );
}
