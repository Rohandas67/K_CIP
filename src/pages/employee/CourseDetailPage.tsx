import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  ArrowLeft, 
  Clock, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  ExternalLink, 
  Sparkles, 
  FileText, 
  Upload, 
  ShieldCheck,
  Building,
  Layers,
  Check
} from 'lucide-react';
import { coursesData, trainingDocuments } from '../../data/mockData';
import { OfficerProfile } from '../../types';
import { Button } from '../../components/common/Button';
import { ProgressBar } from '../../components/common/ProgressBar';

interface CourseDetailPageProps {
  currentOfficer: OfficerProfile;
}

export const CourseDetailPage: React.FC<CourseDetailPageProps> = ({ currentOfficer }) => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();

  const course = coursesData.find((c) => c.id === courseId) || coursesData[0];
  const [isEnrolled, setIsEnrolled] = useState(course.enrollmentStatus !== 'Not Started');
  const [progress, setProgress] = useState(course.progressPercentage || (course.enrollmentStatus === 'Enrolled' ? 45 : 0));

  // Find associated manual if any
  const matchedManual = trainingDocuments.find(d => 
    d.title.toLowerCase().includes(course.thumbnailBadge.toLowerCase()) || 
    course.title.toLowerCase().includes(d.category.toLowerCase())
  ) || trainingDocuments[0];

  const handleEnrollToggle = () => {
    setIsEnrolled(true);
    setProgress(15);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Breadcrumbs / Back */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/recommendations')}
          className="flex items-center space-x-1.5 text-xs font-semibold text-slate-600 hover:text-blue-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Recommendations</span>
        </button>

        <span className="text-xs font-mono text-slate-400">
          Course ID: {course.id}
        </span>
      </div>

      {/* Main Course Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3 flex-1">
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-900 border border-blue-200">
                {course.provider}
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                {course.format}
              </span>
              {course.mandatoryForCadre && (
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                  Mandatory Cadre Track
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
              {course.title}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
              {course.description}
            </p>

            <div className="pt-2 flex items-center space-x-4 text-xs text-slate-500 font-medium">
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{course.durationHours} Total Hours</span>
              </div>
              <div className="flex items-center space-x-1">
                <Layers className="w-4 h-4 text-slate-400" />
                <span>Target: {course.competencyTargeted} (Level {course.targetLevel})</span>
              </div>
            </div>
          </div>

          {/* Action Box */}
          <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 lg:w-72 shrink-0 space-y-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                Enrollment Status
              </span>
              <div className="flex items-center space-x-2">
                {progress >= 100 ? (
                  <span className="text-sm font-bold text-emerald-700 flex items-center space-x-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Completed & Certified</span>
                  </span>
                ) : isEnrolled ? (
                  <span className="text-sm font-bold text-blue-900">
                    Active on iGOT ({progress}%)
                  </span>
                ) : (
                  <span className="text-sm font-bold text-slate-700">
                    Not Enrolled Yet
                  </span>
                )}
              </div>
            </div>

            {isEnrolled && (
              <ProgressBar
                value={progress}
                label="Module Completion"
                size="sm"
              />
            )}

            <div className="space-y-2 pt-1">
              {!isEnrolled ? (
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleEnrollToggle}
                  className="w-full justify-center"
                >
                  <GraduationCap className="w-4 h-4 mr-1 text-amber-300" />
                  <span>Enroll in Course</span>
                </Button>
              ) : (
                <a
                  href={course.courseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 shadow-2xs transition-colors cursor-pointer block text-center"
                >
                  <span>Open iGOT Portal</span>
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                </a>
              )}

              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/upload-material?courseId=${course.id}`)}
                className="w-full justify-center border-slate-300 text-slate-700 text-xs"
              >
                <Upload className="w-3.5 h-3.5 mr-1 text-slate-500" />
                <span>Upload Manuals</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column: Syllabus & Verification Progression */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Detailed Curriculum Syllabus */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-5 h-5 text-blue-900" />
              <h2 className="text-base font-bold text-slate-900">
                Detailed Course Curriculum & Modules
              </h2>
            </div>

            <p className="text-xs text-slate-500">
              Structured learning units aligned with MoSPI NSSTA training guidelines and international statistical standards:
            </p>

            <div className="space-y-3 pt-2">
              {course.syllabusHighlights.map((topic, index) => (
                <div
                  key={index}
                  className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-start space-x-3.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {index + 1}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-slate-900">{topic}</h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      Detailed procedural instruction, standard operating procedures, and error imputation rules.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Manuals & Literature */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="w-5 h-5 text-emerald-700" />
                <h2 className="text-base font-bold text-slate-900">
                  Referenced MoSPI Manual & Source Grounding
                </h2>
              </div>
              <button
                onClick={() => navigate('/upload-material')}
                className="text-xs font-bold text-blue-900 hover:underline cursor-pointer"
              >
                Change Manual
              </button>
            </div>

            <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-950">
                  {matchedManual.title}
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-200/70 text-emerald-900">
                  {matchedManual.publishedYear} Official Release
                </span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                {matchedManual.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {matchedManual.keyTopics.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white text-emerald-900 border border-emerald-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Col: The Karmayogi Verification Ladder */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-xl p-5 text-white shadow-xs space-y-4">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold">2-Stage Verification Pipeline</h3>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              Under SIH26101, course completion alone does not elevate competency level. You must pass both stages:
            </p>

            {/* Stage 1 Box */}
            <div className="p-3.5 bg-white/10 rounded-lg border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-amber-300">Stage 1: Grounded Quiz</span>
                <span className="text-[10px] font-mono bg-blue-800 px-1.5 py-0.5 rounded">
                  80% Benchmark
                </span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Timed multiple-choice evaluation grounded strictly in MoSPI procedural manuals.
              </p>
              <Button
                variant="primary"
                size="sm"
                onClick={() => navigate(`/quiz-attempt?courseId=${course.id}`)}
                className="w-full justify-center bg-amber-400 text-blue-950 hover:bg-amber-300 font-bold text-xs"
              >
                <Sparkles className="w-3.5 h-3.5 mr-1" />
                <span>Start Grounded Quiz</span>
              </Button>
            </div>

            {/* Stage 2 Box */}
            <div className="p-3.5 bg-white/10 rounded-lg border border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-emerald-300">Stage 2: Workplace Task</span>
                <span className="text-[10px] font-mono bg-emerald-900 px-1.5 py-0.5 rounded text-emerald-200">
                  Rubric Scrutiny
                </span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Perform actual schedule scrutiny or price imputation on raw MoSPI datasets.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate(`/practical-task?courseId=${course.id}`)}
                className="w-full justify-center bg-white/10 text-white hover:bg-white/20 border-white/20 text-xs"
              >
                <Award className="w-3.5 h-3.5 mr-1 text-emerald-300" />
                <span>Start Practical Task</span>
              </Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
