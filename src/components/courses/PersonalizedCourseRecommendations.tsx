import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  Search, 
  Filter, 
  Sparkles, 
  Clock, 
  Building2, 
  ArrowRight, 
  CheckCircle2, 
  BookOpen, 
  Award, 
  ShieldCheck, 
  ExternalLink,
  Layers,
  Info,
  ChevronDown,
  ChevronUp,
  Tag
} from 'lucide-react';
import { Course, CourseRecommendation, UserCompetency } from '../../types';
import { 
  KcipDataService, 
  CourseRecommendationEngine, 
  DEMO_COURSES 
} from '../../services/kcipDataService';

interface PersonalizedCourseRecommendationsProps {
  userId?: string;
  defaultCompetencyFilter?: string;
  onSelectCourse?: (course: Course) => void;
}

export const PersonalizedCourseRecommendations: React.FC<PersonalizedCourseRecommendationsProps> = ({
  userId = 'user-anjali-sharma',
  defaultCompetencyFilter = 'All',
  onSelectCourse
}) => {
  const [recommendations, setRecommendations] = useState<CourseRecommendation[]>([]);
  const [selectedCompetency, setSelectedCompetency] = useState<string>(defaultCompetencyFilter);
  const [selectedProvider, setSelectedProvider] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>('course-1'); // default open first course
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadRecs = async () => {
      setLoading(true);
      try {
        const userComps = await KcipDataService.getUserCompetencies(userId);
        const courses = await KcipDataService.getCourses();
        const recs = CourseRecommendationEngine.getRecommendations(userComps, courses);
        setRecommendations(recs);
      } catch (err) {
        console.warn('Error computing recommendations:', err);
      } finally {
        setLoading(false);
      }
    };
    loadRecs();
  }, [userId]);

  const filteredRecs = recommendations.filter((rec) => {
    const matchesSearch =
      rec.course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.course.competency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rec.whyRecommended.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesComp =
      selectedCompetency === 'All' ||
      rec.course.competency.toLowerCase() === selectedCompetency.toLowerCase();

    const matchesProvider =
      selectedProvider === 'All' ||
      rec.course.provider.toLowerCase().includes(selectedProvider.toLowerCase());

    return matchesSearch && matchesComp && matchesProvider;
  });

  const toggleExpand = (courseId: string) => {
    setExpandedCourseId(expandedCourseId === courseId ? null : courseId);
  };

  return (
    <div className="space-y-6">
      {/* Official Simulated Notice Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start space-x-3 text-amber-900 shadow-2xs">
        <Info className="w-5 h-5 text-amber-600 mt-0.5 shrink-0" />
        <div className="text-xs space-y-1">
          <div className="font-bold flex items-center space-x-2">
            <span>Simulated iGOT Course Catalogue & Ranking Engine</span>
            <span className="text-[10px] bg-indigo-900 text-white font-mono px-2 py-0.5 rounded font-bold">
              iGOT Integration Simulation
            </span>
            <span className="text-[10px] bg-amber-200 text-amber-950 font-mono px-2 py-0.5 rounded font-semibold">
              Prototype Data
            </span>
          </div>
          <p className="text-amber-800 leading-relaxed">
            Course modules are indexed from the Karmayogi FRAC repository, NSSTA Greater Noida residential schedules, and TPAC masterclasses. Note: This prototype simulates the iGOT course integration layer in compliance with SIH26101 sandbox specifications.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 9 MoSPI & iGOT courses by title, topic, or gap..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Competency Filter */}
          <select
            value={selectedCompetency}
            onChange={(e) => setSelectedCompetency(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900 font-medium"
          >
            <option value="All">All Competencies</option>
            <option value="Data Quality">Data Quality (Gap: 1.9)</option>
            <option value="Python">Python (Gap: 1.5)</option>
            <option value="GIS">GIS (Gap: 1.2)</option>
            <option value="Survey Design">Survey Design (Gap: 0.8)</option>
            <option value="Sampling">Sampling (Gap: 0.5)</option>
            <option value="Data Visualization">Data Visualization (Gap: 1.1)</option>
            <option value="Cybersecurity">Cybersecurity (Gap: 0.2)</option>
          </select>

          {/* Provider Filter */}
          <select
            value={selectedProvider}
            onChange={(e) => setSelectedProvider(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900 font-medium"
          >
            <option value="All">All Providers</option>
            <option value="iGOT">iGOT Karmayogi</option>
            <option value="NSSTA">NSSTA Academy</option>
            <option value="TPAC">TPAC / Specialized</option>
          </select>
        </div>
      </div>

      {/* Courses List */}
      <div className="space-y-4">
        {filteredRecs.map((rec) => {
          const { course } = rec;
          const isExpanded = expandedCourseId === course.id;

          return (
            <div
              key={course.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-blue-300 transition-all shadow-2xs overflow-hidden"
            >
              {/* Card Header Row */}
              <div 
                onClick={() => toggleExpand(course.id)}
                className="p-5 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-blue-900 text-white font-mono">
                      {course.provider}
                    </span>
                    {course.isSimulatedCatalogue && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                        Simulated Catalogue
                      </span>
                    )}
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {course.competency}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                      {course.level} Level
                    </span>
                    <span className="text-[10px] text-slate-500 flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{course.duration}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {course.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-1 max-w-3xl">
                    {course.description}
                  </p>
                </div>

                {/* Score and Expand Toggle */}
                <div className="flex items-center space-x-4 shrink-0 self-end lg:self-auto">
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 uppercase block font-semibold">
                      Recommendation Match
                    </span>
                    <div className="flex items-baseline space-x-1 justify-end">
                      <span className="text-xl font-extrabold text-blue-900 font-mono">
                        {rec.score}%
                      </span>
                      <span className="text-[10px] text-emerald-600 font-bold">Fit</span>
                    </div>
                  </div>

                  <button 
                    className="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                    aria-label="Toggle Details"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expandable Comprehensive Metadata Panel */}
              {isExpanded && (
                <div className="p-5 bg-slate-50/80 border-t border-slate-200 space-y-4">
                  {/* Detailed Recommendation Breakdown Grid as requested */}
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    
                    {/* 1. Gap Addressed */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Gap Addressed
                      </span>
                      <p className="text-xs font-semibold text-rose-700">
                        {rec.gapAddressed}
                      </p>
                    </div>

                    {/* 2. Expected Improvement */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Expected Competency Improvement
                      </span>
                      <p className="text-xs font-semibold text-emerald-700">
                        {rec.expectedImprovement}
                      </p>
                    </div>

                    {/* 3. Role Relevance */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Role Relevance
                      </span>
                      <p className="text-xs text-slate-800">
                        {rec.roleRelevance}
                      </p>
                    </div>

                    {/* 4. Department Relevance */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Department Relevance
                      </span>
                      <p className="text-xs text-slate-800">
                        {rec.departmentRelevance}
                      </p>
                    </div>

                    {/* 5. Prerequisite Match */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Prerequisite Match
                      </span>
                      <p className="text-xs text-slate-800">
                        {rec.prerequisiteMatch}
                      </p>
                    </div>

                    {/* 6. Strategic Alignment */}
                    <div className="p-3 bg-white rounded-lg border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                        Strategic Alignment
                      </span>
                      <p className="text-xs text-slate-800">
                        {course.futureSkillRelevance || 'Core MoSPI Cadre Standard'}
                      </p>
                    </div>
                  </div>

                  {/* Why this course is recommended callout */}
                  <div className="p-3.5 bg-blue-50/70 rounded-lg border border-blue-200 space-y-1">
                    <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wider block flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Why This Course Is Recommended by K-CIP</span>
                    </span>
                    <p className="text-xs text-blue-950 leading-relaxed font-medium">
                      {rec.whyRecommended}
                    </p>
                  </div>

                  {/* Actions row */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[11px] text-slate-500">
                      Format: {course.level} Module &bull; Duration: {course.duration}
                    </span>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onSelectCourse?.(course)}
                        className="px-3.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition-colors flex items-center space-x-1.5 cursor-pointer"
                      >
                        <span>Enroll in Module</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
