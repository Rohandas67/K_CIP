import React, { useState, useRef, useEffect } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Bell,
  ChevronDown,
  ShieldCheck,
  User,
  LogOut,
  ExternalLink,
  Award,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Building,
} from 'lucide-react';
import { OfficerProfile, NotificationItem } from '../../types';
import { mockNotifications } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

interface TopbarProps {
  currentOfficer: OfficerProfile;
  officers: OfficerProfile[];
  onSelectOfficer: (officer: OfficerProfile) => void;
  onOpenMobileNav: () => void;
  onOpenPassport: () => void;
  geminiConfigured: boolean;
}

export const Topbar: React.FC<TopbarProps> = ({
  currentOfficer,
  officers,
  onSelectOfficer,
  onOpenMobileNav,
  onOpenPassport,
  geminiConfigured,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { userProfile, currentUser, logout } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isOfficerSwitcherOpen, setIsOfficerSwitcherOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const switcherRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setIsProfileOpen(false);
      }
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setIsOfficerSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  // Generate breadcrumbs from route path
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/') return [{ label: 'Official Portal' }, { label: 'Dashboard' }];
    if (path === '/competencies') return [{ label: 'Official Portal' }, { label: 'Competency Matrix' }];
    if (path === '/tasks') return [{ label: 'Official Portal' }, { label: 'Workplace Verification' }];
    if (path === '/courses') return [{ label: 'Official Portal' }, { label: 'iGOT Courses' }];
    if (path === '/assessments') return [{ label: 'Official Portal' }, { label: 'Source-Grounded Quizzes' }];
    if (path === '/decay-tracker') return [{ label: 'Official Portal' }, { label: 'Skill Decay Monitor' }];
    if (path === '/future-skills') return [{ label: 'Official Portal' }, { label: 'Future Skills (2047)' }];
    if (path === '/passport') return [{ label: 'Official Portal' }, { label: 'Digital Competency Passport' }];
    if (path === '/admin') return [{ label: 'Cadre Directorate' }, { label: 'Overview' }];
    if (path === '/admin/heatmap') return [{ label: 'Cadre Directorate' }, { label: 'Regional Heatmap' }];
    if (path === '/admin/approvals') return [{ label: 'Cadre Directorate' }, { label: 'Task Approvals Queue' }];
    if (path === '/admin/tna') return [{ label: 'Cadre Directorate' }, { label: 'MoSPI TNA Report' }];
    return [{ label: 'K-CIP' }, { label: 'Overview' }];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 lg:px-8 shadow-2xs">
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenMobileNav}
          className="lg:hidden p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumbs */}
        <nav className="hidden sm:flex items-center space-x-2 text-xs">
          <span className="text-slate-400 font-medium">{breadcrumbs[0].label}</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-900 font-bold">{breadcrumbs[1].label}</span>
        </nav>
      </div>

      {/* Right: Actions, Officer Switcher, Notifications, Profile */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        
        {/* AI Evaluation Status Label */}
        <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-900 text-[11px] font-semibold border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>AI Evaluation Prototype</span>
        </div>

        {/* Active Officer Switcher */}
        <div className="relative" ref={switcherRef}>
          <button
            onClick={() => setIsOfficerSwitcherOpen(!isOfficerSwitcherOpen)}
            className="flex items-center space-x-2 px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline text-slate-500 font-normal">Officer:</span>
            <span className="font-bold text-blue-900">{currentOfficer.name.split(' ')[0]} ({currentOfficer.cadre})</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
          </button>

          {isOfficerSwitcherOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-fadeIn">
              <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase">
                Simulate Cadre Profiles
              </div>
              {officers.map((officer) => (
                <button
                  key={officer.id}
                  onClick={() => {
                    onSelectOfficer(officer);
                    setIsOfficerSwitcherOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-xs flex items-center space-x-2.5 hover:bg-slate-50 transition-colors cursor-pointer ${
                    officer.id === currentOfficer.id ? 'bg-blue-50/70 border-l-3 border-blue-900' : ''
                  }`}
                >
                  <div className="w-7 h-7 rounded-md bg-blue-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {officer.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </div>
                  <div className="overflow-hidden">
                    <div className="font-bold text-slate-900 truncate">{officer.name}</div>
                    <div className="text-[10px] text-slate-500 truncate">
                      {officer.designation} • {officer.division}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 relative cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-white" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-fadeIn">
              <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">
                  Notifications ({unreadCount} unread)
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] text-blue-900 hover:underline font-semibold cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    onClick={() => {
                      if (n.actionUrl) {
                        navigate(n.actionUrl);
                        setIsNotifOpen(false);
                      }
                    }}
                    className={`p-3 text-xs hover:bg-slate-50 transition-colors cursor-pointer ${
                      !n.read ? 'bg-blue-50/40' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      {n.type === 'decay_warning' ? (
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      ) : n.type === 'task_approved' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <Clock className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                      )}
                      <div className="space-y-0.5 flex-1">
                        <div className="font-bold text-slate-900 text-[11px]">{n.title}</div>
                        <p className="text-[11px] text-slate-600 leading-snug">{n.description}</p>
                        <span className="text-[10px] text-slate-400 font-mono">{n.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative" ref={profileRef}>
          {(() => {
            const activeName = userProfile?.name || currentOfficer.name;
            const activeRole = userProfile?.role || 'employee';
            const initials = activeName.split(' ').map((n) => n[0]).slice(0, 2).join('');

            return (
              <>
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2.5 p-1.5 pl-3 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 transition-colors cursor-pointer"
                >
                  <div className="text-right hidden sm:block">
                    <div className="text-xs font-bold text-slate-900 leading-tight">
                      {activeName}
                    </div>
                    <div className="flex items-center justify-end space-x-1 mt-0.5">
                      <span className={`text-[9px] font-mono font-extrabold uppercase px-1.5 py-0.2 rounded border ${
                        activeRole === 'admin'
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                      }`}>
                        {activeRole}
                      </span>
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-lg bg-blue-950 text-white font-bold text-xs flex items-center justify-center border border-amber-400 shrink-0 shadow-xs">
                    {initials}
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 mr-0.5" />
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-2.5 border-b border-slate-100 bg-slate-50/70">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-slate-900 truncate max-w-[170px]">
                          {activeName}
                        </span>
                        <span className={`text-[9px] font-mono font-bold uppercase px-1.5 py-0.5 rounded border ${
                          activeRole === 'admin'
                            ? 'bg-amber-100 text-amber-900 border-amber-300'
                            : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                        }`}>
                          {activeRole}
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono mt-0.5 truncate">
                        {userProfile?.email || currentUser?.email || `${currentOfficer.employeeId}@mospi.gov.in`}
                      </div>
                      <div className="text-[10px] text-blue-950 font-medium mt-1 truncate">
                        {userProfile?.department || currentOfficer.division}
                      </div>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          onOpenPassport();
                          setIsProfileOpen(false);
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 cursor-pointer"
                      >
                        <Award className="w-4 h-4 text-emerald-600" />
                        <span>Digital Competency Passport</span>
                      </button>

                      {activeRole === 'admin' ? (
                        <button
                          onClick={() => {
                            navigate('/admin');
                            setIsProfileOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 cursor-pointer"
                        >
                          <Building className="w-4 h-4 text-blue-900" />
                          <span>Cadre Supervisor Console</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            navigate('/dashboard');
                            setIsProfileOpen(false);
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center space-x-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-blue-900" />
                          <span>Officer Dashboard</span>
                        </button>
                      )}
                    </div>

                    <div className="pt-1 border-t border-slate-100">
                      <a
                        href="https://igotkarmayogi.gov.in"
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                      >
                        <span>iGOT Bharat Portal</span>
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>

                      <button
                        onClick={async () => {
                          await logout();
                          setIsProfileOpen(false);
                          navigate('/login');
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 flex items-center space-x-2 cursor-pointer border-t border-slate-100"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>Sign Out / Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </>
            );
          })()}
        </div>

      </div>
    </header>
  );
};
