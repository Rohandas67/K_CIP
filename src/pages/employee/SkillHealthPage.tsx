import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, 
  AlertTriangle, 
  TrendingDown, 
  CheckCircle2, 
  RotateCcw, 
  BookOpen, 
  Award, 
  Sparkles, 
  ShieldAlert,
  ArrowRight,
  Compass,
  Calendar,
  Layers,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Info
} from 'lucide-react';
import { OfficerProfile, FutureSkill } from '../../types';
import { Card, MetricCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { DecayCurveChart } from '../../components/common/Charts';
import { futureSkillsData } from '../../data/mockData';
import { CompetencyIntelligenceEngine } from '../../services/kcipDataService';

interface SkillHealthPageProps {
  currentOfficer: OfficerProfile;
}

export const SkillHealthPage: React.FC<SkillHealthPageProps> = ({ currentOfficer }) => {
  const navigate = useNavigate();

  // Active view tab: "health" or "future"
  const [activeTab, setActiveTab] = useState<'health' | 'future'>('health');
  const [selectedCompId, setSelectedCompId] = useState<string>(
    currentOfficer.competencies[0]?.id || ''
  );
  const [simulatedDays, setSimulatedDays] = useState<number>(60);
  const [decayFilter, setDecayFilter] = useState<'All' | 'Critical' | 'High' | 'Medium' | 'Low'>('All');

  // Competency items with normalized decay rules:
  // - Less than 3 months: Low
  // - 3 to 6 months: Medium
  // - 6 to 12 months: High
  // - More than 12 months: Critical
  const enrichedCompetencies = currentOfficer.competencies.map((comp) => {
    // Map known demo data
    let months = 1;
    let demonstratedText = comp.lastDemonstrated || '1 month ago';
    let risk = comp.decayRisk as 'Low' | 'Medium' | 'High' | 'Critical';

    if (comp.name.toLowerCase().includes('python')) {
      months = 11;
      demonstratedText = '11 months ago';
      risk = 'High';
    } else if (comp.name.toLowerCase().includes('gis')) {
      months = 5;
      demonstratedText = '5 months ago';
      risk = 'Medium';
    } else if (comp.name.toLowerCase().includes('cybersecurity')) {
      months = 2;
      demonstratedText = '2 months ago';
      risk = 'Low';
    } else if (comp.name.toLowerCase().includes('sampling')) {
      months = 1;
      demonstratedText = '1 month ago';
      risk = 'Low';
    } else if (comp.name.toLowerCase().includes('data quality')) {
      months = 11;
      demonstratedText = '11 months ago';
      risk = 'High';
    } else if (comp.name.toLowerCase().includes('survey design')) {
      months = 3;
      demonstratedText = '3 months ago';
      risk = 'Medium';
    } else {
      // Calculate using standard rule
      const calculatedMonths = Math.max(1, Math.round(comp.lastPracticedDaysAgo / 30));
      months = calculatedMonths;
      demonstratedText = `${calculatedMonths} month${calculatedMonths > 1 ? 's' : ''} ago`;
      risk = CompetencyIntelligenceEngine.calculateDecayRisk(calculatedMonths);
    }

    const reinforcement = comp.recommendedReinforcement || CompetencyIntelligenceEngine.getRecommendedReinforcement(comp.name, risk);
    const nextReviewDate = comp.nextSuggestedReviewDate || CompetencyIntelligenceEngine.getNextSuggestedReviewDate(risk);

    return {
      ...comp,
      monthsSinceDemonstration: months,
      lastDemonstratedText: demonstratedText,
      normalizedDecayRisk: risk,
      recommendedReinforcement: reinforcement,
      nextSuggestedReviewDate: nextReviewDate,
    };
  });

  const selectedComp =
    enrichedCompetencies.find((c) => c.id === selectedCompId) ||
    enrichedCompetencies[0];

  const filteredCompetencies = decayFilter === 'All' 
    ? enrichedCompetencies 
    : enrichedCompetencies.filter((c) => c.normalizedDecayRisk === decayFilter);

  // Counts
  const criticalCount = enrichedCompetencies.filter((c) => c.normalizedDecayRisk === 'Critical').length;
  const highCount = enrichedCompetencies.filter((c) => c.normalizedDecayRisk === 'High').length;
  const mediumCount = enrichedCompetencies.filter((c) => c.normalizedDecayRisk === 'Medium').length;
  const lowCount = enrichedCompetencies.filter((c) => c.normalizedDecayRisk === 'Low').length;

  const getDecayBadge = (risk: 'Low' | 'Medium' | 'High' | 'Critical') => {
    switch (risk) {
      case 'Critical':
        return {
          bg: 'bg-rose-100 text-rose-800 border-rose-300',
          indicator: 'bg-rose-600',
          label: 'Critical Decay',
          subtext: '> 12 Months Inactive',
        };
      case 'High':
        return {
          bg: 'bg-amber-100 text-amber-900 border-amber-300',
          indicator: 'bg-amber-600',
          label: 'High Decay',
          subtext: '6 to 12 Months',
        };
      case 'Medium':
        return {
          bg: 'bg-blue-100 text-blue-900 border-blue-300',
          indicator: 'bg-blue-600',
          label: 'Medium Decay',
          subtext: '3 to 6 Months',
        };
      case 'Low':
      default:
        return {
          bg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          indicator: 'bg-emerald-600',
          label: 'Low Decay',
          subtext: '< 3 Months',
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="p-2 rounded-xl bg-rose-50 text-rose-600 border border-rose-200">
                <Clock className="w-5 h-5" />
              </span>
              <div>
                <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                  Skill Health & Future Skills Intelligence
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  MoSPI Continuous Verification • Ebbinghaus Retention Half-Life Model & Viksit Bharat 2047 Horizon
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600 mt-3 max-w-3xl leading-relaxed">
              Monitors procedural memory retention across statistical methodologies, sampling frames, and scrutiny guidelines. Skills decay progressively without demonstration, triggering automatic refresher recommendations when entering <strong>High</strong> or <strong>Critical</strong> decay risk.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant={activeTab === 'health' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('health')}
              className="text-xs"
            >
              <Clock className="w-3.5 h-3.5 mr-1" />
              <span>Skill Health Monitor</span>
            </Button>
            <Button
              variant={activeTab === 'future' ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setActiveTab('future')}
              className="text-xs"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1 text-amber-500" />
              <span>Future Skills (6)</span>
            </Button>
          </div>
        </div>

        {/* Skill Decay Rules Reference Banner */}
        <div className="mt-5 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
          <div className="flex items-center space-x-2 mb-2">
            <Info className="w-3.5 h-3.5 text-blue-900" />
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              MoSPI Official Skill Decay Governance Rules:
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2 bg-emerald-50 rounded-lg border border-emerald-200">
              <span className="font-bold text-emerald-900 block">&lt; 3 Months: Low Risk</span>
              <span className="text-[11px] text-emerald-700">Healthy; routine operational practice sufficient.</span>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
              <span className="font-bold text-blue-900 block">3 to 6 Months: Medium</span>
              <span className="text-[11px] text-blue-700">Procedural erosion; 15-min refresher quiz recommended.</span>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg border border-amber-200">
              <span className="font-bold text-amber-900 block">6 to 12 Months: High</span>
              <span className="text-[11px] text-amber-800">Significant decay; iGOT refresher module prioritized.</span>
            </div>
            <div className="p-2 bg-rose-50 rounded-lg border border-rose-200">
              <span className="font-bold text-rose-900 block">&gt; 12 Months: Critical</span>
              <span className="text-[11px] text-rose-700">Severe erosion; mandatory workplace task re-verification.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Decay Risk Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <MetricCard
          label="Low Decay (Safe)"
          value={lowCount}
          subtext="< 3 Months Since Practice"
          icon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          trend={{ value: 'Cybersecurity, Sampling', isPositive: true }}
        />
        <MetricCard
          label="Medium Decay Watch"
          value={mediumCount}
          subtext="3 to 6 Months Inactive"
          icon={<TrendingDown className="w-4 h-4 text-blue-600" />}
          trend={{ value: 'GIS, Survey Design', isPositive: true }}
        />
        <MetricCard
          label="High Decay Risk"
          value={highCount}
          subtext="6 to 12 Months Inactive"
          icon={<AlertTriangle className="w-4 h-4 text-amber-600" />}
          trend={{ value: 'Python, Data Quality', isPositive: false }}
        />
        <MetricCard
          label="Critical Decay Risk"
          value={criticalCount}
          subtext="> 12 Months Inactive"
          icon={<ShieldAlert className="w-4 h-4 text-rose-600" />}
          trend={{ value: 'Action Required', isPositive: false }}
        />
      </div>

      {activeTab === 'health' ? (
        <>
          {/* Main Competency Health Intelligence Table */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Officer Competency Health & Decay Schedule
                </h3>
                <p className="text-xs text-slate-500">
                  Officer: <strong>{currentOfficer.name}</strong> • Cadre: <strong>{currentOfficer.cadre}</strong> ({currentOfficer.employeeId})
                </p>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg">
                {(['All', 'High', 'Medium', 'Low'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setDecayFilter(lvl)}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      decayFilter === lvl
                        ? 'bg-white text-blue-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {lvl === 'All' ? 'All Skills' : `${lvl} Decay`}
                  </button>
                ))}
              </div>
            </div>

            {/* Table View */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-700 font-bold border-y border-slate-200">
                    <th className="py-3 px-3">Competency</th>
                    <th className="py-3 px-3">Current Level</th>
                    <th className="py-3 px-3">Last Demonstrated</th>
                    <th className="py-3 px-3">Decay Risk</th>
                    <th className="py-3 px-3 min-w-[220px]">Recommended Reinforcement</th>
                    <th className="py-3 px-3">Next Review Date</th>
                    <th className="py-3 px-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCompetencies.map((comp) => {
                    const badge = getDecayBadge(comp.normalizedDecayRisk);
                    const isHighOrCritical = comp.normalizedDecayRisk === 'High' || comp.normalizedDecayRisk === 'Critical';

                    return (
                      <tr
                        key={comp.id}
                        className={`hover:bg-slate-50/70 transition-colors ${
                          isHighOrCritical ? 'bg-amber-50/20' : ''
                        }`}
                      >
                        {/* Competency */}
                        <td className="py-3.5 px-3">
                          <div className="font-bold text-slate-900 text-xs">{comp.name}</div>
                          <div className="flex items-center space-x-1.5 mt-0.5">
                            <span className="text-[10px] text-slate-500 font-medium">{comp.category}</span>
                            {comp.isVerified && (
                              <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                                Verified
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Current Level */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center space-x-1.5">
                            <span className="font-mono font-bold text-xs text-slate-900">
                              L{comp.currentLevel}
                            </span>
                            <span className="text-[10px] text-slate-400">/ L{comp.requiredLevel}</span>
                          </div>
                          <div className="w-16 bg-slate-200 h-1.5 rounded-full overflow-hidden mt-1">
                            <div
                              className="bg-blue-900 h-full rounded-full"
                              style={{ width: `${Math.min(100, (comp.currentLevel / comp.requiredLevel) * 100)}%` }}
                            />
                          </div>
                        </td>

                        {/* Last Demonstrated Date */}
                        <td className="py-3.5 px-3 font-mono text-slate-700">
                          <span className="font-semibold block">{comp.lastDemonstratedText}</span>
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({comp.lastPracticedDaysAgo} days ago)
                          </span>
                        </td>

                        {/* Decay Risk */}
                        <td className="py-3.5 px-3">
                          <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${badge.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${badge.indicator}`}></span>
                            <span>{badge.label}</span>
                          </span>
                          <span className="block text-[10px] text-slate-500 mt-0.5">
                            {badge.subtext}
                          </span>
                        </td>

                        {/* Recommended Reinforcement */}
                        <td className="py-3.5 px-3">
                          <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
                            {comp.recommendedReinforcement}
                          </p>
                          {isHighOrCritical && (
                            <span className="inline-block mt-1 text-[10px] font-bold px-1.5 py-0.2 rounded bg-rose-100 text-rose-800">
                              ⚡ Auto-Elevated in Recommendations
                            </span>
                          )}
                        </td>

                        {/* Next Suggested Review Date */}
                        <td className="py-3.5 px-3">
                          <span className={`inline-block font-mono text-[11px] font-bold px-2 py-0.5 rounded ${
                            comp.normalizedDecayRisk === 'Critical'
                              ? 'bg-rose-100 text-rose-900 border border-rose-300'
                              : comp.normalizedDecayRisk === 'High'
                              ? 'bg-amber-100 text-amber-900 border border-amber-300'
                              : comp.normalizedDecayRisk === 'Medium'
                              ? 'bg-blue-100 text-blue-900'
                              : 'bg-emerald-100 text-emerald-900'
                          }`}>
                            {comp.nextSuggestedReviewDate}
                          </span>
                        </td>

                        {/* Action */}
                        <td className="py-3.5 px-3 text-right">
                          <div className="flex items-center justify-end space-x-1.5">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => navigate('/quiz-generator')}
                              className="text-[10px] py-1 px-2"
                            >
                              <BookOpen className="w-3 h-3 mr-1 text-blue-900" />
                              <span>Quiz</span>
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => navigate('/practical-task')}
                              className="text-[10px] py-1 px-2 font-bold"
                            >
                              <Award className="w-3 h-3 mr-1 text-amber-300" />
                              <span>Task</span>
                            </Button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Ebbinghaus Procedural Retention Simulator */}
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Ebbinghaus Procedural Memory Retention Curve
                  </h3>
                  <p className="text-xs text-slate-500">
                    Mathematical simulation of skill decay across inactivity intervals
                  </p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs text-slate-600 font-medium">Select Skill:</span>
                  <select
                    value={selectedCompId}
                    onChange={(e) => setSelectedCompId(e.target.value)}
                    className="px-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg font-bold"
                  >
                    {enrichedCompetencies.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.normalizedDecayRisk} Decay)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <DecayCurveChart
                competencyName={selectedComp?.name || 'Selected Competency'}
                daysSincePractice={simulatedDays}
              />

              {/* Slider Controls */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-700">
                    Simulate Inactivity Horizon:
                  </span>
                  <span className="font-mono font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-slate-200">
                    {simulatedDays} Days ({Math.round(simulatedDays / 30)} Months)
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={365}
                  step={5}
                  value={simulatedDays}
                  onChange={(e) => setSimulatedDays(Number(e.target.value))}
                  className="w-full accent-blue-900 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                  <span>30 Days (82% Low)</span>
                  <span>90 Days (56% Medium)</span>
                  <span>180 Days (38% High)</span>
                  <span>365 Days (25% Critical)</span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Recommendations Callout */}
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-2 text-rose-600 font-bold text-xs uppercase tracking-wider mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Decay Intervention Center</span>
                </div>
                <h4 className="text-sm font-bold text-slate-900">
                  Priority Reinforcement Pipeline
                </h4>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  When a competency enters <strong>High</strong> or <strong>Critical</strong> decay risk, K-CIP elevates related iGOT courses and practical tasks to the top of your personalized recommendations.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs">
                    <span className="font-bold text-amber-900 block">Python (11 months ago — High)</span>
                    <p className="text-amber-800 text-[11px] mt-0.5">
                      Targeted iGOT Refresher: Python for Statistical Data Pipelines + Grounded MCQs.
                    </p>
                  </div>

                  <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 text-xs">
                    <span className="font-bold text-blue-900 block">GIS (5 months ago — Medium)</span>
                    <p className="text-blue-800 text-[11px] mt-0.5">
                      Interactive Refresher: Geospatial Boundary Mapping & QGIS Lab.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Button
                  variant="primary"
                  className="w-full text-xs font-bold py-2.5"
                  onClick={() => navigate('/recommendations')}
                >
                  <GraduationCap className="w-4 h-4 mr-1.5" />
                  <span>View Decay-Prioritized Courses</span>
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Future Skills Section (All 6 skills requested) */
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-md">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg font-bold">
                Future Statistical Skills Horizon (Viksit Bharat 2047)
              </h2>
            </div>
            <p className="text-xs text-slate-300 mt-1 max-w-2xl leading-relaxed">
              Strategic competencies mandated by MoSPI for automated classification, satellite imagery analytics, cloud big data processing, and zero-trust statistical registries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {futureSkillsData.map((skill: FutureSkill) => (
              <div
                key={skill.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200 truncate">
                      {skill.domain}
                    </span>
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 shrink-0">
                      {skill.relevanceScore}% Demand
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                    {skill.skillName}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {skill.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 text-xs">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                      Suggested Preparation:
                    </span>
                    <p className="text-[11px] text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-200">
                      {skill.suggestedPreparation}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold text-slate-500">
                    Horizon: {skill.horizon}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/courses')}
                    className="text-[11px] py-1 px-2.5"
                  >
                    <span>View Pathways</span>
                    <ChevronRight className="w-3 h-3 ml-1 text-slate-400" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
