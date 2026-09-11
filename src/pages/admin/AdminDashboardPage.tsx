import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  CheckSquare, 
  FileText, 
  TrendingUp, 
  Users, 
  Award,
  AlertTriangle,
  ArrowRight,
  Filter,
  Layers,
  GraduationCap,
  Sparkles,
  Download,
  Calendar,
  CheckCircle2,
  Clock,
  Search
} from 'lucide-react';
import { Card, MetricCard } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import {
  CompetencyHeatmapChart,
  SkillGapDistributionChart,
  TrainingCompletionChart,
  BeforeAfterCompetencyChart,
  MostCommonGapsChart,
  DepartmentComparisonChart,
  FutureSkillDemandChart,
  RecentAssessmentActivityChart
} from '../../components/admin/AdminCharts';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();

  // Filter States
  const [selectedCadre, setSelectedCadre] = useState<'All' | 'SSS' | 'ISS'>('All');
  const [selectedDepartment, setSelectedDepartment] = useState<'All' | 'NSSO' | 'NAD' | 'ESD' | 'CPD' | 'FOD'>('All');
  const [selectedTimeframe, setSelectedTimeframe] = useState<'30d' | 'quarter' | 'year'>('quarter');
  const [searchQuery, setSearchQuery] = useState('');

  // Top Metrics requested by user
  const metrics = {
    totalOfficials: 1248,
    avgCompetencyScore: 72,
    criticalGaps: 183,
    trainingCompletion: 76,
    avgImprovement: 18,
  };

  // Recent official verification feed
  const recentVerifications = [
    {
      id: 'act-1',
      officer: 'Anjali Sharma',
      role: 'SSO, NSSO (Data Quality)',
      action: 'Practical Task Verified',
      competency: 'Data Quality & Field Scrutiny',
      score: '84%',
      level: 'Elevated to Level 3.0',
      badge: 'KCIP-DQ-V3-2026',
      time: '12 mins ago'
    },
    {
      id: 'act-2',
      officer: 'Rajesh Meena',
      role: 'JSO, FOD Regional Office (Delhi)',
      action: 'iGOT Course Completed',
      competency: 'CAPI Tablet Operations',
      score: '91%',
      level: 'Verified Level 2.0',
      badge: 'KCIP-CAPI-V2-901',
      time: '1 hour ago'
    },
    {
      id: 'act-3',
      officer: 'Priya Sundaram',
      role: 'SSO, National Accounts (NAD)',
      action: 'Source Quiz Passed',
      competency: 'MCA-21 GVA Corporate Bridging',
      score: '88%',
      level: 'Proficiency Confirmed',
      badge: 'KCIP-GVA-V2-771',
      time: '3 hours ago'
    },
    {
      id: 'act-4',
      officer: 'Vikramaditya Rao',
      role: 'Deputy Director, ISS (ESD)',
      action: 'Diagnostic Assessment',
      competency: 'National Accounts SNA 2025',
      score: '76%',
      level: 'Gap Identified (High)',
      badge: 'Diagnostic Baseline',
      time: '5 hours ago'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Directorate Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-blue-800/80 text-blue-200 border border-blue-700">
                NSSTA Academic Directorate & MoSPI Cadre Controller
              </span>
              <span className="text-[11px] text-amber-300 font-mono">
                Mission Karmayogi • SIH26101
              </span>
              <span className="text-[10px] bg-slate-800 text-slate-300 font-mono px-2 py-0.5 rounded border border-slate-700 font-semibold">
                Prototype Data
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight mt-1">
              National Statistical Cadre Competency Dashboard
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Cadre-wide monitoring across Subordinate Statistical Service (SSS) and Indian Statistical Service (ISS). Tracks skill decay risks, training completion rates, and post-intervention competency growth.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20 text-xs"
              onClick={() => navigate('/admin/tna')}
            >
              <FileText className="w-3.5 h-3.5 mr-1 text-amber-300" />
              <span>MoSPI TNA Report</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-amber-400 text-blue-950 hover:bg-amber-300 text-xs font-bold"
              onClick={() => navigate('/admin/approvals')}
            >
              <CheckSquare className="w-3.5 h-3.5 mr-1 text-blue-950" />
              <span>Task Approvals (2)</span>
            </Button>
          </div>
        </div>

        {/* Global Filter Bar */}
        <div className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center space-x-1.5 text-slate-300">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-bold">Filter By:</span>
            </div>

            {/* Cadre Filter */}
            <div className="flex items-center space-x-1 bg-slate-800/90 rounded-lg p-1 border border-slate-700">
              {(['All', 'SSS', 'ISS'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedCadre(c)}
                  className={`px-2.5 py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                    selectedCadre === c
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {c === 'All' ? 'All Cadres' : c}
                </button>
              ))}
            </div>

            {/* Department Filter */}
            <div className="flex items-center space-x-1 bg-slate-800/90 rounded-lg p-1 border border-slate-700">
              {(['All', 'NSSO', 'NAD', 'ESD', 'CPD', 'FOD'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDepartment(d)}
                  className={`px-2 py-1 rounded-md font-semibold text-[11px] transition-colors cursor-pointer ${
                    selectedDepartment === d
                      ? 'bg-amber-500 text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-2 text-slate-400 text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-slate-300" />
            <span>Reporting Cycle: <strong>FY 2025-26 (Q4 Active)</strong></span>
          </div>
        </div>
      </div>

      {/* 5 Key Metric Cards (Exactly as requested) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {/* Metric 1: Total Officials */}
        <MetricCard
          label="Total Officials"
          value={metrics.totalOfficials.toLocaleString()}
          subtext="Active Cadre in Registry"
          icon={<Users className="w-4 h-4 text-blue-900" />}
          trend={{ value: '100% Onboarded', isPositive: true }}
        />

        {/* Metric 2: Average Competency Score */}
        <MetricCard
          label="Avg Competency Score"
          value={`${metrics.avgCompetencyScore}%`}
          subtext="Target Benchmark: 80%"
          icon={<Award className="w-4 h-4 text-indigo-700" />}
          trend={{ value: '+4% vs Q3', isPositive: true }}
        />

        {/* Metric 3: Critical Competency Gaps */}
        <MetricCard
          label="Critical Competency Gaps"
          value={metrics.criticalGaps}
          subtext="Gap ≥ 1.5 Benchmark"
          icon={<AlertTriangle className="w-4 h-4 text-rose-600" />}
          trend={{ value: '15% of Cadre', isPositive: false }}
        />

        {/* Metric 4: Training Completion */}
        <MetricCard
          label="Training Completion"
          value={`${metrics.trainingCompletion}%`}
          subtext="iGOT & NSSTA Modules"
          icon={<GraduationCap className="w-4 h-4 text-emerald-600" />}
          trend={{ value: 'Target: 80%', isPositive: true }}
        />

        {/* Metric 5: Average Improvement After Training */}
        <MetricCard
          label="Avg Post-Training Gain"
          value={`+${metrics.avgImprovement}%`}
          subtext="54% Baseline → 72% Verified"
          icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
          trend={{ value: 'Verified by Tasks', isPositive: true }}
        />
      </div>

      {/* Section 1: Competency Heatmap & Skill-Gap Distribution */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chart 1: Competency Heatmap (7 cols) */}
        <div className="lg:col-span-7">
          <Card
            title="Cadre Competency Heatmap Matrix"
            subtitle="Cross-divisional score density across NSSO, NAD, ESD, CPD, and FOD against core statistical disciplines"
            icon={<Layers className="w-4 h-4 text-blue-900" />}
          >
            <CompetencyHeatmapChart />
          </Card>
        </div>

        {/* Chart 2: Skill-Gap Distribution (5 cols) */}
        <div className="lg:col-span-5">
          <Card
            title="Skill-Gap Distribution Across Cadre"
            subtitle="Breakdown of the 1,248 statistical officials across critical, high, moderate, and on-target tiers"
            icon={<AlertTriangle className="w-4 h-4 text-rose-600" />}
          >
            <SkillGapDistributionChart />
          </Card>
        </div>
      </div>

      {/* Section 2: Training Completion & Before-and-After Competency */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chart 3: Training Completion (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Training Completion Rate Trend"
            subtitle="Progress toward the 80% national benchmark (Current: 76% across iGOT & NSSTA practicals)"
            icon={<GraduationCap className="w-4 h-4 text-emerald-600" />}
          >
            <TrainingCompletionChart />
          </Card>
        </div>

        {/* Chart 4: Before-and-After Competency (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Before-and-After Competency Impact (+18% Net Gain)"
            subtitle="Comparing pre-training diagnostic baseline (54%) against post-training verified competence (72%)"
            icon={<TrendingUp className="w-4 h-4 text-indigo-700" />}
          >
            <BeforeAfterCompetencyChart />
          </Card>
        </div>
      </div>

      {/* Section 3: Most Common Gaps & Department Comparison */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chart 5: Most Common Gaps (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Most Common Competency Gaps"
            subtitle="Volume of officials requiring urgent intervention ranked by disciplinary impact"
            icon={<AlertTriangle className="w-4 h-4 text-amber-600" />}
          >
            <MostCommonGapsChart />
          </Card>
        </div>

        {/* Chart 6: Department Comparison (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Departmental Performance Comparison"
            subtitle="Comparative competency scores and training completion rates across MoSPI divisions"
            icon={<Building2 className="w-4 h-4 text-blue-900" />}
          >
            <DepartmentComparisonChart />
          </Card>
        </div>
      </div>

      {/* Section 4: Future Skill Demand & Recent Assessment Activity */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Chart 7: Future Skill Demand (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Future Skill Demand & Readiness Horizon (2026-2047)"
            subtitle="Strategic alignment between future statistical mandates and current cadre capability"
            icon={<Sparkles className="w-4 h-4 text-amber-500" />}
            action={
              <button
                onClick={() => navigate('/admin/future-skills')}
                className="text-xs text-blue-900 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
              >
                <span>Horizon Plan</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            }
          >
            <FutureSkillDemandChart />
          </Card>
        </div>

        {/* Chart 8: Recent Assessment Activity (6 cols) */}
        <div className="lg:col-span-6">
          <Card
            title="Assessment & Verification Trajectory (Last 30 Days)"
            subtitle="Daily volume of quizzes attempted, practical tasks verified, and verified badges awarded"
            icon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          >
            <RecentAssessmentActivityChart />
          </Card>
        </div>
      </div>

      {/* Recent Assessment Audit Log Stream */}
      <Card
        title="Live Workplace Verification & Credentialing Feed"
        subtitle="Recent practical tasks countersigned and badges issued across national statistical stations"
        icon={<Clock className="w-4 h-4 text-blue-900" />}
        action={
          <button
            onClick={() => navigate('/admin/approvals')}
            className="text-xs text-blue-900 font-bold hover:underline flex items-center space-x-1 cursor-pointer"
          >
            <span>View All Verifications</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        }
      >
        <div className="divide-y divide-slate-100">
          {recentVerifications.map((item) => (
            <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0 text-blue-900 font-bold text-xs">
                  {item.officer.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{item.officer}</span>
                    <span className="text-[11px] text-slate-500">• {item.role}</span>
                  </div>
                  <p className="text-slate-600 text-[11px] mt-0.5">
                    <strong>{item.action}:</strong> {item.competency} ({item.score})
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-3 self-end sm:self-center shrink-0">
                <div className="text-right">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200 block">
                    {item.badge}
                  </span>
                  <span className="text-[10px] text-slate-400">{item.time}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/admin/approvals')}
                  className="text-[11px] py-1 px-2.5"
                >
                  Inspect
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
