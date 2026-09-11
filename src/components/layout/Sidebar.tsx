import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Award,
  BookOpen,
  GraduationCap,
  Clock,
  Compass,
  Building2,
  MapPin,
  CheckSquare,
  FileText,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Sparkles,
  TrendingDown,
  Upload,
} from 'lucide-react';
import { OfficerProfile } from '../../types';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  currentOfficer: OfficerProfile;
  onOpenPassport: () => void;
  onCloseMobile?: () => void;
}

interface NavItem {
  name: string;
  path: string;
  icon: React.ComponentType<any>;
  badge?: string;
  count?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentOfficer,
  onOpenPassport,
  onCloseMobile,
}) => {
  const location = useLocation();
  const { userProfile } = useAuth();

  const displayName = userProfile?.name || currentOfficer.name;
  const displayDesignation = userProfile?.designation || (userProfile?.role === 'admin' ? 'Cadre Administrator' : currentOfficer.designation);
  const displayRole = userProfile?.role || 'employee';

  const employeeNav: NavItem[] = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Competencies', path: '/competencies', icon: Layers },
    { name: 'Skill Gaps', path: '/skill-gaps', icon: TrendingDown, badge: 'Gaps' },
    { name: 'Recommendations', path: '/recommendations', icon: GraduationCap },
    { name: 'Upload Material', path: '/upload-material', icon: Upload },
    { name: 'Quiz Generator', path: '/quiz-generator', icon: BookOpen },
    { name: 'Practical Task', path: '/practical-task', icon: Award, badge: 'Core' },
    { name: 'Skill Health Monitor', path: '/skill-health', icon: Clock },
  ];

  const adminNav: NavItem[] = [
    { name: 'Admin Overview', path: '/admin', icon: Building2 },
    { name: 'Cadre Competencies', path: '/admin/competencies', icon: Layers },
    { name: 'Admin Skill Gaps', path: '/admin/skill-gaps', icon: MapPin },
    { name: 'Training Effectiveness', path: '/admin/training-effectiveness', icon: FileText },
    { name: 'Future Skills (2047)', path: '/admin/future-skills', icon: Compass },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col h-full border-r border-slate-800 select-none">
      {/* Tricolor Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center border border-amber-400 shadow-md shrink-0">
          <ShieldCheck className="w-6 h-6 text-amber-300" />
        </div>
        <div className="overflow-hidden">
          <div className="flex items-center space-x-1">
            <span className="text-sm font-extrabold tracking-tight text-white">K-CIP</span>
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 font-mono">
              SIH26101
            </span>
          </div>
          <p className="text-[10px] text-slate-400 truncate mt-0.5">
            Karmayogi Competency Platform
          </p>
        </div>
      </div>

      {/* Navigation Links Area */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Officer Space */}
        <div>
          <span className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Official Portal
          </span>
          <nav className="mt-2 space-y-1">
            {employeeNav.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-blue-800 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
                    <span className="truncate">{item.name}</span>
                  </div>
                  {item.badge && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${
                      item.badge === 'Core' ? 'bg-emerald-600 text-white' : 'bg-rose-500 text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Cadre Administration & Supervisors */}
        <div>
          <span className="px-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
            Cadre Directorate (NSSTA)
          </span>
          <nav className="mt-2 space-y-1">
            {adminNav.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition-all group ${
                    isActive
                      ? 'bg-blue-800 text-white shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 truncate">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-amber-300' : 'text-slate-400 group-hover:text-slate-200'}`} />
                    <span className="truncate">{item.name}</span>
                  </div>
                  {item.count && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-amber-400 text-blue-950">
                      {item.count}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Passport Banner */}
        <div className="p-3 bg-gradient-to-br from-blue-950 to-slate-900 rounded-xl border border-blue-800/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-amber-300">
              Verified Credential
            </span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </div>
          <p className="text-[11px] text-slate-300">
            {currentOfficer.verifiedBadgesCount} Verified Badges on official ledger
          </p>
          <button
            onClick={() => {
              onOpenPassport();
              if (onCloseMobile) onCloseMobile();
            }}
            className="w-full py-1.5 bg-amber-400 hover:bg-amber-300 text-blue-950 font-bold text-[11px] rounded-lg transition-all flex items-center justify-center space-x-1 shadow-xs cursor-pointer"
          >
            <span>View Digital Passport</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Footer Profile Snippet */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/40">
        <div className="flex items-center space-x-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-900 text-white font-bold text-xs flex items-center justify-center border border-slate-700 shrink-0">
            {displayName.split(' ').map(n => n[0]).slice(0, 2).join('')}
          </div>
          <div className="overflow-hidden flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white truncate">{displayName}</span>
              <span className={`text-[8px] font-mono font-bold uppercase px-1 py-0.2 rounded shrink-0 ml-1 ${
                displayRole === 'admin' ? 'bg-amber-400/20 text-amber-300' : 'bg-emerald-400/20 text-emerald-300'
              }`}>
                {displayRole}
              </span>
            </div>
            <div className="text-[10px] text-slate-400 truncate">{displayDesignation}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};
