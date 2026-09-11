import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import { Competency, CadreHeatmapRegion } from '../../types';

interface CompetencyRadarChartProps {
  competencies: Competency[];
}

export const CompetencyRadarChart: React.FC<CompetencyRadarChartProps> = ({ competencies }) => {
  const data = competencies.map((c) => ({
    name: c.name.length > 20 ? c.name.substring(0, 18) + '...' : c.name,
    fullName: c.name,
    current: c.currentLevel,
    required: c.requiredLevel,
    fullMark: 4,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="name" tick={{ fill: '#475569', fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 4]} tick={{ fontSize: 10 }} />
          <Radar
            name="Current Level"
            dataKey="current"
            stroke="#1e3a8a"
            fill="#1e3a8a"
            fillOpacity={0.4}
          />
          <Radar
            name="Required Benchmark"
            dataKey="required"
            stroke="#d97706"
            fill="#d97706"
            fillOpacity={0.2}
          />
          <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface ZoneComparisonChartProps {
  regions: CadreHeatmapRegion[];
}

export const ZoneComparisonChart: React.FC<ZoneComparisonChartProps> = ({ regions }) => {
  const data = regions.map((r) => ({
    zone: r.zone,
    avgScore: r.avgCompetencyScore,
    verifiedRate: r.verifiedRate,
    officers: r.officersCount,
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="zone" tick={{ fill: '#475569', fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Bar dataKey="avgScore" name="Avg Competency %" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
          <Bar dataKey="verifiedRate" name="Verified Rate %" fill="#059669" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

interface RetentionCurveChartProps {
  days: number;
}

export const RetentionCurveChart: React.FC<RetentionCurveChartProps> = ({ days }) => {
  const data = [
    { day: 0, retention: 100 },
    { day: 30, retention: 86 },
    { day: 60, retention: 74 },
    { day: 90, retention: 63 },
    { day: 120, retention: 54 },
    { day: 180, retention: 41 },
    { day: 365, retention: 25 },
  ];

  return (
    <div className="w-full h-48">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 15, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="day" tick={{ fontSize: 10 }} unit="d" />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
          <Line
            type="monotone"
            dataKey="retention"
            name="Skill Retention"
            stroke="#e11d48"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CadreBarChart: React.FC<{ data: any[] }> = ({ data }) => {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="regionName" tick={{ fill: '#475569', fontSize: 10 }} />
          <YAxis domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
          <Legend wrapperStyle={{ fontSize: '11px' }} />
          <Bar dataKey="averageCompetencyScore" name="Avg Competency %" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
          <Bar dataKey="officersWithCriticalGaps" name="Critical Gaps Count" fill="#e11d48" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DecayCurveChart: React.FC<{
  competencyName: string;
  daysSincePractice: number;
}> = ({ competencyName, daysSincePractice }) => {
  const data = [
    { day: 0, retention: 100 },
    { day: 15, retention: 91 },
    { day: 30, retention: 82 },
    { day: 60, retention: 68 },
    { day: 90, retention: 56 },
    { day: 120, retention: 47 },
    { day: 180, retention: 38 },
  ];

  return (
    <div className="w-full h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 20, left: -15, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="day" unit="d" tick={{ fontSize: 10 }} />
          <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 10 }} />
          <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', fontSize: '11px', border: '1px solid #cbd5e1' }} />
          <Line
            type="monotone"
            dataKey="retention"
            name={`${competencyName} Retention %`}
            stroke="#e11d48"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
