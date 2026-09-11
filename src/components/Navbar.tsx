import React from 'react';
import { Award, ShieldCheck, UserCheck, Sparkles, Building2, QrCode, BookOpen, Layers } from 'lucide-react';
import { OfficerProfile } from '../types';

interface NavbarProps {
  currentOfficer: OfficerProfile;
  officers: OfficerProfile[];
  onSelectOfficer: (officer: OfficerProfile) => void;
  activeView: 'officer' | 'manager';
  onChangeView: (view: 'officer' | 'manager') => void;
  onOpenPassport: () => void;
  geminiConfigured: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentOfficer,
  officers,
  onSelectOfficer,
  activeView,
  onChangeView,
  onOpenPassport,
  geminiConfigured,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* Top Official Tricolor Stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Platform Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-lg bg-blue-950 flex items-center justify-center text-amber-400 font-extrabold text-xl shadow-inner border border-blue-800">
              <span className="tracking-tighter">KC</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-slate-900 tracking-tight">K-CIP</span>
                <span className="px-2 py-0.5 text-xs font-semibold bg-blue-50 text-blue-800 rounded-full border border-blue-200">
                  SIH26101
                </span>
                <span className="hidden sm:inline-flex items-center space-x-1 text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-medium border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>MoSPI & iGOT Karmayogi</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Karmayogi Competency Intelligence Platform • <span className="text-slate-700 font-medium italic">From Learning to Verified Competency</span>
              </p>
            </div>
          </div>

          {/* Center Navigation Switch: Officer vs Cadre Manager View */}
          <div className="hidden md:flex items-center p-1 bg-slate-100 rounded-lg border border-slate-200 text-sm">
            <button
              id="nav-officer-view-btn"
              onClick={() => onChangeView('officer')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md font-medium transition-all ${
                activeView === 'officer'
                  ? 'bg-white text-blue-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <UserCheck className="w-4 h-4" />
              <span>Officer Portal</span>
            </button>
            <button
              id="nav-manager-view-btn"
              onClick={() => onChangeView('manager')}
              className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md font-medium transition-all ${
                activeView === 'manager'
                  ? 'bg-white text-blue-900 shadow-xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Cadre & NSSTA Dashboard</span>
            </button>
          </div>

          {/* Right Action Items: Digital Passport & Officer Quick Switcher */}
          <div className="flex items-center space-x-3">
            {/* AI Evaluation Status Pill */}
            <div className="hidden lg:flex items-center space-x-1.5 text-xs px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Engine: <strong className="text-emerald-700">AI Evaluation Prototype</strong></span>
            </div>

            {/* Verifiable Digital Passport Button */}
            <button
              id="open-competency-passport-btn"
              onClick={onOpenPassport}
              className="flex items-center space-x-1.5 px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
              title="Open Official Digital Competency Passport"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Competency Passport</span>
              <span className="sm:hidden">Passport</span>
              <span className="ml-1 bg-amber-400 text-blue-950 font-bold px-1.5 py-0.2 rounded-full text-[10px]">
                {currentOfficer.verifiedBadgesCount}
              </span>
            </button>

            {/* Officer Profile Selector */}
            <div className="flex items-center space-x-2 pl-2 border-l border-slate-200">
              <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
                {currentOfficer.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
              </div>
              <div className="hidden xl:block text-left">
                <select
                  id="officer-dropdown-select"
                  aria-label="Select Official Profile"
                  value={currentOfficer.id}
                  onChange={(e) => {
                    const selected = officers.find(o => o.id === e.target.value);
                    if (selected) onSelectOfficer(selected);
                  }}
                  className="text-xs font-semibold text-slate-800 bg-transparent border-0 cursor-pointer focus:ring-0 p-0 pr-4"
                >
                  {officers.map(o => (
                    <option key={o.id} value={o.id}>
                      {o.name} ({o.designation.split(' ')[0]})
                    </option>
                  ))}
                </select>
                <div className="text-[10px] text-slate-500 font-medium">
                  {currentOfficer.cadre} • {currentOfficer.employeeId}
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Mobile View Toggle Bar */}
        <div className="md:hidden flex items-center justify-center py-2 border-t border-slate-100">
          <div className="flex items-center p-0.5 bg-slate-100 rounded-lg text-xs w-full">
            <button
              onClick={() => onChangeView('officer')}
              className={`flex-1 py-1.5 rounded-md font-medium text-center ${
                activeView === 'officer' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Officer Portal
            </button>
            <button
              onClick={() => onChangeView('manager')}
              className={`flex-1 py-1.5 rounded-md font-medium text-center ${
                activeView === 'manager' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Cadre / NSSTA View
            </button>
          </div>
        </div>

      </div>
    </header>
  );
};
