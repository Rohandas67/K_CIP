import React from 'react';
import { 
  GraduationCap, 
  Clock, 
  ExternalLink, 
  CheckCircle2, 
  BookOpen, 
  Building,
  ArrowUpRight 
} from 'lucide-react';
import { CourseItem } from '../../types';
import { ProgressBar } from '../common/ProgressBar';
import { Badge } from '../common/Badge';

interface CourseCardProps {
  course: CourseItem;
  onEnroll?: (courseId: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onEnroll }) => {
  const isEnrolled = course.enrollmentStatus === 'Enrolled';
  const isCompleted = course.enrollmentStatus === 'Completed';

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs hover:border-slate-300 transition-all flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        {/* Top Badges */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center space-x-1.5 flex-wrap gap-1">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-100">
              {course.provider}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
              {course.format}
            </span>
            {course.mandatoryForCadre && (
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-200">
                Mandatory
              </span>
            )}
          </div>

          <div className="flex items-center text-xs text-slate-500 font-mono">
            <Clock className="w-3.5 h-3.5 mr-1" />
            <span>{course.durationHours} hrs</span>
          </div>
        </div>

        {/* Title and Targeted Competency */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 leading-snug">
            {course.title}
          </h3>
          <p className="text-[11px] text-blue-900 font-medium mt-1">
            Target Competency: {course.competencyTargeted} (Level {course.targetLevel})
          </p>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        {/* Syllabus Highlights */}
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Core Curriculum Highlights:
          </span>
          <ul className="space-y-1">
            {course.syllabusHighlights.map((item, idx) => (
              <li key={idx} className="text-[11px] text-slate-700 flex items-start space-x-1.5">
                <span className="text-blue-900 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Progress Bar if enrolled */}
        {isEnrolled && (
          <ProgressBar
            value={course.progressPercentage}
            label="Learning Progress on iGOT"
            size="sm"
          />
        )}
      </div>

      {/* Footer Actions */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
        <div>
          {isCompleted ? (
            <span className="text-xs font-bold text-emerald-700 flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Certified on iGOT</span>
            </span>
          ) : isEnrolled ? (
            <span className="text-xs font-semibold text-blue-900">
              In Progress ({course.progressPercentage}%)
            </span>
          ) : (
            <span className="text-xs text-slate-500">
              Cadre Recommended
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {!isEnrolled && !isCompleted && onEnroll && (
            <button
              onClick={() => onEnroll(course.id)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors cursor-pointer"
            >
              Enroll Now
            </button>
          )}

          <a
            href={course.courseUrl}
            target="_blank"
            rel="noreferrer"
            className="px-3.5 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-2xs transition-colors cursor-pointer"
          >
            <span>{isCompleted ? 'Review Modules' : isEnrolled ? 'Resume iGOT' : 'Open in iGOT'}</span>
            <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
          </a>
        </div>
      </div>
    </div>
  );
};
