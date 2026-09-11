import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { SihDemoJourneyBanner } from '../common/SihDemoJourneyBanner';
import { OfficerProfile } from '../../types';
import { CompetencyPassportModal } from '../CompetencyPassportModal';

interface AppShellProps {
  currentOfficer: OfficerProfile;
  officers: OfficerProfile[];
  onSelectOfficer: (officer: OfficerProfile) => void;
  geminiConfigured: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  currentOfficer,
  officers,
  onSelectOfficer,
  geminiConfigured,
  children,
}) => {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isPassportOpen, setIsPassportOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
      {/* Desktop Persistent Sidebar */}
      <div className="hidden lg:flex lg:shrink-0">
        <Sidebar
          currentOfficer={currentOfficer}
          onOpenPassport={() => setIsPassportOpen(true)}
        />
      </div>

      {/* Mobile Slide-out Drawer */}
      {isMobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileNavOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-slate-900 z-10 animate-slideRight">
            <Sidebar
              currentOfficer={currentOfficer}
              onOpenPassport={() => setIsPassportOpen(true)}
              onCloseMobile={() => setIsMobileNavOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Topbar
          currentOfficer={currentOfficer}
          officers={officers}
          onSelectOfficer={onSelectOfficer}
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
          onOpenPassport={() => setIsPassportOpen(true)}
          geminiConfigured={geminiConfigured}
        />

        {/* Smart India Hackathon 2026 Presentation Stepper & Journey Bar */}
        <SihDemoJourneyBanner />

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* Verifiable Digital Competency Passport Modal */}
      <CompetencyPassportModal
        isOpen={isPassportOpen}
        onClose={() => setIsPassportOpen(false)}
        officer={currentOfficer}
      />
    </div>
  );
};
