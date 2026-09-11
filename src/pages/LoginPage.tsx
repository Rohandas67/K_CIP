import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  Lock, 
  Mail, 
  User, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Award, 
  AlertCircle,
  Loader2,
  Sparkles,
  Fingerprint,
  Briefcase
} from 'lucide-react';
import { useAuth, DEMO_USERS } from '../contexts/AuthContext';
import { mockOfficers } from '../data/mockData';
import { OfficerProfile, UserRole } from '../types';
import { Button } from '../components/common/Button';

interface LoginPageProps {
  currentOfficer?: OfficerProfile;
  onSelectOfficer?: (officer: OfficerProfile) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  currentOfficer,
  onSelectOfficer,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { 
    userProfile, 
    loginWithEmail, 
    registerWithEmail, 
    loginWithGoogle, 
    loginAsDemo, 
    error: authError, 
    clearError 
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('employee');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  // If already logged in, redirect based on role
  useEffect(() => {
    if (userProfile) {
      if (userProfile.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    }
  }, [userProfile, navigate]);

  const handleRedirect = (roleToRedirect: UserRole) => {
    if (onSelectOfficer) {
      const matched = mockOfficers.find((o) => 
        o.id === (roleToRedirect === 'admin' ? 'officer-arun' : 'officer-priya')
      ) || mockOfficers[0];
      onSelectOfficer(matched);
    }

    if (roleToRedirect === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    clearError();
    setLoading(true);

    try {
      if (mode === 'signin') {
        const profile = await loginWithEmail(email, password);
        handleRedirect(profile.role);
      } else {
        const profile = await registerWithEmail(
          email,
          password,
          fullName || 'Official User',
          role,
          {
            designation: designation || (role === 'admin' ? 'Cadre Supervisor' : 'Statistical Officer'),
            department: department || 'Ministry of Statistics & Programme Implementation',
          }
        );
        handleRedirect(profile.role);
      }
    } catch (err: any) {
      setFormError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setFormError(null);
    clearError();
    setLoading(true);
    try {
      const profile = await loginWithGoogle(role);
      handleRedirect(profile.role);
    } catch (err: any) {
      setFormError(err.message || 'Google Sign-In failed or popup was closed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async (targetRole: 'employee' | 'admin') => {
    setFormError(null);
    clearError();
    setLoading(true);
    try {
      const profile = await loginAsDemo(targetRole);
      handleRedirect(profile.role);
    } catch (err: any) {
      setFormError(err.message || `Demo ${targetRole} sign-in failed.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-10 px-4 sm:px-6">
      <div className="w-full max-w-4xl grid md:grid-cols-5 gap-8 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
        
        {/* Left Side: National Branding & Overview */}
        <div className="md:col-span-2 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-8 text-white flex flex-col justify-between relative overflow-hidden">
          {/* Subtle Tricolor Ribbon */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-500 via-white to-emerald-600"></div>

          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center border border-amber-400 shadow-md">
                <ShieldCheck className="w-7 h-7 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xl font-extrabold tracking-tight text-white">K-CIP</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/30 font-mono">
                    SIH26101
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 font-medium">
                  Karmayogi Competency Intelligence
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-800">
              <span className="text-[11px] font-bold tracking-wider text-amber-400 uppercase">
                From Learning to Verified Competency
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Prototype for India's Official Statistical System under MoSPI, integrating iGOT Karmayogi FRAC benchmarks, AI-grounded assessments, and workplace scrutiny verification.
              </p>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Firebase Authentication & Firestore Persistent Profiles</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Role-Based Access Control (Employee & Admin)</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Subordinate Statistical Service (SSS) Aligned</span>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>MoSPI • NSSTA Greater Noida</span>
            <span className="font-mono">v2.4.0</span>
          </div>
        </div>

        {/* Right Side: Login & Registration */}
        <div className="md:col-span-3 p-8 space-y-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                  {mode === 'signin' ? 'Official Portal Sign In' : 'Create Officer Account'}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {mode === 'signin' 
                    ? 'Access your competency profile, workplace tasks, and learning pathways.'
                    : 'Register for national competency intelligence & verified passport.'}
                </p>
              </div>
              <span className="p-2 rounded-lg bg-blue-50 text-blue-900">
                <Fingerprint className="w-5 h-5" />
              </span>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="flex mt-4 p-1 bg-slate-100 rounded-lg border border-slate-200">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setFormError(null);
                  clearError();
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  mode === 'signin'
                    ? 'bg-white text-blue-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setFormError(null);
                  clearError();
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-white text-blue-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Register
              </button>
            </div>

            {/* Error Banner */}
            {(formError || authError) && (
              <div className="mt-4 p-3 bg-rose-50 border border-rose-200 rounded-lg flex items-start space-x-2 text-rose-800 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <div className="flex-1">
                  <span className="font-bold block">Authentication Notice:</span>
                  <span className="text-[11px] leading-relaxed">{formError || authError}</span>
                </div>
              </div>
            )}

            {/* 1-Click Demo Accounts Section */}
            <div className="mt-4 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  Instant Demo Access:
                </span>
                <span className="text-[10px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">
                  1-Click Test
                </span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleQuickDemo('employee')}
                  className="p-2.5 rounded-lg border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100/80 text-left transition-all cursor-pointer disabled:opacity-50 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-emerald-950">Demo Employee</span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-emerald-200 text-emerald-900">
                      /dashboard
                    </span>
                  </div>
                  <div className="text-[11px] text-emerald-800 font-medium truncate mt-0.5">
                    {DEMO_USERS.employee.name}
                  </div>
                  <div className="text-[10px] text-emerald-700/80 font-mono truncate">
                    {DEMO_USERS.employee.email}
                  </div>
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleQuickDemo('admin')}
                  className="p-2.5 rounded-lg border border-amber-200 bg-amber-50/70 hover:bg-amber-100/80 text-left transition-all cursor-pointer disabled:opacity-50 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-amber-950">Demo Admin</span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-200 text-amber-900">
                      /admin
                    </span>
                  </div>
                  <div className="text-[11px] text-amber-900 font-medium truncate mt-0.5">
                    {DEMO_USERS.admin.name}
                  </div>
                  <div className="text-[10px] text-amber-800/80 font-mono truncate">
                    {DEMO_USERS.admin.email}
                  </div>
                </button>
              </div>
            </div>

            {/* Email / Password Form */}
            <form onSubmit={handleEmailSubmit} className="mt-4 space-y-3.5">
              {mode === 'signup' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                        className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
                        placeholder="e.g. Arun Sharma"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      System Role
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole('employee')}
                        className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer ${
                          role === 'employee'
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        Employee (Officer)
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole('admin')}
                        className={`py-2 px-3 text-xs font-bold rounded-lg border text-center transition-all cursor-pointer ${
                          role === 'admin'
                            ? 'bg-amber-50 border-amber-500 text-amber-900'
                            : 'bg-white border-slate-200 text-slate-600'
                        }`}
                      >
                        Admin (Directorate)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Designation
                      </label>
                      <input
                        type="text"
                        value={designation}
                        onChange={(e) => setDesignation(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
                        placeholder="e.g. Senior Statistical Officer"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">
                        Department / Wing
                      </label>
                      <input
                        type="text"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
                        placeholder="e.g. MoSPI FOD"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Official Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900 font-mono"
                    placeholder="officer@mospi.gov.in"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                    className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:border-blue-900"
                    placeholder="At least 6 characters"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading}
                  className="w-full justify-center bg-blue-950 hover:bg-blue-900 text-white font-bold py-2.5"
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Processing Authentic Request...</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span>{mode === 'signin' ? 'Sign In with Email' : 'Register Officer Account'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>
              </div>
            </form>

            {/* Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-slate-400 text-[10px] font-mono font-bold">
                  OR USE GOOGLE SIGN-IN
                </span>
              </div>
            </div>

            {/* Google Sign-In Button */}
            <button
              type="button"
              disabled={loading}
              onClick={handleGoogleSignIn}
              className="w-full py-2.5 px-4 border border-slate-300 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold flex items-center justify-center space-x-2.5 shadow-2xs transition-all cursor-pointer disabled:opacity-50"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Secured via Firebase & MoSPI GovCloud</span>
            <span className="text-emerald-700 font-semibold flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              Auth v2.4 Active
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
