import React, { useState } from 'react';
import { MapPin, Filter, Download, ArrowUpRight } from 'lucide-react';
import { cadreRegionalData } from '../../data/mockData';
import { CadreHeatmapRegion } from '../../types';
import { Table } from '../../components/common/Table';
import { Button } from '../../components/common/Button';

export const CadreHeatmapPage: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [regions, setRegions] = useState<CadreHeatmapRegion[]>(cadreRegionalData);

  const filteredRegions = selectedZone === 'All'
    ? regions
    : regions.filter((r) => r.zone === selectedZone);

  const columns = [
    {
      header: 'Regional Zone',
      accessor: 'regionName' as keyof CadreHeatmapRegion,
      render: (r: CadreHeatmapRegion) => (
        <div className="flex items-center space-x-2 font-bold text-slate-900">
          <MapPin className="w-3.5 h-3.5 text-blue-900 shrink-0" />
          <span>{r.regionName}</span>
        </div>
      ),
    },
    {
      header: 'Cadre Strength',
      accessor: 'officersCount' as keyof CadreHeatmapRegion,
      render: (r: CadreHeatmapRegion) => (
        <span className="font-mono text-slate-700">{r.officersCount} Officers</span>
      ),
    },
    {
      header: 'Avg Competency Index',
      accessor: 'avgCompetencyScore' as keyof CadreHeatmapRegion,
      render: (r: CadreHeatmapRegion) => (
        <div className="flex items-center space-x-2">
          <span className="font-bold text-blue-950 font-mono">{r.avgCompetencyScore}%</span>
          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-900 rounded-full"
              style={{ width: `${r.avgCompetencyScore}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      header: 'Verified Task Rate',
      accessor: 'verifiedRate' as keyof CadreHeatmapRegion,
      render: (r: CadreHeatmapRegion) => (
        <span className="font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
          {r.verifiedRate}%
        </span>
      ),
    },
    {
      header: 'Top Urgent Skill Gap',
      accessor: 'topGapCompetency' as keyof CadreHeatmapRegion,
      render: (r: CadreHeatmapRegion) => (
        <span className="text-amber-800 font-medium">{r.topGapCompetency}</span>
      ),
    },
    {
      header: 'Action',
      render: (r: CadreHeatmapRegion) => (
        <Button
          variant="outline"
          size="sm"
          onClick={() => alert(`Scheduled NSSTA Special Calibration Clinic for ${r.regionName}`)}
        >
          Schedule Clinic
        </Button>
      ),
      className: 'text-right',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                National Cadre Competency Heatmap
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Geospatial and zonal distribution of verified statistical capability across all MoSPI Field Operations Divisions and State Directorates of Economics & Statistics (DES).
            </p>
          </div>

          <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-lg text-xs">
            {['All', 'North', 'South', 'East', 'West', 'North-East'].map((z) => (
              <button
                key={z}
                onClick={() => setSelectedZone(z)}
                className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${
                  selectedZone === z
                    ? 'bg-white text-blue-950 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {z}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Table<CadreHeatmapRegion>
        data={filteredRegions}
        columns={columns}
        keyExtractor={(r) => r.regionName}
        searchPlaceholder="Filter zones or top gap skills..."
        searchFilter={(item, q) =>
          item.regionName.toLowerCase().includes(q) ||
          item.topGapCompetency.toLowerCase().includes(q)
        }
        pageSize={10}
      />
    </div>
  );
};
