import React, { useState } from 'react';
import { 
  Clock, 
  TrendingDown, 
  AlertTriangle, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  RefreshCw,
  Sliders,
  ShieldCheck,
  Calendar
} from 'lucide-react';
import { OfficerProfile, Competency } from '../types';
import { apiService } from '../services/api';

interface SkillDecayTrackerProps {
  officer: OfficerProfile;
  onRefreshCompetency: (competencyName: string) => void;
}

export const SkillDecayTracker: React.FC<SkillDecayTrackerProps> = ({
  officer,
  onRefreshCompetency,
}) => {
  const [selectedCompetency, setSelectedCompetency] = useState<Competency>(officer.competencies[0]);
  const [simulatedDays, setSimulatedDays] = useState<number>(selectedCompetency.lastPracticedDaysAgo);
  const [isPredicting, setIsPredicting] = useState(false);
  const [decayPrediction, setDecayPrediction] = useState<any>(null);

  // Ebbinghaus mathematical model calculation
  const calculateRetention = (days: number, frequency: string) => {
    const freqFactor = frequency === 'Daily' ? 0.95 : frequency === 'Weekly' ? 0.85 : frequency === 'Monthly' ? 0.65 : 0.45;
    return Math.max(20, Math.round(100 * Math.exp(-0.005 * days * (1.1 - freqFactor))));
  };

  const handleSimulateDecay = async (comp: Competency, days: number) => {
    setSelectedCompetency(comp);
    setSimulatedDays(days);
    setIsPredicting(true);

    try {
      const res = await apiService.predictDecay({
        competencyName: comp.name,
        lastVerifiedDaysAgo: days,
        frequencyOfUse: comp.frequency,
        complexityScore: 'High'
      });
      setDecayPrediction(res.decayMetrics);
    } catch (e) {
      console.error(e);
    } finally {
      setIsPredicting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-rose-600" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Skill Decay & Operational Retention Monitor
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Tracks competency half-life using Ebbinghaus decay kinetics tailored for Indian statistical fieldwork. Detects procedural erosion when statutory manuals remain unapplied.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-rose-50 text-rose-800 rounded-full border border-rose-200">
              Ebbinghaus Predictive Curve
            </span>
          </div>
        </div>
      </div>

      {/* Grid of Competencies with Decay Indicators */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {officer.competencies.map((comp) => {
          const retention = calculateRetention(comp.lastPracticedDaysAgo, comp.frequency);
          const isCritical = retention < 60 || comp.decayRisk === 'Critical';
          const isModerate = retention >= 60 && retention < 80;

          return (
            <div
              key={comp.id}
              className={`bg-white rounded-xl border p-5 transition-all flex flex-col justify-between ${
                isCritical
                  ? 'border-rose-300 ring-1 ring-rose-100'
                  : isModerate
                  ? 'border-amber-200'
                  : 'border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {comp.category}
                  </span>
                  {isCritical ? (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-rose-100 text-rose-800 flex items-center space-x-1">
                      <AlertTriangle className="w-3 h-3" />
                      <span>Critical Decay</span>
                    </span>
                  ) : isModerate ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      Moderate Decay
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>Retained</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug line-clamp-2">
                    {comp.name}
                  </h3>
                  <div className="text-[11px] text-slate-500 mt-1 flex items-center space-x-2">
                    <span>Frequency: <strong className="text-slate-700">{comp.frequency}</strong></span>
                    <span>•</span>
                    <span>Last: <strong className="text-slate-700">{comp.lastPracticedDaysAgo}d ago</strong></span>
                  </div>
                </div>

                {/* Visual Decay Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <span className="text-slate-500">Estimated Retention:</span>
                    <span className={`font-bold font-mono ${
                      isCritical ? 'text-rose-700' : isModerate ? 'text-amber-700' : 'text-emerald-700'
                    }`}>
                      {retention}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 rounded-full ${
                        isCritical ? 'bg-rose-500' : isModerate ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${retention}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 mt-2 border-t border-slate-100 flex items-center space-x-2">
                <button
                  onClick={() => handleSimulateDecay(comp, comp.lastPracticedDaysAgo)}
                  className="flex-1 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-lg text-[11px] font-semibold border border-slate-200 transition-colors"
                >
                  Simulate Decay
                </button>
                <button
                  onClick={() => onRefreshCompetency(comp.name)}
                  className="flex-1 px-2.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-[11px] font-semibold transition-colors"
                >
                  Quick Refresher
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Ebbinghaus Half-Life Simulator */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Interactive Cadre Experiment
            </span>
            <h2 className="text-sm font-bold text-slate-900 mt-0.5">
              Ebbinghaus Decay Simulator for: <span className="text-blue-900">{selectedCompetency.name}</span>
            </h2>
          </div>
          <span className="text-xs text-slate-500">
            Selected Competency Operational Frequency: <strong>{selectedCompetency.frequency}</strong>
          </span>
        </div>

        {/* Slider */}
        <div className="space-y-2 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
            <span>Simulated Days of Non-Application:</span>
            <span className="text-blue-950 font-mono text-sm">{simulatedDays} Days</span>
          </div>
          <input
            type="range"
            min="0"
            max="365"
            value={simulatedDays}
            onChange={(e) => {
              const days = Number(e.target.value);
              setSimulatedDays(days);
            }}
            onMouseUp={() => handleSimulateDecay(selectedCompetency, simulatedDays)}
            className="w-full cursor-pointer accent-blue-900"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>0 Days (Immediate)</span>
            <span>90 Days (Quarterly)</span>
            <span>180 Days (Half-Year)</span>
            <span>365 Days (1 Year)</span>
          </div>
        </div>

        {/* Gemini Predictive Insights */}
        {decayPrediction && (
          <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-950 flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Predictive Cadre Assessment</span>
              </span>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-blue-200 text-blue-900">
                Retention: {decayPrediction.retentionRate}% ({decayPrediction.riskCategory})
              </span>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              {decayPrediction.ebbinghausExplanation}
            </p>

            <div className="p-3 bg-white rounded-lg border border-blue-200 text-xs text-blue-900 flex items-center justify-between">
              <div>
                <strong className="block text-[11px] uppercase tracking-wider text-slate-500">Prescribed Cadre Intervention:</strong>
                <span>{decayPrediction.prescribedIntervention}</span>
              </div>
              <button
                onClick={() => onRefreshCompetency(selectedCompetency.name)}
                className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-md text-xs font-semibold shrink-0 ml-3"
              >
                Launch Micro-Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
