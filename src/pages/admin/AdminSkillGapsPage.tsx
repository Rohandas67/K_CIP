import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingDown, 
  AlertTriangle, 
  MapPin, 
  Filter, 
  Users, 
  Building2, 
  BarChart3, 
  ArrowRight,
  Sparkles,
  Download
} from 'lucide-react';
import { regionalCadreData } from '../../data/mockData';
import { RegionalGapData } from '../../types';
import { Button } from '../../components/common/Button';
import { MetricCard } from '../../components/common/Card';
import { CadreBarChart } from '../../components/common/Charts';

export const AdminSkillGapsPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [cadreFilter, setCadreFilter] = useState<'All' | 'SSS' | 'ISS'>('All');

  const filteredRegions = regionalCadreData.filter(
    (r) => selectedZone === 'All' || r.regionName === selectedZone
  );

  const totalOfficers = regionalCadreData.reduce((acc, r) => acc + r.totalOfficers, 0);
  const totalWithCriticalGaps = regionalCadreData.reduce((acc, r) => acc + r.officersWithCriticalGaps, 0);
  const overallAvgIndex = Math.round(
    regionalCadreData.reduce((acc, r) => acc + r.averageCompetencyScore, 0) / regionalCadreData.length
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <TrendingDown className="w-5 h-5 text-rose-600" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Cadre Skill Gap Diagnostics & Zonal Disparity
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Real-time intelligence on competency deficits across the 5 MoSPI Operational Zones and DES State Directorates. Directly informs NSSTA residential training capacity allocation.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/competencies')}
            >
              <span>Competency Standards</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => navigate('/admin/training-effectiveness')}
            >
              <span>Training Effectiveness</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard
          label="Total Statistical Personnel Monitored"
          value={totalOfficers.toLocaleString()}
          subtext="MoSPI FOD, SDRD, NAD & DES"
          icon={<Users className="w-4 h-4 text-blue-900" />}
        />
        <MetricCard
          label="Officers with Critical Gaps (Deficit ≥ 2)"
          value={totalWithCriticalGaps.toLocaleString()}
          subtext={`${Math.round((totalWithCriticalGaps / totalOfficers) * 100)}% of active field workforce`}
          icon={<AlertTriangle className="w-4 h-4 text-rose-600" />}
          trend={{ value: 'Priority TNA Required', isPositive: false }}
        />
        <MetricCard
          label="Systemic Competency Index"
          value={`${overallAvgIndex}%`}
          subtext="National Statistical Benchmark: 80%"
          icon={<BarChart3 className="w-4 h-4 text-emerald-600" />}
          trend={{ value: '+3.2% vs Q3', isPositive: true }}
        />
      </div>

      {/* Zonal Analysis Chart & Breakdown */}
      <div className="grid lg:grid-cols-12 gap-6">
        
        {/* Left 7 cols: Regional Comparison Chart */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Competency Readiness by MoSPI Zone
              </h3>
              <p className="text-[11px] text-slate-500">
                Average competency score (%) vs percentage of officers facing critical gaps
              </p>
            </div>

            <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-lg text-xs">
              {['All', 'North', 'South', 'West', 'East', 'North-East'].map((z) => (
                <button
                  key={z}
                  onClick={() => setSelectedZone(z === 'All' ? 'All' : `${z} Zone`)}
                  className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                    (selectedZone === 'All' && z === 'All') || selectedZone === `${z} Zone`
                      ? 'bg-white text-blue-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>

          <CadreBarChart data={filteredRegions} />
        </div>

        {/* Right 5 cols: Critical Deficit Hotspots */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              High Priority Zonal Deficits
            </h3>
            <span className="text-[10px] uppercase font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded">
              Immediate Action
            </span>
          </div>

          <div className="space-y-3">
            {filteredRegions.map((region) => (
              <div
                key={region.regionName}
                className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-900" />
                    <h4 className="text-xs font-bold text-slate-900">
                      {region.regionName}
                    </h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-rose-600">
                    {region.officersWithCriticalGaps} Deficits
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                    Highest Deficit Competencies:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {region.topGapCompetencies.map((gap, gIdx) => (
                      <span
                        key={gIdx}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200"
                      >
                        {gap}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>Workforce: {region.totalOfficers}</span>
                  <span className="font-bold text-emerald-700">Index: {region.averageCompetencyScore}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
