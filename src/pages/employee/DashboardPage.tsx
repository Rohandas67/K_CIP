import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  Layers,
  Clock,
  BookOpen,
  GraduationCap,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { OfficerProfile } from '../../types';
import { MetricCard, Card } from '../../components/common/Card';
import { CompetencyRadarChart } from '../../components/common/Charts';
import { ProgressBar } from '../../components/common/ProgressBar';
import { Badge, LevelBadge } from '../../components/common/Badge';

interface DashboardPageProps {
  currentOfficer: OfficerProfile;
  onOpenPassport: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  currentOfficer,
  onOpenPassport,
}) => {
  const navigate = useNavigate();

  const verifiedCount = currentOfficer.competencies.filter((c) => c.isVerified).length;
  const criticalDecayCount = currentOfficer.competencies.filter(
    (c) => c.decayRisk === 'Critical' || c.lastPracticedDaysAgo > 120
  ).length;

  return (
    <div className="space-y-6">
      {/* Officer Welcome & Credential Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        {/* Subtle national tricolor ribbon on card edge */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pt-1">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 font-mono">
                {currentOfficer.cadre} CADRE
              </span>
              <span className="text-[10px] bg-slate-800/80 text-slate-300 font-mono px-2 py-0.5 rounded border border-slate-700 font-semibold">
                Prototype Data
              </span>
              <span className="text-xs text-slate-300">
                MoSPI • {currentOfficer.division}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {currentOfficer.name}
            </h1>

            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {currentOfficer.designation} based at {currentOfficer.location}. Monitoring statutory competency levels under Mission Karmayogi and Smart India Hackathon problem statement SIH26101.
            </p>
          </div>

          {/* Quick Passport Action */}
          <div className="flex items-center space-x-3 bg-white/10 backdrop-blur-xs p-3.5 rounded-xl border border-white/10 shrink-0">
            <div className="text-right">
              <span className="text-[10px] text-slate-300 uppercase block font-semibold">
                Competency Score
              </span>
              <span className="text-2xl font-extrabold text-amber-300 font-mono">
                {currentOfficer.competencyScore}%
              </span>
            </div>
            <button
              onClick={onOpenPassport}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-300 text-blue-950 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>Digital Passport</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 4 Stat Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Overall Competency Index"
          value={`${currentOfficer.competencyScore}%`}
          subtext="Operational Benchmark: 80%"
          icon={<TrendingUp className="w-4 h-4" />}
          trend={{ value: '4% this month', isPositive: true }}
        />
        <MetricCard
          label="Workplace Verified Badges"
          value={currentOfficer.verifiedBadgesCount}
          subtext="Tamper-proof Ledger"
          icon={<Award className="w-4 h-4 text-emerald-600" />}
        />
        <MetricCard
          label="Skill Decay Risk Items"
          value={criticalDecayCount}
          subtext="Refresher Urgency"
          icon={<Clock className="w-4 h-4 text-rose-600" />}
          trend={{ value: `${criticalDecayCount} need practice`, isPositive: false }}
        />
        <MetricCard
          label="Active iGOT Modules"
          value="3 Assigned"
          subtext="FRAC Framework Aligned"
          icon={<GraduationCap className="w-4 h-4 text-blue-900" />}
        />
      </div>

      {/* 2-Column Core Layout */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Competency Radar & Active Capabilities */}
        <div className="lg:col-span-2 space-y-6">
          <Card
            title="Statistical Competency Radar (Current vs Benchmark)"
            subtitle="Comparing current operational capability against the required cadre level for your designation"
            icon={<Layers className="w-4 h-4" />}
            action={
              <button
                onClick={() => navigate('/competencies')}
                className="text-xs text-blue-900 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
              >
                <span>Full Matrix</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            }
          >
            <CompetencyRadarChart competencies={currentOfficer.competencies} />
          </Card>

          {/* Competency Breakdown List */}
          <Card
            title="Tracked Competency Breakdown"
            subtitle="Real-time status of domain, functional, and behavioral statistical skills"
            icon={<ShieldCheck className="w-4 h-4" />}
            action={
              <button
                onClick={() => navigate('/skill-gaps')}
                className="text-xs text-rose-700 hover:underline font-bold flex items-center space-x-1 cursor-pointer"
              >
                <span>Gap Engine & Attribution</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            }
          >
            <div className="space-y-3">
              {currentOfficer.competencies.map((comp) => {
                const isUnderBenchmark = comp.currentLevel < comp.requiredLevel;
                return (
                  <div
                    key={comp.id}
                    className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-100/60 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-800">
                          {comp.category}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900">{comp.name}</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 line-clamp-1">
                        {comp.description}
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 shrink-0 self-end sm:self-auto">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase block font-semibold">
                          Level Status
                        </span>
                        <span className="text-xs font-bold font-mono text-slate-800">
                          L{comp.currentLevel} / Target L{comp.requiredLevel}
                        </span>
                      </div>

                      {comp.isVerified ? (
                        <Badge variant="emerald" size="sm" icon="shield">
                          Verified
                        </Badge>
                      ) : (
                        <button
                          onClick={() => navigate(`/practical-task?competencyId=${encodeURIComponent(comp.id)}`)}
                          className="px-2.5 py-1 bg-blue-900 hover:bg-blue-800 text-white text-[10px] font-bold rounded-md shadow-2xs transition-all cursor-pointer"
                        >
                          Verify Task
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right 1 Col: Quick Actions & Alerts */}
        <div className="space-y-6">
          
          {/* Action Card: Workplace Verification */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-xl p-5 text-white shadow-xs space-y-3">
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold">Practical Task Studio</h3>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              SIH26101 Focus: Move from passive video completion to verified workplace competency. Submit real field data scrutiny for AI rubric evaluation.
            </p>
            <button
              onClick={() => navigate('/practical-task')}
              className="w-full py-2 bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-xs rounded-lg shadow-sm transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
            >
              <span>Submit Practical Task</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Skill Decay Alert Box */}
          <Card
            title="Retention & Decay Monitor"
            subtitle="Ebbinghaus procedural half-life tracking"
            icon={<Clock className="w-4 h-4 text-rose-600" />}
            action={
              <button
                onClick={() => navigate('/skill-health')}
                className="text-xs text-rose-700 font-bold hover:underline cursor-pointer"
              >
                Simulator
              </button>
            }
          >
            <div className="space-y-3 text-xs">
              <p className="text-slate-600 leading-snug">
                Statistical rules and survey error protocols erode over time when not regularly applied in the field.
              </p>
              <div className="p-3 bg-rose-50 rounded-lg border border-rose-200 text-rose-900 space-y-1">
                <div className="font-bold flex items-center space-x-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
                  <span>Critical Refresher Required</span>
                </div>
                <div className="text-[11px] text-rose-800">
                  Consumer Price Index (CPI) has not been exercised for 145 days.
                </div>
              </div>
              <button
                onClick={() => navigate('/quiz-generator')}
                className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
              >
                Launch 5-Minute Micro-Quiz
              </button>
            </div>
          </Card>

          {/* iGOT Alignment Box */}
          <Card
            title="iGOT Karmayogi Alignment"
            subtitle="Direct integration with Bharat portal"
            icon={<GraduationCap className="w-4 h-4 text-blue-900" />}
          >
            <div className="space-y-2 text-xs">
              <p className="text-slate-600 text-[11px]">
                Courses assigned based on diagnostic gap analysis:
              </p>
              <div 
                onClick={() => navigate('/courses/igot-plfs-101')}
                className="p-2.5 bg-slate-50 hover:bg-blue-50/60 rounded-lg border border-slate-200 cursor-pointer transition-colors"
              >
                <div className="font-bold text-slate-800 text-[11px] hover:text-blue-900">
                  Advanced CAPI Tablet Error Scrutiny
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  Provider: iGOT Bharat • 8 hrs (Click to view details)
                </div>
              </div>
              <button
                onClick={() => navigate('/recommendations')}
                className="w-full py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
              >
                View Recommended Courses
              </button>
            </div>
          </Card>

        </div>

      </div>
    </div>
  );
};
