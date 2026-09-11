import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink, 
  BookOpen, 
  TrendingUp, 
  Award,
  Filter,
  ArrowRight,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';
import { OfficerProfile, Competency, CompetencyLevel } from '../types';
import { apiService } from '../services/api';

interface CompetencyGapViewProps {
  officer: OfficerProfile;
  onNavigateToQuiz: (competencyName: string) => void;
  onNavigateToTask: (competencyId: string) => void;
  onUpdateOfficer: (updated: OfficerProfile) => void;
}

export const CompetencyGapView: React.FC<CompetencyGapViewProps> = ({
  officer,
  onNavigateToQuiz,
  onNavigateToTask,
  onUpdateOfficer,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Domain' | 'Functional' | 'Behavioral'>('All');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const filteredCompetencies = officer.competencies.filter(c => 
    selectedCategory === 'All' ? true : c.category === selectedCategory
  );

  // Statistics
  const totalCompetencies = officer.competencies.length;
  const verifiedCompetencies = officer.competencies.filter(c => c.isVerified).length;
  const criticalGaps = officer.competencies.filter(c => c.currentLevel < c.requiredLevel).length;
  const decayRisks = officer.competencies.filter(c => c.decayRisk === 'Critical').length;

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await apiService.analyzeGap({
        officerName: officer.name,
        designation: officer.designation,
        cadre: officer.cadre,
        currentCompetencies: officer.competencies.map(c => ({
          name: c.name,
          category: c.category,
          current: c.currentLevel,
          required: c.requiredLevel,
          verified: c.isVerified,
          daysSincePractice: c.lastPracticedDaysAgo
        })),
        targetRole: officer.cadre === 'SSS' ? 'Senior Statistical Officer / Cadre Inspector' : 'Joint Director'
      });
      setAiAnalysis(res.analysis);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const renderLevelPills = (current: CompetencyLevel, required: CompetencyLevel) => {
    const levels = [
      { num: 1, label: 'L1: Novice' },
      { num: 2, label: 'L2: Practitioner' },
      { num: 3, label: 'L3: Specialist' },
      { num: 4, label: 'L4: Expert' },
    ];

    return (
      <div className="flex items-center space-x-1.5 mt-2">
        {levels.map((lvl) => {
          const isAchieved = current >= lvl.num;
          const isRequiredTarget = required === lvl.num;
          const isGap = current < lvl.num && required >= lvl.num;

          return (
            <div
              key={lvl.num}
              className={`flex-1 py-1.5 px-2 rounded-md text-center text-[11px] font-medium transition-all ${
                isAchieved
                  ? 'bg-blue-900 text-white font-semibold shadow-2xs'
                  : isGap
                  ? 'bg-amber-100 text-amber-900 border border-dashed border-amber-300'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              <div className="flex items-center justify-center space-x-1">
                <span>{lvl.label}</span>
                {isRequiredTarget && current < required && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" title="Required Target" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner / Officer Summary Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 rounded-xl bg-blue-950 text-white font-bold text-lg flex items-center justify-center shadow-inner border border-blue-800">
              {officer.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">{officer.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                  {officer.cadre} Cadre
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                  {officer.employeeId}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-0.5 font-medium">
                {officer.designation} • {officer.division} ({officer.location})
              </p>
              <div className="flex items-center space-x-4 mt-2 text-xs text-slate-500">
                <span>iGOT ID: <strong className="text-slate-700">{officer.iGotId}</strong></span>
                <span>•</span>
                <span>MoSPI Verification Status: <strong className="text-emerald-700 font-semibold">Active Official</strong></span>
              </div>
            </div>
          </div>

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 text-center">
              <span className="text-xs text-slate-500 block font-medium">Competency Index</span>
              <span className="text-xl font-extrabold text-blue-950">{officer.competencyScore}%</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-center">
              <span className="text-xs text-emerald-700 block font-medium">Verified Badges</span>
              <span className="text-xl font-extrabold text-emerald-800">{verifiedCompetencies} / {totalCompetencies}</span>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
              <span className="text-xs text-amber-700 block font-medium">Competency Gaps</span>
              <span className="text-xl font-extrabold text-amber-800">{criticalGaps}</span>
            </div>
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 text-center">
              <span className="text-xs text-rose-700 block font-medium">Decay Alerts</span>
              <span className="text-xl font-extrabold text-rose-800">{decayRisks}</span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Gap Diagnostic Trigger */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-950 rounded-xl p-5 text-white shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h2 className="text-base font-bold tracking-tight">AI Cadre Competency Gap Diagnostics</h2>
            </div>
            <p className="text-xs text-blue-100 max-w-2xl leading-relaxed">
              Powered by the server-side Gemini intelligence engine. Analyzes the officer's operational competency matrix against MoSPI's FRAC standards and recommends verified micro-pathways.
            </p>
          </div>
          <button
            id="run-ai-gap-analysis-btn"
            onClick={handleRunAiAnalysis}
            disabled={isAnalyzing}
            className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-blue-950 rounded-lg font-bold text-xs flex items-center justify-center space-x-2 shadow-md transition-all disabled:opacity-50 shrink-0"
          >
            {isAnalyzing ? (
              <>
                <div className="w-4 h-4 border-2 border-blue-950 border-t-transparent rounded-full animate-spin" />
                <span>Synthesizing Gap Matrix...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-blue-950" />
                <span>Run MoSPI AI Diagnostic</span>
              </>
            )}
          </button>
        </div>

        {/* Display AI Analysis Result if generated */}
        {aiAnalysis && (
          <div className="mt-4 pt-4 border-t border-blue-800/80 space-y-3 bg-blue-950/60 p-4 rounded-lg">
            <div className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p className="text-xs text-blue-50 leading-relaxed font-medium">
                {aiAnalysis.summaryDiagnosis}
              </p>
            </div>

            {/* Critical Gap Tags */}
            {aiAnalysis.criticalGaps && aiAnalysis.criticalGaps.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-2 mt-2">
                {aiAnalysis.criticalGaps.map((gap: any, idx: number) => (
                  <div key={idx} className="bg-blue-900/80 border border-blue-700/60 rounded-md p-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-amber-300">{gap.competency}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold border border-rose-500/30">
                        {gap.gapSeverity} Priority
                      </span>
                    </div>
                    <div className="text-blue-200 text-[11px] mt-1">
                      Current: <strong>Level {gap.currentLevel}</strong> → Required: <strong>Level {gap.targetLevel}</strong>
                    </div>
                    <p className="text-[11px] text-blue-100/80 mt-1">{gap.impact}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Recommended Learning Path */}
            {aiAnalysis.recommendedLearningPath && (
              <div className="mt-3">
                <span className="text-xs font-semibold text-amber-300 flex items-center space-x-1.5 mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Prescribed iGOT & NSSTA Verification Actions:</span>
                </span>
                <div className="grid sm:grid-cols-2 gap-2">
                  {aiAnalysis.recommendedLearningPath.map((item: any, idx: number) => (
                    <div key={idx} className="bg-slate-900/70 border border-slate-700 rounded-md p-2.5 text-xs text-slate-200">
                      <div className="font-medium text-white flex items-center justify-between">
                        <span>{item.courseTitle}</span>
                        <span className="text-[10px] text-amber-400 font-mono">{item.durationHours} hrs</span>
                      </div>
                      <div className="text-[11px] text-blue-300 mt-1">Provider: {item.provider} ({item.format})</div>
                      <div className="text-[11px] text-emerald-300 mt-1 flex items-center space-x-1">
                        <Award className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>Workplace Task: {item.practicalTask}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Main Competency Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div>
            <h2 className="text-base font-bold text-slate-900">Official Statistical Competency Framework (FRAC)</h2>
            <p className="text-xs text-slate-500">Track current status against cadre benchmarks, verify tasks, and access iGOT courses.</p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center space-x-1 p-1 bg-slate-200/70 rounded-lg text-xs self-start sm:self-auto">
            {(['All', 'Domain', 'Functional', 'Behavioral'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-blue-950 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Competencies List */}
        <div className="divide-y divide-slate-100">
          {filteredCompetencies.map((comp) => {
            const hasGap = comp.currentLevel < comp.requiredLevel;

            return (
              <div key={comp.id} className="p-5 hover:bg-slate-50/60 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  {/* Left Details */}
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900">{comp.name}</h3>
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700">
                        {comp.category}
                      </span>
                      {comp.isVerified ? (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          <span>Verified ({comp.badgeCode})</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                          <AlertTriangle className="w-3 h-3 text-amber-600" />
                          <span>Self-Reported (Unverified)</span>
                        </span>
                      )}
                      {comp.decayRisk === 'Critical' && (
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-100 text-rose-800 animate-pulse">
                          Skill Decay Risk
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                      {comp.description}
                    </p>

                    {/* Operational context */}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-slate-500">
                      <span>Operational Frequency: <strong className="text-slate-700">{comp.frequency}</strong></span>
                      <span>•</span>
                      <span>Last Field Application: <strong className="text-slate-700">{comp.lastPracticedDaysAgo} days ago</strong></span>
                      {comp.isVerified && comp.verifiedAt && (
                        <>
                          <span>•</span>
                          <span>Verified on: <strong className="text-slate-700">{comp.verifiedAt}</strong></span>
                        </>
                      )}
                    </div>

                    {/* Level Progress Visualizer */}
                    <div className="pt-2 max-w-xl">
                      <div className="flex items-center justify-between text-[11px] font-medium text-slate-600">
                        <span>Current: <strong className="text-blue-900 font-bold">Level {comp.currentLevel}</strong></span>
                        <span>Cadre Benchmark: <strong className="text-slate-900 font-bold">Level {comp.requiredLevel}</strong></span>
                      </div>
                      {renderLevelPills(comp.currentLevel, comp.requiredLevel)}
                    </div>
                  </div>

                  {/* Right Actions: Quiz, Practical Verification, iGOT */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 lg:w-56 pt-2 lg:pt-0">
                    {/* Practical Workplace Verification */}
                    <button
                      onClick={() => onNavigateToTask(comp.id)}
                      className="w-full px-3 py-2 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-2xs transition-colors"
                    >
                      <Award className="w-3.5 h-3.5" />
                      <span>{comp.isVerified ? 'Re-verify Task' : 'Submit Workplace Task'}</span>
                    </button>

                    {/* Source Grounded Assessment */}
                    <button
                      onClick={() => onNavigateToQuiz(comp.name)}
                      className="w-full px-3 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 shadow-2xs transition-colors"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Take Grounded Quiz</span>
                    </button>

                    {/* iGOT Course Link */}
                    {comp.iGotCourseTitle && (
                      <a
                        href={comp.iGotCourseUrl || 'https://igotkarmayogi.gov.in'}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-[11px] font-medium flex items-center justify-center space-x-1 border border-slate-200 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3 text-slate-500" />
                        <span className="truncate">iGOT Karmayogi Course</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
