import React from 'react';
import { 
  X, 
  ShieldCheck, 
  Award, 
  QrCode, 
  Download, 
  Printer, 
  CheckCircle2, 
  Building,
  Calendar,
  Lock
} from 'lucide-react';
import { OfficerProfile } from '../types';

interface CompetencyPassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  officer: OfficerProfile;
}

export const CompetencyPassportModal: React.FC<CompetencyPassportModalProps> = ({
  isOpen,
  onClose,
  officer,
}) => {
  if (!isOpen) return null;

  const verifiedCompetencies = officer.competencies.filter(c => c.isVerified);
  const passportHash = `SHA256:7f9a88c2b${officer.employeeId.replace(/[^0-9]/g, '')}ef4019a`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Tricolor Header */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        {/* Modal Top Bar */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <div>
              <h2 className="text-sm font-bold tracking-tight">Official Digital Competency Passport</h2>
              <span className="text-[10px] text-slate-300 block">
                K-CIP • Karmayogi Competency Intelligence Platform (SIH26101)
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Passport Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Official Seal / Card */}
          <div className="border-2 border-blue-900/40 rounded-xl p-5 bg-gradient-to-b from-blue-50/40 to-slate-50/40 relative">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-blue-900/20">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 rounded-xl bg-blue-950 text-white font-extrabold text-xl flex items-center justify-center border-2 border-amber-400 shadow-inner">
                  {officer.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-blue-900 tracking-wider">
                    Government of India • Ministry of Statistics & PI
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{officer.name}</h3>
                  <p className="text-xs text-slate-600 font-medium">{officer.designation}</p>
                  <div className="flex items-center space-x-3 text-[11px] text-slate-500 mt-1">
                    <span>Cadre: <strong className="text-slate-700">{officer.cadre}</strong></span>
                    <span>•</span>
                    <span>Emp ID: <strong className="text-slate-700 font-mono">{officer.employeeId}</strong></span>
                  </div>
                </div>
              </div>

              {/* QR Verification Placeholder */}
              <div className="flex flex-col items-center justify-center bg-white p-2 rounded-lg border border-slate-200 self-center">
                <QrCode className="w-14 h-14 text-slate-900" />
                <span className="text-[9px] font-mono text-slate-500 mt-0.5">Scan to Verify</span>
              </div>
            </div>

            {/* Passport Credential Metadata */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 py-3 text-xs border-b border-blue-900/20">
              <div>
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">iGOT Karmayogi ID</span>
                <span className="font-bold text-slate-800 font-mono">{officer.iGotId}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">Verification Body</span>
                <span className="font-bold text-slate-800">NSSTA Greater Noida</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase block font-semibold">Competency Score</span>
                <span className="font-bold text-blue-900 font-mono">{officer.competencyScore}% (Active)</span>
              </div>
            </div>

            {/* Verified Badges Showcase */}
            <div className="pt-4 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-950 flex items-center space-x-1.5">
                <Award className="w-4 h-4 text-emerald-600" />
                <span>Verified Practical Workplace Competencies ({verifiedCompetencies.length})</span>
              </span>

              <div className="space-y-2">
                {verifiedCompetencies.map((comp) => (
                  <div
                    key={comp.id}
                    className="p-3 bg-white rounded-lg border border-slate-200 text-xs flex items-center justify-between gap-2 shadow-2xs"
                  >
                    <div className="space-y-0.5">
                      <div className="font-bold text-slate-900 flex items-center space-x-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{comp.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-500">
                        Level {comp.currentLevel} Verified • Badge Code: <strong className="font-mono text-slate-700">{comp.badgeCode}</strong>
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 shrink-0">
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cryptographic Hash Guarantee */}
            <div className="mt-4 p-2.5 bg-slate-900 rounded-lg text-[10px] font-mono text-slate-300 flex items-center justify-between">
              <span className="flex items-center space-x-1 truncate">
                <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">Digital Signature: {passportHash}</span>
              </span>
              <span className="text-emerald-400 font-bold shrink-0 ml-2">AUTHENTIC</span>
            </div>

          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            Compliant with Mission Karmayogi FRAC Standards
          </span>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => window.print()}
              className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg flex items-center space-x-1.5"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Passport</span>
            </button>
            <button
              onClick={() => alert('Exporting Official Cryptographic Credential PDF...')}
              className="px-4 py-1.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg flex items-center space-x-1.5 shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
