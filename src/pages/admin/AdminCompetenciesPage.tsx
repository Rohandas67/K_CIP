import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Layers, 
  Search, 
  Filter, 
  Award, 
  ShieldCheck, 
  BookOpen, 
  GraduationCap, 
  CheckCircle2, 
  ChevronRight,
  Building2,
  FileSpreadsheet
} from 'lucide-react';
import { mockOfficers } from '../../data/mockData';
import { Competency, CompetencyLevel } from '../../types';
import { Button } from '../../components/common/Button';

export const AdminCompetenciesPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCadre, setSelectedCadre] = useState<'All' | 'SSS' | 'ISS'>('All');

  // Collect all unique competencies across mock officers
  const allCompetenciesMap = new Map<string, Competency>();
  mockOfficers.forEach((o) => {
    o.competencies.forEach((c) => {
      if (!allCompetenciesMap.has(c.name)) {
        allCompetenciesMap.set(c.name, c);
      }
    });
  });
  const uniqueCompetencies = Array.from(allCompetenciesMap.values());

  const filteredCompetencies = uniqueCompetencies.filter((c) => {
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Cadre Statistical Competency Master Repository
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Official FRAC Competency Architecture for India's Official Statistical System. Benchmarks standard operational capability requirements across Domain, Functional, and Behavioral categories.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate('/admin/skill-gaps')}
            >
              <span>View Cadre Gaps</span>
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

      {/* Level Benchmarks Reference Card */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
            Level 1: Novice
          </span>
          <h4 className="text-xs font-bold text-slate-800">Basic Field Familiarity</h4>
          <p className="text-[11px] text-slate-500">Supervised schedule filling and primary tabulation awareness.</p>
        </div>

        <div className="p-3.5 bg-blue-50/60 rounded-xl border border-blue-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-900 block">
            Level 2: Working
          </span>
          <h4 className="text-xs font-bold text-blue-950">Procedural Scrutinizer</h4>
          <p className="text-[11px] text-blue-900/80">Independent schedule scrutiny, CAPI exception resolution, and imputation.</p>
        </div>

        <div className="p-3.5 bg-indigo-50/60 rounded-xl border border-indigo-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block">
            Level 3: Competent
          </span>
          <h4 className="text-xs font-bold text-indigo-950">Field Lead / Analyst</h4>
          <p className="text-[11px] text-indigo-900/80">National Accounts compilation, survey design calibration, and variance estimation.</p>
        </div>

        <div className="p-3.5 bg-amber-50/60 rounded-xl border border-amber-200 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
            Level 4: Expert
          </span>
          <h4 className="text-xs font-bold text-amber-950">Directorate Advisor</h4>
          <p className="text-[11px] text-amber-900/80">Methodological policymaking, AI/satellite model architecture, and SNA revisions.</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search statistical competencies, descriptions, or standards..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
          />
        </div>

        <div className="flex items-center space-x-2 text-xs">
          <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-lg">
            {['All', 'Domain', 'Functional', 'Behavioral'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-md font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat ? 'bg-white text-blue-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Competencies Master List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="divide-y divide-slate-100">
          {filteredCompetencies.map((comp) => (
            <div
              key={comp.id}
              className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    {comp.category}
                  </span>
                  <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                    {comp.name}
                  </h3>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {comp.description}
                </p>

                {comp.iGotCourseTitle && (
                  <div className="text-[11px] text-blue-900 font-medium flex items-center space-x-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Mapped Course: {comp.iGotCourseTitle}</span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-3 shrink-0 self-end md:self-auto">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">
                    Cadre Requirement
                  </span>
                  <span className="text-xs font-mono font-bold text-blue-900">
                    Target: Level {comp.requiredLevel}
                  </span>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/admin/skill-gaps')}
                  className="text-xs"
                >
                  <span>View Cadre Distribution</span>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
