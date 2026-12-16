import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, LockKeyhole, LogIn, User, X } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setUsername('');
      setPassword('');
      setShowPassword(false);
      setError('');
      setSuccess(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (username === 'login' && password === 'login123') {
      setError('');
      setSuccess(true);
      onLoginSuccess();
      return;
    }
    setSuccess(false);
    setError('Incorrect username or password. Please try again.');
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-[#002147] px-5 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-400 text-[#002147]"><LockKeyhole className="h-5 w-5" /></span>
            <div><h2 id="login-title" className="font-bold">Bangalore University Login</h2><p className="text-xs text-slate-300">Authorized access</p></div>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 hover:bg-white/10" aria-label="Close login"><X className="h-5 w-5" /></button>
        </div>

        {success ? (
          <div className="p-7 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><LogIn className="h-6 w-6" /></div>
            <h3 className="text-lg font-bold text-slate-900">Login successful</h3>
            <p className="mt-2 text-sm text-slate-600">Welcome to the Bangalore University portal.</p>
            <button type="button" onClick={onClose} className="mt-3 rounded-lg bg-[#002147] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#073765]">Open Admin Dashboard</button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4 p-6">
            <div>
              <label htmlFor="bu-username" className="mb-1.5 block text-sm font-semibold text-slate-700">Username</label>
              <div className="relative"><User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="bu-username" autoFocus autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" placeholder="Enter username" required /></div>
            </div>
            <div>
              <label htmlFor="bu-password" className="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
              <div className="relative"><LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input id="bu-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-11 text-sm outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100" placeholder="Enter password" required /><button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
            </div>
            {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>}
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#002147] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#073765]"><LogIn className="h-4 w-4" /> Login</button>
          </form>
        )}
      </div>
    </div>
  );
};
