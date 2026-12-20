import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User as FirebaseUser,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

export interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: string | null;
  loginWithEmail: (email: string, password: string) => Promise<UserProfile>;
  registerWithEmail: (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    details?: Partial<UserProfile>
  ) => Promise<UserProfile>;
  loginWithGoogle: (preferredRole?: UserRole) => Promise<UserProfile>;
  loginAsDemo: (role: 'employee' | 'admin') => Promise<UserProfile>;
  logout: () => Promise<void>;
  updateProfileData: (data: Partial<UserProfile>) => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Default demo users config
export const DEMO_USERS = {
  employee: {
    email: 'officer.arun@mospi.gov.in',
    password: import.meta.env.VITE_DEMO_EMPLOYEE_PASSWORD || '',
    name: 'Arun Sharma, SSO',
    role: 'employee' as UserRole,
    designation: 'Senior Statistical Officer',
    cadreNumber: 'SSS-2021-0892',
    department: 'MoSPI FOD Regional Office (Jaipur)',
  },
  admin: {
    email: 'director.admin@mospi.gov.in',
    password: import.meta.env.VITE_DEMO_ADMIN_PASSWORD || '',
    name: 'Dr. K. S. Rao',
    role: 'admin' as UserRole,
    designation: 'Cadre Controller & Director (Training)',
    cadreNumber: 'ISS-1998-0041',
    department: 'NSSTA Greater Noida / MoSPI Hqrs',
  },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load user profile from Firestore
  const fetchUserProfile = async (uid: string, fallbackUser?: FirebaseUser | null): Promise<UserProfile | null> => {
    const userDocRef = doc(db, 'users', uid);
    try {
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        const data = snap.data() as UserProfile;
        return data;
      }
      
      // If profile does not exist yet (e.g. initial Google sign-in)
      if (fallbackUser) {
        const isEmailAdmin = (fallbackUser.email || '').toLowerCase().includes('admin');
        const role: UserRole = isEmailAdmin ? 'admin' : 'employee';
        const newProfile: UserProfile = {
          id: uid,
          email: fallbackUser.email || `${uid}@kcip.gov.in`,
          name: fallbackUser.displayName || (isEmailAdmin ? 'Cadre Administrator' : 'Statistical Officer'),
          role,
          designation: isEmailAdmin ? 'Cadre Controller' : 'Statistical Officer',
          department: 'Ministry of Statistics & PI',
          cadreNumber: isEmailAdmin ? 'ISS-ADMIN-01' : 'SSS-OFFICER-01',
          avatarUrl: fallbackUser.photoURL || undefined,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        await setDoc(userDocRef, newProfile);

        // If admin, record in admin collection too
        if (role === 'admin') {
          try {
            await setDoc(doc(db, 'admins', uid), {
              userId: uid,
              email: newProfile.email,
              grantedAt: new Date().toISOString(),
            });
          } catch (e) {
            console.warn('Could not write to admins registry:', e);
          }
        }

        return newProfile;
      }
      return null;
    } catch (err) {
      console.error('Error fetching user profile from Firestore:', err);
      // Fallback local profile if network or permissions restrict direct read
      if (fallbackUser) {
        const isEmailAdmin = (fallbackUser.email || '').toLowerCase().includes('admin');
        return {
          id: uid,
          email: fallbackUser.email || '',
          name: fallbackUser.displayName || 'Authorized Officer',
          role: isEmailAdmin ? 'admin' : 'employee',
          designation: isEmailAdmin ? 'Cadre Controller' : 'Statistical Officer',
          department: 'MoSPI',
          cadreNumber: 'NIC-AUTH-01',
        };
      }
      return null;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        try {
          const profile = await fetchUserProfile(user.uid, user);
          setUserProfile(profile);
        } catch (e) {
          console.error(e);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Email and Password Login
  const loginWithEmail = async (email: string, password: string): Promise<UserProfile> => {
    setError(null);
    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      let profile = await fetchUserProfile(cred.user.uid, cred.user);
      if (!profile) {
        const isEmailAdmin = email.toLowerCase().includes('admin');
        profile = {
          id: cred.user.uid,
          email: cred.user.email || email,
          name: isEmailAdmin ? 'Cadre Administrator' : 'Statistical Officer',
          role: isEmailAdmin ? 'admin' : 'employee',
          designation: isEmailAdmin ? 'Director (Cadre)' : 'Senior Statistical Officer',
          department: 'MoSPI',
        };
      }
      setUserProfile(profile);
      return profile;
    } catch (err: any) {
      const message = err.message || 'Authentication failed. Please check your credentials.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // Email Registration
  const registerWithEmail = async (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    details?: Partial<UserProfile>
  ): Promise<UserProfile> => {
    setError(null);
    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      const newProfile: UserProfile = {
        id: cred.user.uid,
        email: email.trim(),
        name: name.trim(),
        role,
        designation: details?.designation || (role === 'admin' ? 'Cadre Director' : 'Statistical Officer'),
        cadreNumber: details?.cadreNumber || (role === 'admin' ? 'ISS-2024-ADM' : 'SSS-2024-REG'),
        department: details?.department || 'Ministry of Statistics & Programme Implementation',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      try {
        await setDoc(doc(db, 'users', cred.user.uid), newProfile);
        if (role === 'admin') {
          await setDoc(doc(db, 'admins', cred.user.uid), {
            userId: cred.user.uid,
            email: newProfile.email,
            grantedAt: new Date().toISOString(),
          });
        }
      } catch (err) {
        console.warn('Profile write warning:', err);
      }

      setUserProfile(newProfile);
      return newProfile;
    } catch (err: any) {
      const message = err.message || 'Registration failed.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // Google Sign-In
  const loginWithGoogle = async (preferredRole?: UserRole): Promise<UserProfile> => {
    setError(null);
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      const userDocRef = doc(db, 'users', user.uid);
      let existingSnap = null;
      try {
        existingSnap = await getDoc(userDocRef);
      } catch (e) {
        console.warn('Could not read existing doc:', e);
      }

      if (existingSnap && existingSnap.exists()) {
        const profile = existingSnap.data() as UserProfile;
        setUserProfile(profile);
        return profile;
      }

      // New profile for Google User
      const inferredRole: UserRole = preferredRole || 
        ((user.email || '').toLowerCase().includes('admin') ? 'admin' : 'employee');

      const newProfile: UserProfile = {
        id: user.uid,
        email: user.email || '',
        name: user.displayName || 'Authorized Officer',
        role: inferredRole,
        designation: inferredRole === 'admin' ? 'Cadre Controller' : 'Statistical Officer',
        department: 'MoSPI Official Portal',
        cadreNumber: inferredRole === 'admin' ? 'ISS-GOOG-ADM' : 'SSS-GOOG-EMP',
        avatarUrl: user.photoURL || undefined,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      try {
        await setDoc(userDocRef, newProfile);
        if (inferredRole === 'admin') {
          await setDoc(doc(db, 'admins', user.uid), {
            userId: user.uid,
            email: newProfile.email,
            grantedAt: new Date().toISOString(),
          });
        }
      } catch (err) {
        console.warn('Could not persist Google user profile to Firestore:', err);
      }

      setUserProfile(newProfile);
      return newProfile;
    } catch (err: any) {
      const message = err.message || 'Google Sign-In failed or was cancelled.';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // Login as Demo Account (Employee or Admin) with Firebase Auth
  const loginAsDemo = async (role: 'employee' | 'admin'): Promise<UserProfile> => {
    setError(null);
    setLoading(true);
    const demoConfig = DEMO_USERS[role];

    try {
      // Attempt sign in with existing demo account
      let cred;
      try {
        cred = await signInWithEmailAndPassword(auth, demoConfig.email, demoConfig.password);
      } catch (signErr: any) {
        // If user does not exist yet in this Firebase project, create it automatically!
        if (signErr.code === 'auth/user-not-found' || signErr.code === 'auth/invalid-credential') {
          try {
            cred = await createUserWithEmailAndPassword(auth, demoConfig.email, demoConfig.password);
          } catch (createErr: any) {
            // If already in use with different credential, sign in attempt retry or fallback
            throw createErr;
          }
        } else {
          throw signErr;
        }
      }

      const uid = cred.user.uid;
      const userProfileData: UserProfile = {
        id: uid,
        email: demoConfig.email,
        name: demoConfig.name,
        role: demoConfig.role,
        designation: demoConfig.designation,
        cadreNumber: demoConfig.cadreNumber,
        department: demoConfig.department,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Upsert profile in Firestore
      try {
        await setDoc(doc(db, 'users', uid), userProfileData, { merge: true });
        if (role === 'admin') {
          await setDoc(doc(db, 'admins', uid), {
            userId: uid,
            email: demoConfig.email,
            grantedAt: new Date().toISOString(),
          }, { merge: true });
        }
      } catch (fsErr) {
        console.warn('Firestore demo seed warning:', fsErr);
      }

      setUserProfile(userProfileData);
      return userProfileData;
    } catch (err: any) {
      console.warn('Firebase Demo Auth encountered issue, activating reliable fallback demo session:', err);
      // Fallback local session if Firebase Auth throws in preview environment
      const mockUid = `demo-${role}-${Date.now()}`;
      const fallbackProfile: UserProfile = {
        id: mockUid,
        email: demoConfig.email,
        name: demoConfig.name,
        role: demoConfig.role,
        designation: demoConfig.designation,
        cadreNumber: demoConfig.cadreNumber,
        department: demoConfig.department,
        createdAt: new Date().toISOString(),
      };
      setUserProfile(fallbackProfile);
      return fallbackProfile;
    } finally {
      setLoading(false);
    }
  };

  // Sign out
  const logout = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (err) {
      console.error('Firebase signout error:', err);
    } finally {
      setCurrentUser(null);
      setUserProfile(null);
    }
  };

  const updateProfileData = async (data: Partial<UserProfile>) => {
    if (!userProfile) return;
    const updated = { ...userProfile, ...data, updatedAt: new Date().toISOString() };
    setUserProfile(updated);
    try {
      await updateDoc(doc(db, 'users', userProfile.id), updated as any);
    } catch (e) {
      console.warn('Could not update Firestore profile:', e);
    }
  };

  const clearError = () => setError(null);

  const value = {
    currentUser,
    userProfile,
    loading,
    error,
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    loginAsDemo,
    logout,
    updateProfileData,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
