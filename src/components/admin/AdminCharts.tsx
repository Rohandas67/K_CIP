import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

// ==========================================
// 1. COMPETENCY HEATMAP
// ==========================================
export interface HeatmapCell {
  division: string;
  competency: string;
  score: number; // 0-100
  officers: number;
  gapCount: number;
}

export const HEATMAP_DATA: HeatmapCell[] = [
  // NSSO
  { division: 'NSSO', competency: 'Data Quality', score: 68, officers: 380, gapCount: 68 },
  { division: 'NSSO', competency: 'Sampling', score: 82, officers: 380, gapCount: 22 },
  { division: 'NSSO', competency: 'Python', score: 64, officers: 380, gapCount: 54 },
  { division: 'NSSO', competency: 'GIS Analytics', score: 61, officers: 380, gapCount: 46 },
  { division: 'NSSO', competency: 'Survey Design', score: 85, officers: 380, gapCount: 14 },
  { division: 'NSSO', competency: 'Cybersecurity', score: 79, officers: 380, gapCount: 18 },

  // NAD
  { division: 'NAD', competency: 'Data Quality', score: 74, officers: 210, gapCount: 28 },
  { division: 'NAD', competency: 'Sampling', score: 78, officers: 210, gapCount: 16 },
  { division: 'NAD', competency: 'Python', score: 71, officers: 210, gapCount: 32 },
  { division: 'NAD', competency: 'GIS Analytics', score: 58, officers: 210, gapCount: 42 },
  { division: 'NAD', competency: 'Survey Design', score: 72, officers: 210, gapCount: 24 },
  { division: 'NAD', competency: 'Cybersecurity', score: 83, officers: 210, gapCount: 12 },

  // ESD
  { division: 'ESD', competency: 'Data Quality', score: 71, officers: 245, gapCount: 36 },
  { division: 'ESD', competency: 'Sampling', score: 76, officers: 245, gapCount: 24 },
  { division: 'ESD', competency: 'Python', score: 69, officers: 245, gapCount: 38 },
  { division: 'ESD', competency: 'GIS Analytics', score: 66, officers: 245, gapCount: 34 },
  { division: 'ESD', competency: 'Survey Design', score: 75, officers: 245, gapCount: 20 },
  { division: 'ESD', competency: 'Cybersecurity', score: 80, officers: 245, gapCount: 16 },

  // CPD
  { division: 'CPD', competency: 'Data Quality', score: 76, officers: 175, gapCount: 19 },
  { division: 'CPD', competency: 'Sampling', score: 73, officers: 175, gapCount: 21 },
  { division: 'CPD', competency: 'Python', score: 66, officers: 175, gapCount: 30 },
  { division: 'CPD', competency: 'GIS Analytics', score: 63, officers: 175, gapCount: 26 },
  { division: 'CPD', competency: 'Survey Design', score: 70, officers: 175, gapCount: 22 },
  { division: 'CPD', competency: 'Cybersecurity', score: 78, officers: 175, gapCount: 14 },

  // FOD
  { division: 'FOD', competency: 'Data Quality', score: 65, officers: 238, gapCount: 52 },
  { division: 'FOD', competency: 'Sampling', score: 75, officers: 238, gapCount: 32 },
  { division: 'FOD', competency: 'Python', score: 59, officers: 238, gapCount: 58 },
  { division: 'FOD', competency: 'GIS Analytics', score: 62, officers: 238, gapCount: 44 },
  { division: 'FOD', competency: 'Survey Design', score: 80, officers: 238, gapCount: 18 },
  { division: 'FOD', competency: 'Cybersecurity', score: 76, officers: 238, gapCount: 22 },
];

