import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { ShieldCheck, Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: React.ReactElement;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const { userProfile, loading, currentUser } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-950 border border-amber-400/40 flex items-center justify-center shadow-lg animate-pulse">
          <ShieldCheck className="w-6 h-6 text-amber-300" />
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
          <Loader2 className="w-4 h-4 animate-spin text-blue-900" />
          <span>Verifying Karmayogi Security Session...</span>
        </div>
      </div>
    );
  }

  // Not signed in
  if (!currentUser && !userProfile) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role validation
  if (allowedRoles && userProfile && !allowedRoles.includes(userProfile.role)) {
    // If employee attempts to visit admin route
    if (userProfile.role === 'employee') {
      return <Navigate to="/dashboard" replace />;
    }
    // If admin attempts to visit employee route without permission
    if (userProfile.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
  }

  return children;
};
