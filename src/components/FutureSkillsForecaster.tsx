import React, { useState } from 'react';
import { 
  Sparkles, 
  Compass, 
  Satellite, 
  Database, 
  TrendingUp, 
  ShieldCheck, 
  ExternalLink,
  BookOpen,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { futureSkillsData } from '../data/mockData';
import { FutureSkill, OfficerProfile } from '../types';
import { apiService } from '../services/api';

interface FutureSkillsForecasterProps {
  currentOfficer: OfficerProfile;
}

export const FutureSkillsForecaster: React.FC<FutureSkillsForecasterProps> = ({
  currentOfficer,
}) => {
  const [skills, setSkills] = useState<FutureSkill[]>(futureSkillsData);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [selectedDivision, setSelectedDivision] = useState<string>(currentOfficer.division);

  const handleGenerateRoadmap = async () => {
    setIsGenerating(true);
    try {
      const res = await apiService.getFutureSkills(selectedDivision);
      if (res.forecast && res.forecast.length > 0) {
        setSkills(res.forecast);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <Compass className="w-5 h-5 text-indigo-700" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                Future Statistical Competencies & Modernization Horizon
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Anticipating skill demands for India's 2047 Viksit Bharat statistical governance: satellite crop estimation, high-frequency nowcasting, big data pipelines, and privacy-preserving microdata.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-indigo-50 text-indigo-800 rounded-full border border-indigo-200">
              Viksit Bharat 2047 Roadmap
            </span>
          </div>
        </div>
      </div>

      {/* Control / Generator Bar */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 rounded-xl p-5 text-white shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              MoSPI Division Specific Forecasting
            </span>
            <h2 className="text-sm font-bold">
              Current Division: <span className="text-amber-200">{selectedDivision}</span>
            </h2>
            <p className="text-xs text-slate-300 max-w-xl">
              Select an official division to project emerging competencies required for upcoming statistical modernization reforms.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <select
              value={selectedDivision}
              onChange={(e) => setSelectedDivision(e.target.value)}
              className="text-xs font-semibold bg-slate-800 text-white border border-slate-700 rounded-lg px-3 py-2"
            >
              <option>Field Operations Division (FOD)</option>
              <option>National Accounts Division (NAD)</option>
              <option>Price & Cost of Living Division (CPD)</option>
              <option>Economic Statistics Division (ESD)</option>
              <option>National Statistical Systems Training Academy (NSSTA)</option>
            </select>

            <button
              id="generate-future-skills-btn"
              onClick={handleGenerateRoadmap}
              disabled={isGenerating}
              className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-blue-950 rounded-lg text-xs font-bold flex items-center space-x-2 shadow-sm transition-all disabled:opacity-50 shrink-0"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-950 border-t-transparent rounded-full animate-spin" />
                  <span>Forecasting...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-950" />
                  <span>Scan Emerging Skills</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Future Skills Grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {skills.map((skill, idx) => (
          <div
            key={skill.id || idx}
            className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-800 border border-indigo-100">
                  {skill.domain || 'Statistical Modernization'}
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 flex items-center space-x-1">
                  <Calendar className="w-3 h-3 text-slate-500" />
                  <span>{skill.horizon}</span>
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900 leading-snug">
                  {skill.skillName}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {skill.description}
                </p>
              </div>

              {/* Relevance Meter */}
              <div className="space-y-1 pt-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 font-medium">Strategic Relevance Score:</span>
                  <span className="font-bold text-indigo-900 font-mono">{skill.relevanceScore || 92}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-700 to-indigo-600 rounded-full"
                    style={{ width: `${skill.relevanceScore || 92}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Preparation Strategy Box */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                  Recommended Learning Trajectory:
                </span>
                <p className="text-slate-700 mt-0.5 text-[11px] leading-snug">
                  {skill.suggestedPreparation}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-[11px] font-medium flex items-center space-x-1">
                  {skill.iGOTModuleAvailable ? (
                    <span className="text-emerald-700 flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Available on iGOT Karmayogi</span>
                    </span>
                  ) : (
                    <span className="text-amber-700 flex items-center space-x-1">
                      <span>In Curriculum Pipeline at NSSTA</span>
                    </span>
                  )}
                </span>

                <a
                  href="https://igotkarmayogi.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1 text-[11px] font-semibold text-blue-900 hover:text-blue-800 flex items-center space-x-1"
                >
                  <span>Explore on iGOT</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