export const CompetencyHeatmapChart: React.FC = () => {
  const divisions = ['NSSO', 'NAD', 'ESD', 'CPD', 'FOD'];
  const competencies = ['Data Quality', 'Sampling', 'Python', 'GIS Analytics', 'Survey Design', 'Cybersecurity'];
  const [activeCell, setActiveCell] = useState<HeatmapCell | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'bg-emerald-600 text-white border-emerald-700';
    if (score >= 70) return 'bg-blue-600 text-white border-blue-700';
    if (score >= 65) return 'bg-amber-500 text-slate-950 border-amber-600 font-bold';
    return 'bg-rose-500 text-white border-rose-600 font-bold';
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto pb-2">
        <table className="w-full text-xs border-collapse min-w-[580px]">
          <thead>
            <tr>
              <th className="p-2.5 text-left font-bold text-slate-700 bg-slate-100/80 rounded-tl-lg border border-slate-200">
                Department / Division
              </th>
              {competencies.map((comp) => (
                <th key={comp} className="p-2.5 text-center font-bold text-slate-700 bg-slate-100/80 border border-slate-200 text-[11px]">
                  {comp}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {divisions.map((div) => (
              <tr key={div} className="hover:bg-slate-50/60 transition-colors">
                <td className="p-2.5 font-bold text-slate-900 border border-slate-200 bg-white">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-900"></span>
                    <span>{div}</span>
                  </div>
                </td>
                {competencies.map((comp) => {
                  const cell = HEATMAP_DATA.find((d) => d.division === div && d.competency === comp);
                  const score = cell ? cell.score : 70;
                  return (
                    <td
                      key={comp}
                      className="p-1 border border-slate-200 text-center"
                      onMouseEnter={() => cell && setActiveCell(cell)}
                      onMouseLeave={() => setActiveCell(null)}
                    >
                      <div
                        className={`py-2 px-1 rounded-md text-xs font-mono font-bold transition-transform hover:scale-105 cursor-pointer shadow-2xs border ${getScoreColor(score)}`}
                      >
                        {score}%
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Interactive Cell Info & Legend */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
        <div className="flex items-center space-x-3">
          <span className="text-[11px] font-bold text-slate-600">Density Scale:</span>
          <div className="flex items-center space-x-1.5 font-mono text-[10px]">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-bold">&ge;80% Ready</span>
            <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold">70-79% Proficient</span>
            <span className="px-2 py-0.5 rounded bg-amber-500 text-slate-950 font-bold">65-69% Watch</span>
            <span className="px-2 py-0.5 rounded bg-rose-500 text-white font-bold">&lt;65% Gap</span>
          </div>
        </div>

        {activeCell ? (
          <div className="text-[11px] font-medium text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
            <strong>{activeCell.division} • {activeCell.competency}</strong>: {activeCell.score}% avg score • <strong>{activeCell.gapCount}</strong> critical/high gaps across {activeCell.officers} officials
          </div>
        ) : (
          <div className="text-[11px] text-slate-400 italic">
            Hover over any cell for division drill-down
          </div>
        )}
      </div>
    </div>
  );
};

// ==========================================
// 2. SKILL GAP DISTRIBUTION
// ==========================================
export const SKILL_GAP_DISTRIBUTION = [
  { name: 'Critical Gap (Gap ≥ 1.5)', value: 183, percentage: 15, color: '#e11d48', desc: 'Immediate intervention & hands-on practical task required' },
  { name: 'High Gap (1.0 ≤ Gap < 1.5)', value: 312, percentage: 25, color: '#f59e0b', desc: 'iGOT refresher course + scenario evaluation' },
  { name: 'Moderate Gap (0.5 ≤ Gap < 1.0)', value: 436, percentage: 35, color: '#3b82f6', desc: 'Routine procedural refresher quizzes' },
  { name: 'On Target / Low Gap (Gap < 0.5)', value: 317, percentage: 25, color: '#059669', desc: 'Field ready & verified credentials active' },
];

export const SkillGapDistributionChart: React.FC = () => {
  return (
    <div className="w-full">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={SKILL_GAP_DISTRIBUTION}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={4}
              dataKey="value"
            >
              {SKILL_GAP_DISTRIBUTION.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#ffffff" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: any, name: any) => [`${value} Officials`, name]}
              contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100">
        {SKILL_GAP_DISTRIBUTION.map((item) => (
          <div key={item.name} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-start space-x-2">
            <span className="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style={{ backgroundColor: item.color }} />
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="text-[11px] font-bold text-slate-800 truncate">{item.name.split(' (')[0]}</span>
                <span className="text-[11px] font-mono font-bold text-slate-900 shrink-0">{item.value}</span>
              </div>
              <p className="text-[10px] text-slate-500 truncate">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 3. TRAINING COMPLETION (76% OVERALL)
// ==========================================
export const TRAINING_COMPLETION_DATA = [
  { month: 'Oct 2025', completionRate: 58, practicalVerifications: 420, coursesCompleted: 610 },
  { month: 'Nov 2025', completionRate: 63, practicalVerifications: 540, coursesCompleted: 780 },
  { month: 'Dec 2025', completionRate: 67, practicalVerifications: 690, coursesCompleted: 890 },
  { month: 'Jan 2026', completionRate: 71, practicalVerifications: 810, coursesCompleted: 980 },
  { month: 'Feb 2026', completionRate: 74, practicalVerifications: 890, coursesCompleted: 1110 },
  { month: 'Mar 2026 (Current)', completionRate: 76, practicalVerifications: 948, coursesCompleted: 1248 },
];

export const TrainingCompletionChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={TRAINING_COMPLETION_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="completionGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1e3a8a" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#1e3a8a" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 10 }} />
          <YAxis domain={[0, 100]} unit="%" tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip
            formatter={(val: any) => [`${val}%`, 'Completion Rate']}
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Area
            type="monotone"
            dataKey="completionRate"
            name="Official Training Completion % (Current: 76%)"
            stroke="#1e3a8a"
            strokeWidth={2.5}
            fill="url(#completionGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

// ==========================================
// 4. BEFORE-AND-AFTER COMPETENCY (+18% NET IMPROVEMENT)
// ==========================================
export const BEFORE_AFTER_DATA = [
  { competency: 'Data Quality', pre: 54, post: 72, improvement: '+18%' },
  { competency: 'CAPI Scrutiny', pre: 61, post: 79, improvement: '+18%' },
  { competency: 'Python Automation', pre: 48, post: 67, improvement: '+19%' },
  { competency: 'GIS Analytics', pre: 52, post: 70, improvement: '+18%' },
  { competency: 'National Accounts', pre: 58, post: 75, improvement: '+17%' },
  { competency: 'Overall Average', pre: 54, post: 72, improvement: '+18%' },
];

export const BeforeAfterCompetencyChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={BEFORE_AFTER_DATA} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="competency" tick={{ fill: '#475569', fontSize: 10 }} />
          <YAxis domain={[0, 100]} unit="%" tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip
            formatter={(value: any, name: any) => [`${value}%`, name]}
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Bar dataKey="pre" name="Pre-Training Baseline (Avg: 54%)" fill="#94a3b8" radius={[4, 4, 0, 0]} />
          <Bar dataKey="post" name="Post-Training Verified (Avg: 72%, +18%)" fill="#059669" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ==========================================
// 5. MOST COMMON GAPS
// ==========================================
export const MOST_COMMON_GAPS = [
  { competency: 'Data Quality & Validation', officialsAffected: 312, severity: 'Critical', department: 'NSSO / FOD' },
  { competency: 'CAPI Exception Scrutiny', officialsAffected: 245, severity: 'Critical', department: 'FOD Field Units' },
  { competency: 'Python Statistical Pipelines', officialsAffected: 198, severity: 'High', department: 'NSSO / CPD' },
  { competency: 'GIS & Geospatial Analysis', officialsAffected: 174, severity: 'High', department: 'ESD / Survey Units' },
  { competency: 'National Accounts GVA Compilation', officialsAffected: 142, severity: 'High', department: 'NAD Head Office' },
  { competency: 'Cybersecurity & DPDP Act', officialsAffected: 88, severity: 'Medium', department: 'All Cadres' },
];

export const MostCommonGapsChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          layout="vertical"
          data={MOST_COMMON_GAPS}
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis type="number" tick={{ fill: '#475569', fontSize: 10 }} unit=" off." />
          <YAxis
            type="category"
            dataKey="competency"
            tick={{ fill: '#334155', fontSize: 10 }}
            width={140}
          />
          <Tooltip
            formatter={(val: any) => [`${val} Officials with Identified Gaps`, 'Volume']}
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }}
          />
          <Bar dataKey="officialsAffected" name="Officials with Gaps" fill="#e11d48" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ==========================================
// 6. DEPARTMENT COMPARISON
// ==========================================
export const DEPARTMENT_COMPARISON = [
  { department: 'NSSO', avgScore: 73, completionRate: 78, officials: 380, criticalGaps: 68 },
  { department: 'NAD', avgScore: 76, completionRate: 82, officials: 210, criticalGaps: 28 },
  { department: 'ESD', avgScore: 72, completionRate: 75, officials: 245, criticalGaps: 36 },
  { department: 'CPD', avgScore: 71, completionRate: 74, officials: 175, criticalGaps: 19 },
  { department: 'FOD', avgScore: 68, completionRate: 71, officials: 238, criticalGaps: 32 },
];

export const DepartmentComparisonChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={DEPARTMENT_COMPARISON} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="department" tick={{ fill: '#475569', fontSize: 11 }} />
          <YAxis domain={[0, 100]} unit="%" tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip
            formatter={(value: any, name: any) => [`${value}%`, name]}
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Bar dataKey="avgScore" name="Avg Competency Score %" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
          <Bar dataKey="completionRate" name="Training Completion Rate %" fill="#059669" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ==========================================
// 7. FUTURE SKILL DEMAND
// ==========================================
export const FUTURE_SKILL_DEMAND = [
  { skill: 'AI/ML for Statistics', demand: 98, readiness: 42, horizon: '2026-27' },
  { skill: 'GIS & Geospatial', demand: 96, readiness: 54, horizon: '2026-28' },
  { skill: 'Advanced Data Quality', demand: 95, readiness: 61, horizon: '2026-27' },
  { skill: 'Cloud Data Processing', demand: 94, readiness: 38, horizon: '2026-28' },
  { skill: 'Statistical Automation', demand: 93, readiness: 49, horizon: '2027' },
  { skill: 'Cybersecurity & DPDP', demand: 91, readiness: 65, horizon: '2026-28' },
];

export const FutureSkillDemandChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="75%" data={FUTURE_SKILL_DEMAND}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="skill" tick={{ fill: '#334155', fontSize: 9 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
          <Radar
            name="2026-2047 Demand Index"
            dataKey="demand"
            stroke="#1e3a8a"
            fill="#1e3a8a"
            fillOpacity={0.35}
          />
          <Radar
            name="Current Cadre Readiness %"
            dataKey="readiness"
            stroke="#d97706"
            fill="#d97706"
            fillOpacity={0.25}
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

// ==========================================
// 8. RECENT ASSESSMENT ACTIVITY
// ==========================================
export const RECENT_ACTIVITY_DATA = [
  { date: 'Day 1', quizzes: 28, practicals: 14, badges: 9 },
  { date: 'Day 5', quizzes: 34, practicals: 19, badges: 12 },
  { date: 'Day 10', quizzes: 45, practicals: 26, badges: 18 },
  { date: 'Day 15', quizzes: 52, practicals: 31, badges: 22 },
  { date: 'Day 20', quizzes: 68, practicals: 42, badges: 30 },
  { date: 'Day 25', quizzes: 74, practicals: 48, badges: 36 },
  { date: 'Day 30', quizzes: 86, practicals: 56, badges: 44 },
];

export const RecentAssessmentActivityChart: React.FC = () => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={RECENT_ACTIVITY_DATA} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="date" tick={{ fill: '#475569', fontSize: 10 }} />
          <YAxis tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Line type="monotone" dataKey="quizzes" name="Quizzes Attempted" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} />
          <Line type="monotone" dataKey="practicals" name="Practical Tasks Verified" stroke="#059669" strokeWidth={2} dot={{ r: 2 }} />
          <Line type="monotone" dataKey="badges" name="Credentials Awarded" stroke="#d97706" strokeWidth={2} dot={{ r: 2 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
