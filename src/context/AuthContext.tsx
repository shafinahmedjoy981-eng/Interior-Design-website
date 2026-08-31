import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  auth, 
  db, 
  googleProvider, 
  signInWithPopup, 
  signOut, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  onAuthStateChanged,
  doc, 
  getDoc, 
  setDoc,
  type FirebaseUser 
} from '../lib/firebase';
import { UserProfile, UserRole } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  firebaseUser: FirebaseUser | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signupWithEmail: (email: string, pass: string, name: string, role?: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  updateUserProfileData: (data: Partial<UserProfile>) => Promise<void>;
  loginAsDemoDesigner: () => void;
  loginAsDemoClient: () => void;
  isDesignerOrAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_DESIGNER: UserProfile = {
  uid: 'demo-designer-elena',
  email: 'elena.rostova@modforma.com',
  displayName: 'Elena Rostova',
  photoURL: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  role: 'designer',
  phone: '+91 98200 12345',
  city: 'Mumbai',
  bio: 'Principal Architect & Lead Curator at ModForma Home. Specializing in warm minimalism and luxury spatial planning.',
  createdAt: new Date().toISOString()
};

const DEMO_CLIENT: UserProfile = {
  uid: 'demo-client-priya',
  email: 'priya.singhania@gmail.com',
  displayName: 'Priya Singhania',
  photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  role: 'client',
  phone: '+91 98111 54321',
  city: 'Mumbai',
  bio: 'Homeowner exploring bespoke interior transformations and modern modular furniture.',
  createdAt: new Date().toISOString()
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<UserProfile | null>(() => {
    // Check saved demo user in session
    const savedDemo = sessionStorage.getItem('modforma_demo_user');
    if (savedDemo) {
      try {
        return JSON.parse(savedDemo);
      } catch {
        return null;
      }
    }
    return null;
  });
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser) {
        sessionStorage.removeItem('modforma_demo_user');
        try {
          const userDocRef = doc(db, 'users', fbUser.uid);
          const snap = await getDoc(userDocRef);
          if (snap.exists()) {
            setUser(snap.data() as UserProfile);
          } else {
            const newProfile: UserProfile = {
              uid: fbUser.uid,
              email: fbUser.email || '',
              displayName: fbUser.displayName || fbUser.email?.split('@')[0] || 'Member',
              photoURL: fbUser.photoURL || undefined,
              role: 'client',
              createdAt: new Date().toISOString()
            };
            await setDoc(userDocRef, newProfile);
            setUser(newProfile);
          }
        } catch (error) {
          console.warn('Firestore fetch user profile fallback:', error);
          setUser({
            uid: fbUser.uid,
            email: fbUser.email || '',
            displayName: fbUser.displayName || 'Member',
            photoURL: fbUser.photoURL || undefined,
            role: 'client',
            createdAt: new Date().toISOString()
          });
        }
      } else {
        const savedDemo = sessionStorage.getItem('modforma_demo_user');
        if (savedDemo) {
          try {
            setUser(JSON.parse(savedDemo));
          } catch {
            setUser(null);
          }
        } else {
          setUser(null);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const fbUser = result.user;
      const userDocRef = doc(db, 'users', fbUser.uid);
      const snap = await getDoc(userDocRef);
      if (!snap.exists()) {
        const newProfile: UserProfile = {
          uid: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || 'Design Enthusiast',
          photoURL: fbUser.photoURL || undefined,
          role: 'client',
          createdAt: new Date().toISOString()
        };
        await setDoc(userDocRef, newProfile);
        setUser(newProfile);
      } else {
        setUser(snap.data() as UserProfile);
      }
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const loginWithEmail = async (email: string, pass: string) => {
    setLoading(true);
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const userDocRef = doc(db, 'users', res.user.uid);
      const snap = await getDoc(userDocRef);
      if (snap.exists()) {
        setUser(snap.data() as UserProfile);
      }
    } catch (err: any) {
      console.error('Email signin error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const signupWithEmail = async (email: string, pass: string, name: string, role: UserRole = 'client') => {
    setLoading(true);
    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(res.user, { displayName: name });
      const newProfile: UserProfile = {
        uid: res.user.uid,
        email,
        displayName: name,
        role,
        createdAt: new Date().toISOString()
      };
      await setDoc(doc(db, 'users', res.user.uid), newProfile);
      setUser(newProfile);
    } catch (err: any) {
      console.error('Email signup error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    sessionStorage.removeItem('modforma_demo_user');
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Sign out warning:', err);
    }
    setUser(null);
    setFirebaseUser(null);
  };

  const updateUserProfileData = async (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    if (firebaseUser) {
      try {
        await setDoc(doc(db, 'users', user.uid), updated, { merge: true });
      } catch (err) {
        console.warn('Could not update Firestore user doc:', err);
      }
    } else {
      sessionStorage.setItem('modforma_demo_user', JSON.stringify(updated));
    }
  };

  const loginAsDemoDesigner = () => {
    sessionStorage.setItem('modforma_demo_user', JSON.stringify(DEMO_DESIGNER));
    setUser(DEMO_DESIGNER);
  };

  const loginAsDemoClient = () => {
    sessionStorage.setItem('modforma_demo_user', JSON.stringify(DEMO_CLIENT));
    setUser(DEMO_CLIENT);
  };

  const isDesignerOrAdmin = user?.role === 'designer' || user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        firebaseUser,
        loading,
        loginWithGoogle,
        loginWithEmail,
        signupWithEmail,
        logout,
        updateUserProfileData,
        loginAsDemoDesigner,
        loginAsDemoClient,
        isDesignerOrAdmin
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
