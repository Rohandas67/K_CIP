import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Sparkles, 
  Upload,
  ArrowRight
} from 'lucide-react';
import { OfficerProfile } from '../../types';
import { Button } from '../../components/common/Button';
import { PersonalizedCourseRecommendations } from '../../components/courses/PersonalizedCourseRecommendations';

interface RecommendationsPageProps {
  currentOfficer: OfficerProfile;
}

export const RecommendationsPage: React.FC<RecommendationsPageProps> = ({ currentOfficer }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const defaultComp = searchParams.get('competency') || 'All';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        {/* Tricolor edge accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-400 text-blue-950 font-mono">
                RECOMMENDATION ENGINE
              </span>
              <span className="text-xs text-slate-300">
                FRAC Framework • {currentOfficer.cadre} Cadre
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight mt-1">
              Personalized Course Recommendation Engine
            </h1>
            <p className="text-xs text-slate-300 mt-1 max-w-3xl leading-relaxed">
              Algorithmic recommendations calibrated against the competency deficits of {currentOfficer.name}. Analyzes competency gap, role relevance, department priority, course level, prerequisites, and learning history.
            </p>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              onClick={() => navigate('/upload-material')}
            >
              <Upload className="w-3.5 h-3.5 mr-1 text-amber-300" />
              <span>Upload Manuals</span>
            </Button>
            <Button
              variant="primary"
              size="sm"
              className="bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold"
              onClick={() => navigate('/quiz-generator')}
            >
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              <span>Generate Grounded Quiz</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Personalized Course Recommendations Engine Component */}
      <PersonalizedCourseRecommendations
        userId={currentOfficer.id}
        defaultCompetencyFilter={defaultComp}
        onSelectCourse={(course) => {
          navigate(`/quiz-generator?competency=${encodeURIComponent(course.competency)}`);
        }}
      />
    </div>
  );
};
