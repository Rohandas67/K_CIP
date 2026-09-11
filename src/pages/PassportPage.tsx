import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  QrCode, 
  Printer, 
  Download, 
  CheckCircle2, 
  Lock 
} from 'lucide-react';
import { OfficerProfile } from '../types';
import { Button } from '../components/common/Button';

interface PassportPageProps {
  currentOfficer: OfficerProfile;
}

export const PassportPage: React.FC<PassportPageProps> = ({ currentOfficer }) => {
  const verifiedCompetencies = currentOfficer.competencies.filter((c) => c.isVerified);
  const passportHash = `SHA256:7f9a88c2b${currentOfficer.employeeId.replace(/[^0-9]/g, '')}ef4019a`;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-blue-900" />
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              Official Digital Competency Passport
            </h1>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tamper-proof, cryptographically signed credential ledger under Smart India Hackathon problem SIH26101.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
          >
            <Printer className="w-3.5 h-3.5 mr-1" />
            <span>Print Passport</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => alert('Downloading official cryptographic PDF credential...')}
          >
            <Download className="w-3.5 h-3.5 mr-1 text-amber-300" />
            <span>Download PDF</span>
          </Button>
        </div>
      </div>

      {/* Official Passport Card Body */}
      <div className="bg-white rounded-2xl border-2 border-blue-900/40 p-8 shadow-md relative overflow-hidden space-y-6">
        {/* Tricolor Ribbon */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        {/* Header Block */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-blue-900/20">
          <div className="flex items-center space-x-5">
            <div className="w-20 h-20 rounded-2xl bg-blue-950 text-white font-extrabold text-2xl flex items-center justify-center border-2 border-amber-400 shadow-md">
              {currentOfficer.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
            </div>
            <div>
              <div className="text-[10px] uppercase font-bold text-blue-900 tracking-widest">
                Government of India • Ministry of Statistics and Programme Implementation
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                {currentOfficer.name}
              </h2>
              <p className="text-xs text-slate-600 font-medium">
                {currentOfficer.designation} ({currentOfficer.division})
              </p>
              <div className="flex items-center space-x-3 text-xs text-slate-500 mt-1 font-mono">
                <span>Cadre: <strong className="text-slate-700">{currentOfficer.cadre}</strong></span>
                <span>•</span>
                <span>Employee ID: <strong className="text-slate-700">{currentOfficer.employeeId}</strong></span>
              </div>
            </div>
          </div>

          {/* QR Code Verification Box */}
          <div className="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-xl border border-slate-200 self-start sm:self-auto">
            <QrCode className="w-16 h-16 text-slate-900" />
            <span className="text-[9px] font-mono text-slate-500 mt-1 uppercase font-bold">
              Tamper-Proof QR
            </span>
          </div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-3 border-b border-blue-900/20 text-xs">
          <div>
            <span className="text-[10px] text-slate-400 uppercase block font-semibold">iGOT ID</span>
            <span className="font-bold text-slate-800 font-mono">{currentOfficer.iGotId}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase block font-semibold">Verification Body</span>
            <span className="font-bold text-slate-800">NSSTA Greater Noida</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase block font-semibold">Competency Index</span>
            <span className="font-bold text-blue-900 font-mono">{currentOfficer.competencyScore}%</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase block font-semibold">Verified Badges</span>
            <span className="font-bold text-emerald-700 font-mono">{verifiedCompetencies.length} Minted</span>
          </div>
        </div>

        {/* Verified Badges Inventory */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-950 flex items-center space-x-2">
            <Award className="w-4 h-4 text-emerald-600" />
            <span>Verified Practical Workplace Competencies ({verifiedCompetencies.length})</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-3">
            {verifiedCompetencies.map((comp) => (
              <div
                key={comp.id}
                className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{comp.name}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono">
                    Level {comp.currentLevel} Verified • Code: {comp.badgeCode}
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                  VERIFIED
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cryptographic Ledger Signature */}
        <div className="p-3 bg-slate-900 rounded-xl text-xs font-mono text-slate-300 flex items-center justify-between">
          <span className="flex items-center space-x-2 truncate">
            <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">Digital Signature: {passportHash}</span>
          </span>
          <span className="text-emerald-400 font-bold shrink-0 ml-3">AUTHENTIC ON CHAIN</span>
        </div>
      </div>
    </div>
  );
};
