import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  Sparkles, 
  Award, 
  ShieldAlert, 
  BookOpen, 
  FileCheck, 
  CheckCircle2, 
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Flag
} from 'lucide-react';

interface DemoStep {
  id: number;
  label: string;
  path: string;
  matchPaths: string[];
  description: string;
  badgeText: string;
}

const DEMO_STEPS: DemoStep[] = [
  {
    id: 1,
    label: 'Skill Gap',
    path: '/skill-gaps',
    matchPaths: ['/skill-gaps'],
    description: 'Anjali Sharma (SSO, NSSO) Data Quality critical gap (L2.1 vs L4.0) with multi-source evidence',
    badgeText: 'Stage 1 • Deficit',
  },
  {
    id: 2,
    label: 'Recommendation',
    path: '/recommendations',
    matchPaths: ['/recommendations', '/courses'],
    description: 'Personalized course fit with explicit "Why this recommendation?" algorithmic justification',
    badgeText: 'Stage 2 • iGOT Fit',
  },
  {
    id: 3,
    label: 'Quiz',
    path: '/quiz-generator',
    matchPaths: ['/quiz-generator', '/quiz-attempt', '/quiz-result'],
    description: 'Source-grounded examination anchored to MoSPI Field Scrutiny manual with exact citations',
    badgeText: 'Stage 3 • Knowledge',
  },
  {
    id: 4,
    label: 'Practical Task',
    path: '/practical-task',
    matchPaths: ['/practical-task'],
    description: 'Workplace scrutiny on authentic agricultural microdata batch with CAPI discrepancy audit',
    badgeText: 'Stage 4 • Application',
  },
  {
    id: 5,
    label: 'Evaluation',
    path: '/practical-evaluation',
    matchPaths: ['/practical-evaluation'],
    description: 'Transparent 5-point evaluation rubric breakdown & AI scoring analysis',
    badgeText: 'Stage 5 • Assessment',
  },
  {
    id: 6,
    label: 'Verified Competency',
    path: '/competency-updated',
    matchPaths: ['/competency-updated'],
    description: 'Before-and-after improvement (L2.1 → L3.2), digital badge issuance & signed audit record',
    badgeText: 'Stage 6 • Mastery',
  },
];

export const SihDemoJourneyBanner: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(true);

  // Find active step index
  const activeStepIndex = DEMO_STEPS.findIndex((step) =>
    step.matchPaths.some((p) => location.pathname.startsWith(p))
  );

  const currentStep = activeStepIndex !== -1 ? DEMO_STEPS[activeStepIndex] : null;
  const nextStep = activeStepIndex !== -1 && activeStepIndex < DEMO_STEPS.length - 1
    ? DEMO_STEPS[activeStepIndex + 1]
    : null;

  return (
    <div className="bg-slate-900 border-b border-slate-800 text-white shadow-md relative z-20">
      {/* Tricolor top indicator */}
      <div className="h-0.5 bg-gradient-to-r from-amber-500 via-white to-emerald-600 w-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        {/* Top bar: SIH badge + disclaimer pills + expand toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 font-bold text-[11px] shadow-xs">
              <Flag className="w-3 h-3 text-blue-900" />
              <span>SIH 2026 Presentation Demo</span>
            </span>

            <span className="hidden sm:inline-block text-slate-400 text-[11px]">
              MoSPI • Mission Karmayogi Competency Engine (Problem: SIH26101)
            </span>

            {/* Required Small Visible Labels */}
            <div className="flex items-center space-x-1.5 pl-1">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-blue-950/80 text-blue-300 border border-blue-800">
                Prototype Data
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-indigo-950/80 text-indigo-300 border border-indigo-800">
                iGOT Integration Simulation
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-800">
                AI Evaluation Prototype
              </span>
            </div>
          </div>

          {/* Quick controls: Next step button & collapse */}
          <div className="flex items-center space-x-2">
            {nextStep && (
              <button
                onClick={() => navigate(nextStep.path)}
                className="px-2.5 py-1 rounded-md bg-amber-400 hover:bg-amber-300 text-blue-950 text-xs font-bold flex items-center space-x-1 transition-colors cursor-pointer shadow-xs"
                title={`Advance demo to ${nextStep.label}`}
              >
                <span>Next Step: {nextStep.label}</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}

            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 text-xs transition-colors cursor-pointer"
              aria-label="Toggle Demo Stepper"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Collapsible Stepper Bar */}
        {isExpanded && (
          <div className="pt-2 pb-1 border-t border-slate-800/80 mt-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {DEMO_STEPS.map((step, idx) => {
                const isActive = activeStepIndex === idx;
                const isPast = activeStepIndex > idx;

                return (
                  <button
                    key={step.id}
                    onClick={() => navigate(step.path)}
                    className={`text-left p-2 rounded-lg border transition-all cursor-pointer relative group ${
                      isActive
                        ? 'bg-blue-950 border-amber-400 shadow-xs ring-1 ring-amber-400/50'
                        : isPast
                        ? 'bg-slate-800/60 border-emerald-500/40 hover:bg-slate-800'
                        : 'bg-slate-800/30 border-slate-800 hover:bg-slate-800/80 text-slate-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex items-center space-x-1.5">
                        <span
                          className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center font-mono ${
                            isActive
                              ? 'bg-amber-400 text-blue-950'
                              : isPast
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {isPast ? '✓' : step.id}
                        </span>
                        <span
                          className={`text-xs font-bold truncate ${
                            isActive ? 'text-amber-300' : isPast ? 'text-emerald-300' : 'text-slate-300'
                          }`}
                        >
                          {step.label}
                        </span>
                      </span>

                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                      )}
                    </div>

                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-1 group-hover:text-slate-300 transition-colors">
                      {step.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Currently Active Journey Stage Indicator */}
            {currentStep && (
              <div className="mt-2 px-3 py-1.5 rounded-md bg-blue-950/70 border border-blue-900/80 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2 text-slate-300">
                  <span className="text-amber-400 font-bold">Step {currentStep.id} of 6:</span>
                  <span className="font-semibold text-white">{currentStep.label}</span>
                  <span className="hidden md:inline text-slate-400">&mdash; {currentStep.description}</span>
                </div>
                <span className="text-[11px] font-mono text-emerald-400 font-medium">
                  {currentStep.badgeText}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
