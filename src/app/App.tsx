import React, { useState, useEffect } from 'react';
import { Onboarding } from '@/app/components/Onboarding';
import { Audit } from '@/app/components/Audit';
import { GoalDefinition } from '@/app/components/GoalDefinition';
import { Dashboard } from '@/app/components/Dashboard';
import { CampaignWizard } from '@/app/components/CampaignWizard';
import { Toaster } from 'sonner';

export type AppStep = 
  | 'onboarding-welcome'
  | 'onboarding-integrations'
  | 'onboarding-goal'
  | 'audit-flow'
  | 'audit-summary'
  | 'goals-intro'
  | 'goals-ultimate'
  | 'goals-90d'
  | 'goals-month'
  | 'goals-kpis'
  | 'goals-plan'
  | 'goals-recap'
  | 'dashboard'
  | 'campaign-wizard'
  | 'lp-wizard'
  | 'tracking-view';

export default function App() {
  const [currentStep, setCurrentStep] = useState<AppStep>('onboarding-welcome');
  const [userData, setUserData] = useState({
    name: 'Alex',
    website: '',
    integrations: {
      ga4: false,
      meta: false,
    },
    mainGoal: '',
    auditProgress: 0,
  });

  // Navigation helper
  const navigateTo = (step: AppStep) => {
    setCurrentStep(step);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Toaster position="top-center" />
      
      <main className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        {currentStep.startsWith('onboarding-') && (
          <Onboarding 
            step={currentStep} 
            onNext={(nextStep) => navigateTo(nextStep)} 
            userData={userData}
            setUserData={setUserData}
          />
        )}

        {currentStep === 'audit-flow' || currentStep === 'audit-summary' ? (
          <Audit 
            isSummary={currentStep === 'audit-summary'}
            onNext={() => navigateTo('goals-intro')}
            onViewSummary={() => navigateTo('audit-summary')}
          />
        ) : null}

        {currentStep.startsWith('goals-') && (
          <GoalDefinition 
            step={currentStep}
            onNext={(nextStep) => navigateTo(nextStep)}
          />
        )}

        {currentStep === 'dashboard' && (
          <Dashboard 
            onNavigate={(step) => navigateTo(step)}
          />
        )}

        {currentStep === 'campaign-wizard' || currentStep === 'lp-wizard' || currentStep === 'tracking-view' ? (
          <CampaignWizard 
            step={currentStep}
            onNavigate={(step) => navigateTo(step)}
          />
        ) : null}
      </main>

      {/* Persistent Bloom Assistant FAB could be added here if needed */}
    </div>
  );
}
