import React, { useState } from 'react';
import { X, Mail, Lock, User, Sparkles, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'signin'
}) => {
  const { 
    loginWithGoogle, 
    loginWithEmail, 
    signupWithEmail, 
    loginAsDemoDesigner, 
    loginAsDemoClient 
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('client');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (mode === 'signin') {
        await loginWithEmail(email, password);
      } else {
        if (!name.trim()) throw new Error('Please provide your full name.');
        await signupWithEmail(email, password, name, role);
      }
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Google Sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="auth-modal-backdrop" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div 
        id="auth-modal-card"
        className="relative w-full max-w-md bg-[#FAF9F6] rounded-2xl shadow-2xl border border-[#E7E2D8] overflow-hidden"
      >
        {/* Top Header */}
        <div className="bg-[#0C1A24] px-8 pt-8 pb-6 text-white relative">
          <button
            id="auth-modal-close-btn"
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center space-x-2 text-[#C5A059] mb-1.5 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ModForma Studio Access</span>
          </div>
          
          <h2 className="text-2xl font-serif-luxury font-medium">
            {mode === 'signin' ? 'Welcome Back' : 'Create Your Account'}
          </h2>
          <p className="text-sm text-gray-300 mt-1 font-light">
            {mode === 'signin' 
              ? 'Access your saved projects, custom consultations & furniture orders' 
              : 'Join to save dream spaces, consult with designers, and track collections'}
          </p>
        </div>

        <div className="p-8">
          {/* Quick Demo Switchers for Instant Testing */}
          <div className="mb-6 bg-[#F3EFE6] p-3.5 rounded-xl border border-[#E2DBD0]">
            <p className="text-xs font-semibold text-[#6C5E51] uppercase tracking-wider mb-2.5 flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-[#005B60]" />
              Quick One-Click Demo Access
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="demo-designer-btn"
                type="button"
                onClick={() => {
                  loginAsDemoDesigner();
                  onClose();
                }}
                className="px-3 py-2 text-xs font-medium text-white bg-[#005B60] hover:bg-[#00484C] rounded-lg transition text-left flex flex-col"
              >
                <span className="font-semibold">Elena Rostova</span>
                <span className="text-[10px] text-teal-100 opacity-90">Lead Designer (CMS Access)</span>
              </button>
              
              <button
                id="demo-client-btn"
                type="button"
                onClick={() => {
                  loginAsDemoClient();
                  onClose();
                }}
                className="px-3 py-2 text-xs font-medium text-[#1E252B] bg-white hover:bg-gray-50 border border-[#D5CEC2] rounded-lg transition text-left flex flex-col"
              >
                <span className="font-semibold">Priya Singhania</span>
                <span className="text-[10px] text-gray-500">Client / Homeowner</span>
              </button>
            </div>
          </div>

          {/* Google Sign In */}
          <button
            id="google-signin-btn"
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="w-full flex items-center justify-center space-x-3 px-4 py-3 bg-white border border-[#D5CEC2] hover:border-gray-400 hover:bg-gray-50 text-[#1E252B] rounded-xl font-medium text-sm transition shadow-sm"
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

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E2DBD0]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-[#FAF9F6] px-3 text-gray-500 font-medium tracking-wider">
                Or with email
              </span>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                    <input
                      id="signup-name-input"
                      type="text"
                      required
                      placeholder="e.g. Vikram Batra"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5CEC2] rounded-xl text-sm focus:outline-none focus:border-[#005B60] focus:ring-1 focus:ring-[#005B60]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    I am joining as
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole('client')}
                      className={`py-2 px-3 text-xs rounded-xl border text-center font-medium transition ${
                        role === 'client'
                          ? 'bg-[#005B60] text-white border-[#005B60]'
                          : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                      }`}
                    >
                      Client / Homeowner
                    </button>
                    <button
                      type="button"
                      onClick={() => setRole('designer')}
                      className={`py-2 px-3 text-xs rounded-xl border text-center font-medium transition ${
                        role === 'designer'
                          ? 'bg-[#005B60] text-white border-[#005B60]'
                          : 'bg-white text-gray-700 border-[#D5CEC2] hover:bg-gray-50'
                      }`}
                    >
                      Interior Designer
                    </button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  id="auth-email-input"
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5CEC2] rounded-xl text-sm focus:outline-none focus:border-[#005B60] focus:ring-1 focus:ring-[#005B60]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
                <input
                  id="auth-password-input"
                  type="password"
                  required
                  placeholder="••••••••"
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5CEC2] rounded-xl text-sm focus:outline-none focus:border-[#005B60] focus:ring-1 focus:ring-[#005B60]"
                />
              </div>
            </div>

            <button
              id="auth-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 bg-[#0C1A24] hover:bg-[#162C3D] text-white font-medium text-sm rounded-xl transition shadow-md hover:shadow-lg disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : mode === 'signin' ? 'Sign In to Account' : 'Create ModForma Profile'}
            </button>
          </form>

          <div className="mt-5 text-center">
            <p className="text-xs text-gray-600">
              {mode === 'signin' ? "Don't have an account yet?" : 'Already have an account?'}{' '}
              <button
                id="auth-toggle-mode-btn"
                type="button"
                onClick={() => {
                  setError(null);
                  setMode(mode === 'signin' ? 'signup' : 'signin');
                }}
                className="text-[#005B60] font-semibold hover:underline ml-1"
              >
                {mode === 'signin' ? 'Sign Up' : 'Sign In'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
