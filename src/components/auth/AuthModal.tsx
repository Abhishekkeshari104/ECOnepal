import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Phone, MapPin, AlertTriangle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login, register, googleSignIn } = useAuth();
  const [mode, setMode] = useState<'LOGIN' | 'REGISTER'>('LOGIN');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>('CITIZEN');
  const [phone, setPhone] = useState('');
  const [wardNumber, setWardNumber] = useState<number>(1);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      if (mode === 'LOGIN') {
        await login(email, password);
      } else {
        await register({
          name,
          email,
          password,
          role,
          phone,
          wardNumber,
          municipality: 'Kathmandu Metropolitan City',
        });
      }
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      await googleSignIn();
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Google authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
      <div
        id="auth-modal"
        className="relative w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden border border-slate-200"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold tracking-tight">
              {mode === 'LOGIN' ? 'Sign In to Eco Nepal' : 'Create Civic Identity Account'}
            </h3>
            <p className="text-xs text-emerald-200 mt-0.5">
              {mode === 'LOGIN'
                ? 'Access your municipal solid waste reporting portal'
                : 'Join community cleanliness efforts in Nepal'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-emerald-200 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-4 p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Google Sign-in Button */}
          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="w-full py-2 px-4 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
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
            <span>Continue with Google Account</span>
          </button>

          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-2 text-[10px] uppercase font-bold text-slate-400 absolute">
              or credentials
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            {mode === 'REGISTER' && (
              <>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Full Citizen Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900"
                    />
                    <UserIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Account Role</label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900 font-medium"
                    >
                      <option value="CITIZEN">Citizen</option>
                      <option value="COLLECTOR">Field Collector</option>
                      <option value="ADMIN">Municipal Admin</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Ward Number</label>
                    <select
                      value={wardNumber}
                      onChange={(e) => setWardNumber(parseInt(e.target.value, 10))}
                      className="w-full p-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900 font-medium"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 16, 32].map((w) => (
                        <option key={w} value={w}>
                          Ward {w}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Mobile Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+977 98XXXXXXXX"
                      className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900"
                    />
                    <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900"
                />
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-8 pr-3 py-2 border border-slate-300 rounded-md focus:ring-1 focus:ring-emerald-800 focus:outline-hidden text-slate-900"
                />
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white font-semibold rounded-md shadow-xs transition-colors cursor-pointer border border-emerald-950"
            >
              {loading
                ? 'Processing...'
                : mode === 'LOGIN'
                ? 'Sign In to Portal'
                : 'Complete Registration'}
            </button>
          </form>

          {/* Toggle Login/Register */}
          <div className="text-center pt-2 text-xs text-slate-500">
            {mode === 'LOGIN' ? (
              <p>
                Don't have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('REGISTER')}
                  className="text-emerald-800 font-semibold hover:underline cursor-pointer"
                >
                  Register here
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('LOGIN')}
                  className="text-emerald-800 font-semibold hover:underline cursor-pointer"
                >
                  Sign in here
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
