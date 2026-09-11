import React, { useState, useEffect } from 'react';
import { 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  ShieldAlert, 
  BookOpen, 
  ArrowRight,
  RotateCcw,
  Award,
  Zap,
  HelpCircle,
  BarChart3,
  Layers,
  Flame
} from 'lucide-react';
import { 
  UserCompetency, 
  Evidence, 
  CompetencyPriority 
} from '../../types';
import { 
  KcipDataService, 
  CompetencyIntelligenceEngine,
  SEED_USER_COMPETENCIES 
} from '../../services/kcipDataService';

interface CompetencyIntelligencePanelProps {
  userId?: string;
  onNavigateToCourses?: (competencyName: string) => void;
  onNavigateToQuiz?: (competencyName: string) => void;
  onNavigateToPracticalTask?: (competencyId: string) => void;
}

export const CompetencyIntelligencePanel: React.FC<CompetencyIntelligencePanelProps> = ({
  userId = 'user-anjali-sharma',
  onNavigateToCourses,
  onNavigateToQuiz,
  onNavigateToPracticalTask,
}) => {
  const [competencies, setCompetencies] = useState<UserCompetency[]>(SEED_USER_COMPETENCIES);
  const [selectedCompId, setSelectedCompId] = useState<string>('comp-data-quality');
  const [evidenceList, setEvidenceList] = useState<Evidence[]>([]);
  const [loading, setLoading] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [simulationMessage, setSimulationMessage] = useState<string | null>(null);

  // Load latest data from Firestore / Local Storage
  const loadData = async () => {
    setLoading(true);
    try {
      await KcipDataService.initializeData(userId);
      const userComps = await KcipDataService.getUserCompetencies(userId);
      setCompetencies(userComps);
      const ev = await KcipDataService.getEvidence(selectedCompId, userId);
      setEvidenceList(ev);
    } catch (e) {
      console.warn('Error loading competencies:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [userId]);

  useEffect(() => {
    KcipDataService.getEvidence(selectedCompId, userId).then(setEvidenceList);
  }, [selectedCompId, userId]);

  // Selected competency record
  const currentComp = competencies.find((c) => c.competencyId === selectedCompId) || competencies[0];

  // Recalculated metrics via Intelligence Engine
  const overallScore = CompetencyIntelligenceEngine.calculateOverallScore(competencies);
  const criticalCount = competencies.filter((c) => c.priority === 'Critical').length;
  const highCount = competencies.filter((c) => c.priority === 'High').length;

  // Handle simulation of assessment to test dynamic auto-update
  const handleSimulateAssessment = async (score: number) => {
    setSimulating(true);
    setSimulationMessage(null);
    try {
      const res = await KcipDataService.recordAssessmentResult(
        userId,
        currentComp.competencyId,
        score,
        'Quiz',
        'Grounded MoSPI Data Quality Assessment'
      );
      // Reload updated records
      const updatedList = await KcipDataService.getUserCompetencies(userId);
      setCompetencies(updatedList);
      const updatedEv = await KcipDataService.getEvidence(currentComp.competencyId, userId);
      setEvidenceList(updatedEv);

      setSimulationMessage(
        `Assessment logged (${score}%). Current level upgraded from ${currentComp.currentLevel}/5.0 to ${res.updatedCompetency.currentLevel}/5.0. New gap: ${res.updatedCompetency.gap} (${res.updatedCompetency.priority} priority). Overall score: ${res.newOverallScore}%.`
      );
    } catch (e) {
      console.error(e);
    } finally {
      setSimulating(false);
    }
  };

  const getPriorityBadgeClass = (priority: CompetencyPriority) => {
    switch (priority) {
      case 'Critical':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      case 'High':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'Medium':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Low':
        return 'bg-slate-100 text-slate-700 border-slate-300';
      default:
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    }
  };

  const getDecayBadgeClass = (risk: string) => {
    switch (risk) {
      case 'Critical':
      case 'High':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      case 'Moderate':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Intelligence Engine & Overall Score */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-1">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 font-mono flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>K-CIP COMPETENCY INTELLIGENCE ENGINE</span>
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded border border-slate-700 font-semibold">
                Prototype Data
              </span>
              <span className="text-[10px] bg-emerald-950 text-emerald-300 font-mono px-2 py-0.5 rounded border border-emerald-800 font-semibold">
                AI Evaluation Prototype
              </span>
              <span className="text-xs text-slate-300">
                MoSPI FRAC Framework • Dynamic Mathematical Gap Derivation
              </span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight">
              Anjali Sharma — Competency Gap Intelligence
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Dynamically computes <span className="font-mono text-amber-300">gap = requiredLevel - currentLevel</span> with calibrated priority thresholds (Critical: &ge;1.5, High: &ge;1.0, Medium: &ge;0.5, Low: &gt;0, None: &le;0). Updates automatically across assessment results.
            </p>
          </div>

          {/* Overall Competency Score Metric */}
          <div className="flex items-center space-x-4 bg-white/10 backdrop-blur-xs p-4 rounded-xl border border-white/10 shrink-0">
            <div className="text-right">
              <span className="text-[10px] text-slate-300 uppercase block font-semibold tracking-wider">
                Overall Competency Score
              </span>
              <div className="flex items-baseline space-x-1 justify-end">
                <span className="text-3xl font-extrabold text-amber-300 font-mono">
                  {overallScore}%
                </span>
              </div>
              <span className="text-[10px] text-slate-400 block font-mono">
                &Sigma;Current / &Sigma;Required
              </span>
            </div>

            <div className="border-l border-white/20 pl-4 space-y-1 text-left">
              <div className="text-[10px] text-rose-300 flex items-center space-x-1 font-semibold">
                <AlertTriangle className="w-3 h-3" />
                <span>{criticalCount} Critical Gaps</span>
              </div>
              <div className="text-[10px] text-amber-300 flex items-center space-x-1 font-semibold">
                <Clock className="w-3 h-3" />
                <span>{highCount} High Priority</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Feedback Alert if triggered */}
      {simulationMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-start space-x-3 shadow-2xs transition-all">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
          <div className="flex-1">
            <strong className="font-bold">Dynamic Engine Recalculation Complete:</strong> {simulationMessage}
          </div>
        </div>
      )}

      {/* Competency Selection Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-200">
        {competencies.map((c) => {
          const isSelected = c.competencyId === selectedCompId;
          const isDataQuality = c.competencyId === 'comp-data-quality';
          const name = isDataQuality ? 'Data Quality' : c.competencyId.replace('comp-', '').replace('-', ' ').toUpperCase();

          return (
            <button
              key={c.id}
              onClick={() => setSelectedCompId(c.competencyId)}
              className={`px-3 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center space-x-2 cursor-pointer ${
                isSelected
                  ? 'bg-blue-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{name}</span>
              <span
                className={`text-[9px] px-1.5 py-0.2 rounded font-mono ${
                  c.priority === 'Critical'
                    ? isSelected ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-800'
                    : c.priority === 'High'
                    ? isSelected ? 'bg-amber-400 text-blue-950' : 'bg-amber-100 text-amber-900'
                    : isSelected ? 'bg-blue-800 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                &Delta;{c.gap.toFixed(1)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Focus Card: Competency Deep Dive & "Why is this a gap?" Panel */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Competency Score Card & "Why is this a gap?" */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Primary Competency Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Domain / Statistical Rigor
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${getPriorityBadgeClass(currentComp.priority)}`}>
                    {currentComp.priority} Priority Gap
                  </span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded border ${getDecayBadgeClass(currentComp.decayRisk)}`}>
                    {currentComp.decayRisk} Decay Risk
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-2">
                  {currentComp.competencyId === 'comp-data-quality' ? 'Data Quality' : currentComp.competencyId}
                </h3>
              </div>

              {/* Simulation Action Button */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleSimulateAssessment(85)}
                  disabled={simulating}
                  className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition-colors cursor-pointer"
                  title="Simulate score update to test dynamic engine recalculation"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>{simulating ? 'Calculating...' : 'Simulate Quiz (+0.4 Level)'}</span>
                </button>
              </div>
            </div>

            {/* Exact Required Spec Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-slate-50/80 rounded-xl border border-slate-200/80">
              <div className="space-y-1">
                <span className="text-[11px] text-slate-500 uppercase block font-semibold">
                  Required Level
                </span>
                <span className="text-lg font-extrabold text-slate-900 font-mono">
                  {currentComp.requiredLevel.toFixed(1)} / 5.0
                </span>
                <span className="text-[10px] text-slate-400 block">Cadre Target</span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] text-slate-500 uppercase block font-semibold">
                  Current Level
                </span>
                <span className="text-lg font-extrabold text-blue-900 font-mono">
                  {currentComp.currentLevel.toFixed(1)} / 5.0
                </span>
                <span className="text-[10px] text-blue-600 block font-semibold">
                  {Math.round((currentComp.currentLevel / currentComp.requiredLevel) * 100)}% Met
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] text-slate-500 uppercase block font-semibold">
                  Calculated Gap
                </span>
                <span className="text-lg font-extrabold text-rose-600 font-mono">
                  {currentComp.gap.toFixed(1)}
                </span>
                <span className="text-[10px] text-rose-600 block font-semibold">
                  {currentComp.priority} Deficit
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] text-slate-500 uppercase block font-semibold">
                  Evidence Confidence
                </span>
                <span className="text-lg font-extrabold text-emerald-700 font-mono">
                  {currentComp.confidence}%
                </span>
                <span className="text-[10px] text-slate-400 block">Calibrated</span>
              </div>
            </div>

            {/* Level Comparison Visual Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-600">
                <span>Progress to Cadre Benchmark (5.0 Scale)</span>
                <span className="font-mono">
                  Level {currentComp.currentLevel.toFixed(1)} &rarr; Target Level {currentComp.requiredLevel.toFixed(1)}
                </span>
              </div>
              <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden flex">
                <div 
                  className="bg-blue-900 h-full rounded-l-full transition-all duration-500" 
                  style={{ width: `${(currentComp.currentLevel / 5.0) * 100}%` }}
                ></div>
                <div 
                  className="bg-rose-400/80 h-full transition-all duration-500 relative" 
                  style={{ width: `${(currentComp.gap / 5.0) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 pt-0.5">
                <span>L0 (Unverified)</span>
                <span>L1 (Beginner)</span>
                <span>L2 (Intermediate)</span>
                <span>L3 (Advanced)</span>
                <span>L4 (Expert)</span>
                <span>L5 (Cadre Master)</span>
              </div>
            </div>
          </div>

          {/* "Why is this a gap?" Intelligence Panel */}
          <div className="bg-white rounded-xl border-2 border-rose-200/80 p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-rose-100 pb-3">
              <div className="flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-rose-600" />
                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                  "Why is this a gap?" — Multi-Source Forensic Attribution
                </h4>
              </div>
              <span className="text-[11px] font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                K-CIP Diagnostics v2.4
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              K-CIP's algorithmic intelligence explains why this competency deficit exists based on weighted triangulation between statutory diagnostic assessments, quarterly quizzes, workplace scrutiny audits, and recency decay.
            </p>

            {/* Detailed Attribution Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              
              {/* Metric 1: Diagnostic assessment score */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Diagnostic Assessment Score</span>
                  <span className="text-xs font-extrabold font-mono text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                    {currentComp.diagnosticScore ?? 44}%
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Sub-benchmark scoring in annual MoSPI Scrutiny Diagnostic. Outlier boundaries and automated validation rules flagged.
                </p>
              </div>

              {/* Metric 2: Previous quiz score */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Previous Quiz Score</span>
                  <span className="text-xs font-extrabold font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                    {currentComp.previousQuizScore ?? 52}%
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Partial compliance on PLFS Quarterly Microdata Validation Quiz. Household expenditure cross-tabulation omissions.
                </p>
              </div>

              {/* Metric 3: Practical task score */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Practical Task Score</span>
                  <span className="text-xs font-extrabold font-mono text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
                    {currentComp.practicalTaskScore ?? 48}%
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Evaluated on 50-Household Scrutiny Log. Contradictions between weekly activity status and informal wage declarations were missed.
                </p>
              </div>

              {/* Metric 4: Department priority */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Department Priority</span>
                  <span className="text-xs font-extrabold font-mono text-blue-900 bg-blue-50 px-2 py-0.5 rounded">
                    {currentComp.departmentPriority ?? 'High'} Priority
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  National Sample Survey Office (NSSO) and National Data Warehouse 2026 flagship mandate.
                </p>
              </div>

              {/* Metric 5: Last demonstrated date */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Last Demonstrated Date</span>
                  <span className="text-xs font-extrabold font-mono text-slate-800">
                    {currentComp.lastDemonstrated}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Exceeds standard 90-day procedural half-life threshold. Ebbinghaus forgetting curve models 48% degradation.
                </p>
              </div>

              {/* Metric 6: Evidence confidence */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 font-semibold uppercase">Evidence Confidence</span>
                  <span className="text-xs font-extrabold font-mono text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    {currentComp.confidence}% Calibrated
                  </span>
                </div>
                <p className="text-[11px] text-slate-600">
                  Derived from 3 distinct multi-source artifacts (diagnostic, quiz, field verification audit).
                </p>
              </div>
            </div>

            {/* Metric 7: Missing relevant training callout */}
            <div className="p-4 bg-amber-50/80 rounded-xl border border-amber-200 space-y-2">
              <div className="flex items-center space-x-2 text-amber-900 font-bold text-xs">
                <BookOpen className="w-4 h-4 text-amber-700" />
                <span>Missing Relevant Training Identified:</span>
              </div>
              <p className="text-xs text-amber-800 font-medium">
                {currentComp.missingTraining || 'Data Quality Frameworks (iGOT) & Advanced Data Quality Management (NSSTA/TPAC)'}
              </p>
              <div className="pt-1 flex items-center space-x-3">
                <button
                  onClick={() => onNavigateToCourses?.('Data Quality')}
                  className="text-xs text-blue-900 hover:text-blue-950 font-bold flex items-center space-x-1 cursor-pointer"
                >
                  <span>View Recommended Course Pathways</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: Evidence Trail & Prescribed Fast-Track Actions */}
        <div className="space-y-6">
          {/* Quick Actions Card */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-xl p-5 text-white shadow-xs space-y-4">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h4 className="text-sm font-bold">Fast-Track Gap Remediation</h4>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              Closing the <span className="text-amber-300 font-bold">{currentComp.gap.toFixed(1)} gap</span> qualifies {currentComp.competencyId === 'comp-data-quality' ? 'Data Quality' : currentComp.competencyId} for verified digital badge issuance.
            </p>

            <div className="space-y-2">
              <button
                onClick={() => onNavigateToQuiz?.('Data Quality')}
                className="w-full py-2.5 bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs rounded-lg shadow-sm transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Generate Grounded RAG Quiz</span>
              </button>

              <button
                onClick={() => onNavigateToPracticalTask?.(currentComp.competencyId)}
                className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-lg border border-white/20 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Submit Practical Scrutiny Task</span>
              </button>
            </div>
          </div>

          {/* Triangulated Evidence Records */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wide">
                Triangulated Evidence Records ({evidenceList.length})
              </h4>
              <span className="text-[10px] text-slate-400 font-mono">Firestore Synced</span>
            </div>

            <div className="space-y-3">
              {evidenceList.map((ev) => (
                <div key={ev.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 text-[11px]">{ev.sourceName}</span>
                    <span className="font-mono text-blue-900 font-extrabold">{ev.score}%</span>
                  </div>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-500">
                    <span className="px-1.5 py-0.2 rounded bg-slate-200 font-semibold">{ev.sourceType}</span>
                    <span>{ev.date}</span>
                    <span className="text-emerald-700 font-semibold">&bull; {ev.confidence}% conf.</span>
                  </div>
                  <p className="text-[11px] text-slate-600 pt-0.5 leading-snug">
                    {ev.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Priority Rules Reference Box */}
          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 text-xs space-y-2 text-slate-600">
            <div className="font-bold text-slate-800 flex items-center space-x-1.5">
              <Layers className="w-3.5 h-3.5 text-blue-900" />
              <span>MoSPI Priority Threshold Rules:</span>
            </div>
            <ul className="space-y-1 text-[11px] font-mono">
              <li>&bull; Gap &ge; 1.5 &rarr; <span className="text-rose-700 font-bold">Critical</span></li>
              <li>&bull; Gap &ge; 1.0 &rarr; <span className="text-amber-700 font-bold">High</span></li>
              <li>&bull; Gap &ge; 0.5 &rarr; <span className="text-blue-700 font-bold">Medium</span></li>
              <li>&bull; Gap &gt; 0 &rarr; <span className="text-slate-700 font-bold">Low</span></li>
              <li>&bull; Gap &le; 0 &rarr; <span className="text-emerald-700 font-bold">None (Mastered)</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
