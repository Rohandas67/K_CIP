import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  LayoutDashboard,
  Copy,
  Check,
  TrendingUp,
  FileCheck2,
  Calendar,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { OfficerProfile } from '../../types';
import { Button } from '../../components/common/Button';

interface CompetencyUpdatedPageProps {
  currentOfficer: OfficerProfile;
}

export const CompetencyUpdatedPage: React.FC<CompetencyUpdatedPageProps> = ({ currentOfficer }) => {
  const navigate = useNavigate();
  const [copied, setCopied] = React.useState(false);

  const rawElevation = sessionStorage.getItem('kcip_last_elevation');
  let elevationData = {
    taskTitle: 'Data Quality',
    previousLevel: 2.1,
    newLevel: 3.2,
    improvement: 1.1,
    previousGap: 1.9,
    newGap: 0.8,
    requiredLevel: 4.0,
    newConfidence: 96,
    quizScore: 72,
    practicalScore: 82,
    evidenceUsed: 'Source-grounded quiz (72%) + Practical agricultural scrutiny task (82%)',
    badgeCode: 'KCIP-DQ-V3-2026',
    timestamp: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    hash: 'SHA256:7f9a88c2b5419ef4019a33bc21e427ae',
    timelineMessage: 'Data Quality competency improved after source-grounded quiz and practical workplace evaluation.'
  };

  if (rawElevation) {
    try {
      const parsed = JSON.parse(rawElevation);
      elevationData = {
        ...elevationData,
        taskTitle: parsed.task?.competencyName || parsed.competencyName || elevationData.taskTitle,
        previousLevel: parsed.previousLevel ?? (parsed.oldLevel ?? 2.1),
        newLevel: parsed.newLevel ?? (parsed.task?.targetLevel ?? 3.2),
        improvement: parsed.improvement ?? 1.1,
        previousGap: parsed.previousGap ?? 1.9,
        newGap: parsed.newGap ?? 0.8,
        newConfidence: parsed.newConfidence ?? 96,
        quizScore: parsed.quizScore ?? 72,
        practicalScore: parsed.practicalScore ?? 82,
        evidenceUsed: parsed.evidenceUsed || elevationData.evidenceUsed,
        badgeCode: parsed.evaluation?.badgeAwarded?.code || parsed.badgeCode || elevationData.badgeCode,
        timestamp: parsed.evaluation?.badgeAwarded?.verifiedAt || elevationData.timestamp,
        timelineMessage: parsed.timelineMessage || elevationData.timelineMessage
      };
    } catch {}
  }

  useEffect(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  }, []);

  const handleCopyBadge = () => {
    navigator.clipboard.writeText(elevationData.badgeCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-4">
      {/* High-Impact Credential Verification Card */}
      <div className="bg-white rounded-2xl border-2 border-emerald-500/40 p-6 sm:p-8 shadow-xl relative overflow-hidden space-y-6 text-center">
        {/* Tricolor Ribbon on top */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        {/* Central Badge Icon */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-600 to-blue-900 mx-auto flex items-center justify-center text-white shadow-lg border-2 border-amber-400 mt-2">
          <Award className="w-10 h-10 text-amber-300" />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" />
              <span>STATUTORY COMPETENCY ELEVATED</span>
            </div>
            <span className="text-[10px] bg-slate-100 text-slate-700 font-mono px-2 py-0.5 rounded border border-slate-200 font-semibold">
              Prototype Data
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-800 font-mono px-2 py-0.5 rounded border border-emerald-200 font-semibold">
              AI Evaluation Prototype
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Competency Profile Successfully Updated
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
            Congratulations, <strong>{currentOfficer.name}</strong> ({currentOfficer.designation}). Your demonstrated mastery in both Grounded Procedural Examination and Workplace Task Scrutiny has elevated your official record.
          </p>
        </div>

        {/* Visual Before-and-After Comparison Dashboard */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 text-left space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5 text-emerald-700" />
              <h2 className="text-sm font-bold text-slate-900">
                Visual Before & After Elevation Analysis: <span className="text-blue-900">{elevationData.taskTitle}</span>
              </h2>
            </div>
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
              Verified Improvement: +{elevationData.improvement}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Before Learning Card */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Before Learning
                </span>
                <span className="text-xs bg-amber-50 text-amber-800 font-semibold px-2 py-0.5 rounded border border-amber-200">
                  Sub-Optimal Baseline
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 block">Competency Level</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-extrabold text-slate-700 font-mono">
                    {elevationData.previousLevel}
                  </span>
                  <span className="text-sm font-semibold text-slate-400">/ 5.0</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Competency Gap:</span>
                  <span className="font-bold text-rose-600">{elevationData.previousGap} (High Risk)</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Confidence Score:</span>
                  <span className="font-mono text-slate-700">74%</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Initial Diagnostic:</span>
                  <span className="font-mono text-slate-700">56%</span>
                </div>
              </div>
            </div>

            {/* After Learning Card */}
            <div className="bg-emerald-50/50 p-4 rounded-xl border-2 border-emerald-500/50 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>After Learning (Current)</span>
                </span>
                <span className="text-xs bg-emerald-600 text-white font-bold px-2 py-0.5 rounded shadow-2xs">
                  Operational Level 3
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-emerald-900 font-medium block">New Competency Level</span>
                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-extrabold text-emerald-700 font-mono">
                    {elevationData.newLevel}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600">/ 5.0</span>
                  <span className="text-xs font-bold text-emerald-700 ml-2 bg-emerald-100 px-2 py-0.5 rounded-full">
                    +{elevationData.improvement} Elev.
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2 border-t border-emerald-100 text-xs">
                <div className="flex justify-between text-slate-700">
                  <span>Updated Gap:</span>
                  <span className="font-bold text-emerald-700">
                    {elevationData.newGap} (Medium / Stabilized)
                  </span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>New Confidence:</span>
                  <span className="font-mono font-bold text-emerald-800">{elevationData.newConfidence}%</span>
                </div>
                <div className="flex justify-between text-slate-700">
                  <span>Evidence Multiplier:</span>
                  <span className="font-semibold text-blue-900">Dual Assessed (Quiz + Task)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Evidence and Demonstration Details */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
            <div className="flex items-center space-x-2 text-slate-800 font-bold">
              <FileCheck2 className="w-4 h-4 text-blue-900" />
              <span>Evidence Used for Competency Re-evaluation:</span>
            </div>
            <p className="text-slate-700 leading-relaxed pl-6">
              {elevationData.evidenceUsed}
            </p>
            <div className="flex items-center space-x-4 pl-6 text-slate-500 pt-1 text-[11px]">
              <span className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Date of Latest Demonstration: <strong>{elevationData.timestamp} (Today)</strong></span>
              </span>
              <span>Status: <strong className="text-emerald-700">Synchronized with State Registry</strong></span>
            </div>
          </div>

          {/* Official Audit Timeline Entry */}
          <div className="p-3.5 bg-blue-50/80 rounded-xl border border-blue-200 text-xs space-y-1 text-blue-950">
            <div className="flex items-center space-x-1.5 font-bold">
              <Clock className="w-4 h-4 text-blue-900" />
              <span>New Career Timeline Entry Appended:</span>
            </div>
            <p className="italic pl-5.5 font-medium text-slate-800">
              "{elevationData.timelineMessage}"
            </p>
          </div>
        </div>

        {/* Official Credential Ledger Details */}
        <div className="bg-slate-900 text-white rounded-xl p-5 text-left space-y-3 font-mono text-xs">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Target Competency:</span>
            <span className="text-amber-300 font-bold truncate max-w-xs">{elevationData.taskTitle}</span>
          </div>

          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Official Badge Code:</span>
            <div className="flex items-center space-x-2">
              <span className="text-emerald-400 font-bold">{elevationData.badgeCode}</span>
              <button
                onClick={handleCopyBadge}
                className="text-slate-400 hover:text-white cursor-pointer"
                title="Copy Code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-slate-400">Verifying Authority:</span>
            <span className="text-slate-200">NSSTA Academic Directorate & MoSPI SSS Cadre Engine</span>
          </div>

          <div className="flex items-center justify-between pt-1">
            <span className="text-slate-400">Tamper-Proof Ledger Hash:</span>
            <span className="text-[10px] text-slate-400 truncate max-w-[200px]">{elevationData.hash}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/dashboard')}
            className="w-full sm:w-auto bg-blue-900 hover:bg-blue-800 text-white font-bold shadow-sm"
          >
            <LayoutDashboard className="w-4 h-4 mr-1.5 text-amber-300" />
            <span>View Updated Dashboard</span>
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/skill-gaps')}
            className="w-full sm:w-auto text-slate-700 border-slate-300 hover:bg-slate-50"
          >
            <TrendingUp className="w-4 h-4 mr-1.5 text-emerald-600" />
            <span>View Updated Skill Gaps</span>
          </Button>

          <Button
            variant="outline"
            size="md"
            onClick={() => navigate('/passport')}
            className="w-full sm:w-auto text-slate-700 border-slate-300 hover:bg-slate-50"
          >
            <ShieldCheck className="w-4 h-4 mr-1.5 text-blue-900" />
            <span>Digital Passport</span>
          </Button>
        </div>
      </div>
    </div>
  );
};
