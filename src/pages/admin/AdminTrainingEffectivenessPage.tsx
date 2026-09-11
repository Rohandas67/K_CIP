import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  TrendingUp, 
  Award, 
  CheckCircle2, 
  BarChart3, 
  Building2, 
  Calendar, 
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileCheck
} from 'lucide-react';
import { Button } from '../../components/common/Button';
import { MetricCard } from '../../components/common/Card';
import { ProgressBar } from '../../components/common/ProgressBar';

export const AdminTrainingEffectivenessPage: React.FC = () => {
  const navigate = useNavigate();

  const effectivenessMetrics = [
    {
      courseTitle: 'PLFS Field Scrutiny & CAPI Validation Protocol',
      provider: 'NSSTA Greater Noida',
      participantsCount: 384,
      preTrainingScore: 48,
      postTrainingScore: 84,
      competencyDelta: '+36%',
      practicalTaskPassRate: 91,
      impactStatus: 'High Return',
    },
    {
      courseTitle: 'Macroeconomic Aggregates & SNA 2008 Framework',
      provider: 'iGOT Karmayogi',
      participantsCount: 612,
      preTrainingScore: 52,
      postTrainingScore: 78,
      competencyDelta: '+26%',
      practicalTaskPassRate: 83,
      impactStatus: 'Effective',
    },
    {
      courseTitle: 'Consumer Price Index (CPI) Rural/Urban Basket Scrutiny',
      provider: 'NSSTA Regional Centers',
      participantsCount: 290,
      preTrainingScore: 44,
      postTrainingScore: 81,
      competencyDelta: '+37%',
      practicalTaskPassRate: 88,
      impactStatus: 'High Return',
    },
    {
      courseTitle: 'Python for Automated Statistical Web Scraping & Nowcasting',
      provider: 'Blended (MoSPI + IIT Delhi)',
      participantsCount: 145,
      preTrainingScore: 31,
      postTrainingScore: 72,
      competencyDelta: '+41%',
      practicalTaskPassRate: 79,
      impactStatus: 'High Return',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Training Effectiveness & TNA Impact Analytics
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Measures empirical competency growth from learning interventions. Replaces subjective feedback forms with rigorous pre/post assessments and workplace task verification under SIH26101.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/skill-gaps')}
            >
              <span>Cadre Skill Gaps</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/admin/future-skills')}
            >
              <span>Future Skills 2047</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Average Pre-to-Post Competency Delta"
          value="+34.8%"
          subtext="Empirically verified across 1,431 officers"
          icon={<TrendingUp className="w-4 h-4 text-emerald-600" />}
          trend={{ value: '+6.1% vs previous cohort', isPositive: true }}
        />
        <MetricCard
          label="Workplace Task Verification Rate"
          value="85.4%"
          subtext="MoSPI rubric-based field evaluation"
          icon={<Award className="w-4 h-4 text-blue-900" />}
        />
        <MetricCard
          label="Estimated NSSTA Cost Savings"
          value="₹4.2 Cr"
          subtext="Targeted blended learning vs untargeted mass training"
          icon={<ShieldCheck className="w-4 h-4 text-amber-600" />}
          trend={{ value: 'Efficiency Gain', isPositive: true }}
        />
      </div>

      {/* Course-by-Course Effectiveness Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Curriculum Impact & Competency Elevation Ledger
            </h3>
            <p className="text-[11px] text-slate-500">
              Evaluated by comparing pre-enrollment baseline tests against final rubric verification.
            </p>
          </div>
          <span className="text-[10px] font-mono bg-blue-100 text-blue-900 px-2 py-0.5 rounded font-bold">
            Cohort: FY 2025-26
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {effectivenessMetrics.map((item, idx) => (
            <div
              key={idx}
              className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-100">
                    {item.provider}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {item.impactStatus}
                  </span>
                </div>

                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  {item.courseTitle}
                </h4>

                <p className="text-[11px] text-slate-500 font-mono">
                  Enrolled Personnel: {item.participantsCount} officers • Practical Task Pass Rate: {item.practicalTaskPassRate}%
                </p>
              </div>

              <div className="flex items-center space-x-6 shrink-0 self-end md:self-auto">
                <div className="text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Pre vs Post
                  </span>
                  <div className="flex items-center space-x-1.5 font-mono text-xs font-bold">
                    <span className="text-slate-500">{item.preTrainingScore}%</span>
                    <span className="text-slate-400">→</span>
                    <span className="text-emerald-700">{item.postTrainingScore}%</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Skill Delta
                  </span>
                  <span className="text-sm font-mono font-extrabold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
                    {item.competencyDelta}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
