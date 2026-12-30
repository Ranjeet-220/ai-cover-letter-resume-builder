'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import type { AppStep } from './types';
import { TopHeader } from './TopHeader';
import { CoverLetterTool } from '@/features/cover-letter/CoverLetterTool';
import { ResumeBuilder } from '@/features/resume/ResumeBuilder';
import { CvBuilder } from '@/features/cv/CvBuilder';
import { ResumeProfiles } from '@/features/profiles/ResumeProfiles';
import { FeedbackModal } from './FeedbackModal';
import { AuthBillingModal } from '@/features/billing/AuthBillingModal';
import { ApiSettingsModal } from '@/features/settings/ApiSettingsModal';
import { ThemeSelectorModal } from '@/features/settings/ThemeSelectorModal';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import {
  getDefaultResumeProfile,
  type ResumeProfile,
} from '@/lib/storage';
import {
  getStoredThemeMode,
  getStoredAccentPreset,
  applyThemeSettings,
} from '@/lib/theme';
import { setProUser, addCredits } from '@/lib/usage';

export function Workspace() {
  const [activeStep, setActiveStepState] = useState<AppStep>('resume');
  const [visitedSteps, setVisitedSteps] = useState<AppStep[]>(['resume']);
  const setActiveStep = (step: AppStep) => {
    setVisitedSteps((visited) => visited.includes(step) ? visited : [...visited, step]);
    setActiveStepState(step);
  };
  const [activeProfile, setActiveProfile] = useState<ResumeProfile | null>(null);

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'pricing' | 'auth'>('auth');
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup'>('signin');
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);

  useEffect(() => {
    // Activate Pro after a successful Stripe checkout redirects back with a session_id.
    const sessionId = new URLSearchParams(window.location.search).get('session_id');
    if (sessionId) {
      fetch(`/api/stripe/verify?session_id=${encodeURIComponent(sessionId)}`)
        .then(async (res) => {
          const data = await res.json().catch(() => null);
          if (!res.ok || !data) throw new Error('Stripe verification failed');
          return data as { paid?: boolean; plan?: string | null };
        })
        .then((data) => {
          if (data.paid) {
            if (data.plan === 'pack') {
              addCredits(15);
            } else {
              setProUser(true);
            }
            window.location.replace(window.location.pathname);
          }
        })
        .catch((err) => console.error('Failed to verify Stripe session', err));
    }
  }, []);

  useEffect(() => {
    // Hydrate Theme & Accent settings
    const mode = getStoredThemeMode();
    const accent = getStoredAccentPreset();
    applyThemeSettings(mode, accent);

    async function loadDefaultProfile() {
      try {
        const prof = await getDefaultResumeProfile();
        setActiveProfile(prof);
      } catch (err) {
        console.error('Error loading default resume profile', err);
      }
    }
    loadDefaultProfile();
  }, []);

  const handleOpenSignIn = () => {
    setAuthModalTab('auth');
    setAuthModalMode('signin');
    setIsAuthModalOpen(true);
  };

  const handleOpenRegister = () => {
    setAuthModalTab('auth');
    setAuthModalMode('signup');
    setIsAuthModalOpen(true);
  };

  const handleOpenPricing = () => {
    setAuthModalTab('pricing');
    setIsAuthModalOpen(true);
  };

  return (
    <div className="workspace-shell min-h-screen flex text-zinc-100 font-sans selection:bg-white selection:text-black w-full">
      {/* Step-by-Step Navigation Sidebar */}
      <Sidebar
        activeStep={activeStep}
        onSelectStep={setActiveStep}
        onOpenFeedback={() => setIsFeedbackOpen(true)}
        onOpenAuthModal={handleOpenPricing}
        onOpenApiModal={() => setIsApiModalOpen(true)}
        onOpenThemeModal={() => setIsThemeModalOpen(true)}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Drawer Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main View Area */}
      <div className="workspace-content flex-1 flex flex-col min-w-0 w-full max-w-full">
        {/* Account and app controls */}
        <TopHeader
          activeStep={activeStep}
          onOpenSignIn={handleOpenSignIn}
          onOpenRegister={handleOpenRegister}
          onOpenApiModal={() => setIsApiModalOpen(true)}
          onOpenThemeModal={() => setIsThemeModalOpen(true)}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className="flex-1 flex flex-col">
          {/* Step 1: Resume Builder */}
          {visitedSteps.includes('resume') && (
            <section hidden={activeStep !== 'resume'}>
              <ErrorBoundary fallbackTitle="Resume Builder Error">
                <ResumeBuilder />
              </ErrorBoundary>
            </section>
          )}

          {/* Step 2: Cover Letter Generator */}
          {visitedSteps.includes('cover-letter') && (
            <section hidden={activeStep !== 'cover-letter'}>
              <CoverLetterTool activeProfile={activeProfile} />
            </section>
          )}

          {/* Step 3: Executive & Academic CV Builder */}
          {visitedSteps.includes('cv') && (
            <section hidden={activeStep !== 'cv'}>
              <ErrorBoundary fallbackTitle="CV Builder Error">
                <CvBuilder />
              </ErrorBoundary>
            </section>
          )}

          {/* Additional Tool: Resume Profiles */}
          {visitedSteps.includes('profiles') && (
            <section hidden={activeStep !== 'profiles'}>
              <ErrorBoundary fallbackTitle="Resume Profiles Error">
                <ResumeProfiles
                  isActive={activeStep === 'profiles'}
                  onSelectProfile={setActiveProfile}
                />
              </ErrorBoundary>
            </section>
          )}
        </main>
      </div>

      {/* Modals */}
      <FeedbackModal
        isOpen={isFeedbackOpen}
        onClose={() => setIsFeedbackOpen(false)}
      />
      <AuthBillingModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {}}
        initialTab={authModalTab}
        initialAuthMode={authModalMode}
      />
      <ApiSettingsModal
        isOpen={isApiModalOpen}
        onClose={() => setIsApiModalOpen(false)}
      />
      <ThemeSelectorModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
      />
    </div>
  );
}
