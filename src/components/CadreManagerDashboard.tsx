import React, { useState } from 'react';
import { 
  Building2, 
  Users, 
  MapPin, 
  TrendingUp, 
  FileCheck, 
  Download, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowUpRight,
  Filter,
  BarChart3
} from 'lucide-react';
import { cadreRegionalData, initialOfficers, practicalTasks } from '../data/mockData';
import { CadreHeatmapRegion, OfficerProfile } from '../types';

export const CadreManagerDashboard: React.FC = () => {
  const [regions, setRegions] = useState<CadreHeatmapRegion[]>(cadreRegionalData);
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [isExportingTNA, setIsExportingTNA] = useState<boolean>(false);
  const [tnaExportSuccess, setTnaExportSuccess] = useState<boolean>(false);

  const filteredRegions = selectedZone === 'All' 
    ? regions 
    : regions.filter(r => r.zone === selectedZone);

  const totalOfficersTracked = regions.reduce((acc, r) => acc + r.officersCount, 0);
  const nationalAvgCompetency = Math.round(
    regions.reduce((acc, r) => acc + (r.avgCompetencyScore * r.officersCount), 0) / totalOfficersTracked
  );
  const nationalVerifiedRate = Math.round(
    regions.reduce((acc, r) => acc + (r.verifiedRate * r.officersCount), 0) / totalOfficersTracked
  );

  const handleExportTNA = () => {
    setIsExportingTNA(true);
    setTimeout(() => {
      setIsExportingTNA(false);
      setTnaExportSuccess(true);
      setTimeout(() => setTnaExportSuccess(false), 4000);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Cadre Competency Heatmap & NSSTA Directorate
              </h1>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 font-bold">
                Supervisor View
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              National aggregation across Subordinate Statistical Service (SSS), Indian Statistical Service (ISS), and State DES cadres. Evaluates regional verified competence and identifies training bottlenecks.
            </p>
          </div>

          <button
            id="export-tna-report-btn"
            onClick={handleExportTNA}
            disabled={isExportingTNA}
            className="px-4 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center space-x-2 shadow-xs transition-all disabled:opacity-50 shrink-0"
          >
            {isExportingTNA ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Generating TNA Report...</span>
              </>
            ) : (
              <>
                <Download className="w-4 h-4 text-amber-300" />
                <span>Export MoSPI TNA Report</span>
              </>
            )}
          </button>
        </div>

        {tnaExportSuccess && (
          <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800 flex items-center space-x-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              MoSPI Training Needs Analysis (TNA) for 2026-27 compiled successfully. Dispatched to NSSTA Academic Council.
            </span>
          </div>
        )}
      </div>

      {/* High-Level Cadre Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <span className="text-xs text-slate-500 block font-medium">Statistical Officials Enrolled</span>
          <span className="text-2xl font-extrabold text-blue-950 mt-1 block">
            {totalOfficersTracked.toLocaleString()}
          </span>
          <span className="text-[11px] text-emerald-700 font-semibold mt-1 block">
            Across 5 Zones & 32 State DES
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <span className="text-xs text-slate-500 block font-medium">National Competency Index</span>
          <span className="text-2xl font-extrabold text-blue-900 mt-1 block">
            {nationalAvgCompetency}%
          </span>
          <span className="text-[11px] text-blue-600 font-medium mt-1 block">
            Benchmark: 80% for Field Ready
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <span className="text-xs text-slate-500 block font-medium">Task Verification Rate</span>
          <span className="text-2xl font-extrabold text-emerald-700 mt-1 block">
            {nationalVerifiedRate}%
          </span>
          <span className="text-[11px] text-slate-500 mt-1 block">
            Practical Artifacts Verified
          </span>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <span className="text-xs text-slate-500 block font-medium">Critical Cadre Bottleneck</span>
          <span className="text-sm font-bold text-amber-800 mt-1.5 block truncate">
            CAPI & Microdata Scrutiny
          </span>
          <span className="text-[11px] text-amber-700 font-medium mt-0.5 block">
            340 Officials Pending Refresher
          </span>
        </div>
      </div>

      {/* Regional Heatmap Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <div>
            <h2 className="text-sm font-bold text-slate-900">Regional Competency Heatmap (Field Operations & DES)</h2>
            <p className="text-xs text-slate-500">Compare competency benchmarks across zones to direct NSSTA mobile training workshops.</p>
          </div>

          {/* Zone Selector */}
          <div className="flex items-center space-x-1 p-1 bg-slate-200/70 rounded-lg text-xs self-start sm:self-auto">
            {['All', 'North', 'South', 'East', 'West', 'North-East'].map((z) => (
              <button
                key={z}
                onClick={() => setSelectedZone(z)}
                className={`px-2.5 py-1 rounded-md font-medium transition-all ${
                  selectedZone === z
                    ? 'bg-white text-blue-950 font-bold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Regional Zone</th>
                <th className="py-3 px-4">Cadre Strength</th>
                <th className="py-3 px-4">Avg Competency Index</th>
                <th className="py-3 px-4">Verified Task Rate</th>
                <th className="py-3 px-4">Highest Urgency Skill Gap</th>
                <th className="py-3 px-4 text-right">Cadre Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRegions.map((r, i) => (
                <tr key={i} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center space-x-2">
                    <MapPin className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                    <span>{r.regionName}</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-700 font-mono font-medium">
                    {r.officersCount} Officers
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-blue-950 font-mono">{r.avgCompetencyScore}%</span>
                      <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-900 rounded-full"
                          style={{ width: `${r.avgCompetencyScore}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
                      {r.verifiedRate}%
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-amber-800 font-medium">
                    {r.topGapCompetency}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => alert(`Scheduled NSSTA Special Calibration Clinic for ${r.regionName}`)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200 transition-colors"
                    >
                      Schedule Clinic
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Supervisor Verification Queue */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Workplace Task Verification Approval Queue (Countersignature)
            </h3>
            <p className="text-xs text-slate-500">
              Submissions evaluated by K-CIP AI requiring final Cadre Supervisor countersignature for Level 2 & 3 credentialing.
            </p>
          </div>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
            2 Pending Review
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-xs">Shri Rajesh Meena (JSO - SSS-2022-8419)</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                  FOD Delhi
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Submitted 2 hrs ago</span>
              </div>
              <p className="text-xs text-slate-600">
                Task: <strong>PLFS Household Scrutiny: Detect Inconsistencies</strong> • AI Score: <strong className="text-emerald-700">88% (Level 2 Verified)</strong>
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => alert('Workplace task countersigned and verified on blockchain registry.')}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold"
              >
                Countersign & Issue Badge
              </button>
            </div>
          </div>

          <div className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-900 text-xs">Smt. Priya Sundaram (SSO - SSS-2018-4122)</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-100 text-blue-800">
                  NAD MoSPI
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Submitted 5 hrs ago</span>
              </div>
              <p className="text-xs text-slate-600">
                Task: <strong>Corporate Balance Sheet to GVA (SNA 2025)</strong> • AI Score: <strong className="text-emerald-700">92% (Level 3 Specialist)</strong>
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => alert('Corporate GVA compilation task approved.')}
                className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold"
              >
                Countersign & Issue Badge
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
