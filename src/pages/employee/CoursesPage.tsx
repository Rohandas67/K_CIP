import React, { useState } from 'react';
import { GraduationCap, Search, Filter, ExternalLink, CheckCircle2 } from 'lucide-react';
import { coursesData } from '../../data/mockData';
import { CourseItem, OfficerProfile } from '../../types';
import { CourseCard } from '../../components/courses/CourseCard';

interface CoursesPageProps {
  currentOfficer: OfficerProfile;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ currentOfficer }) => {
  const [courses, setCourses] = useState<CourseItem[]>(coursesData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProvider, setSelectedProvider] = useState<string>('All');
  const [showMandatoryOnly, setShowMandatoryOnly] = useState(false);

  const handleEnroll = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? { ...c, enrollmentStatus: 'Enrolled', progressPercentage: 10 }
          : c
      )
    );
  };

  const filteredCourses = courses.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.competencyTargeted.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesProvider =
      selectedProvider === 'All' || c.provider.includes(selectedProvider);
    const matchesMandatory = !showMandatoryOnly || c.mandatoryForCadre;

    return matchesSearch && matchesProvider && matchesMandatory;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <GraduationCap className="w-5 h-5 text-blue-900" />
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">
                iGOT Karmayogi & NSSTA Training Catalog
              </h1>
            </div>
            <p className="text-xs text-slate-500 mt-1 max-w-3xl">
              Curated statistical learning modules mapped directly to FRAC competency benchmarks. Complete courses to qualify for practical workplace verification.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-900 rounded-full border border-blue-200">
              FRAC Aligned Modules
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses or targeted competencies..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-2 flex-wrap gap-2 text-xs">
          <div className="flex items-center space-x-1 p-1 bg-slate-100 rounded-lg">
            {['All', 'iGOT', 'NSSTA'].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedProvider(p)}
                className={`px-3 py-1 rounded-md font-medium transition-all cursor-pointer ${
                  selectedProvider === p
                    ? 'bg-white text-blue-950 font-bold shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowMandatoryOnly(!showMandatoryOnly)}
            className={`px-3 py-1.5 rounded-lg border font-semibold transition-all cursor-pointer ${
              showMandatoryOnly
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Mandatory Only
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onEnroll={handleEnroll}
          />
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-400 text-xs">
          No courses matching your filter criteria. Try clearing search filters.
        </div>
      )}
    </div>
  );
};
