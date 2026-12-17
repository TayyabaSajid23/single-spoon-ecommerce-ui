import { useState } from "react";
import { X, Eye, EyeOff, ArrowRight, Phone } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

type AuthView = 'login' | 'signup' | 'otp' | 'forgot';

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [view, setView] = useState<AuthView>('login');
  const [showPass, setShowPass] = useState(false);
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });

  const handleOtpChange = (i: number, val: string) => {
    if (val.length > 1) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    if (val && i < 5) {
      const next = document.getElementById(`otp-${i + 1}`);
      next?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (view === 'login') { onSuccess(); onClose(); }
    else if (view === 'signup') setView('otp');
    else if (view === 'otp') { onSuccess(); onClose(); }
    else if (view === 'forgot') setView('otp');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-white rounded-2xl w-full max-w-[420px] shadow-2xl overflow-hidden">
        {/* Decorative Header */}
        <div className="bg-[#123524] px-8 pt-8 pb-10 relative overflow-hidden">
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#C9A227]/10 rounded-full" />
          <div className="absolute -bottom-8 -left-4 w-32 h-32 bg-white/5 rounded-full" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-white/20 transition-colors"
          >
            <X size={14} />
          </button>
          <div className="relative">
            <div className="font-playfair text-2xl text-white mb-1">
              {view === 'login' && 'Welcome back'}
              {view === 'signup' && 'Create account'}
              {view === 'otp' && 'Verify your number'}
              {view === 'forgot' && 'Reset password'}
            </div>
            <p className="text-white/50 text-sm">
              {view === 'login' && 'Sign in to your Single Spoon account'}
              {view === 'signup' && 'Join the Single Spoon community'}
              {view === 'otp' && `Enter the 6-digit code sent to ${form.phone || form.email}`}
              {view === 'forgot' && 'We\'ll send a reset link to your email'}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="px-8 py-6">
          {/* Social Login */}
          {(view === 'login' || view === 'signup') && (
            <div className="space-y-2.5 mb-6">
              <button className="w-full py-3 border border-[#123524]/12 rounded-xl flex items-center justify-center gap-3 text-sm text-[#123524] hover:bg-[#F8F5F0] transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
              <button className="w-full py-3 bg-black text-white rounded-xl flex items-center justify-center gap-3 text-sm hover:bg-black/90 transition-colors">
                <svg width="16" height="18" viewBox="0 0 814 1000" fill="white">
                  <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76 0-103.7 40.8-165.9 40.8s-105-57.8-155.5-127.4C46 376.6 0 248.5 0 127.7 0 57.8 28.3 0 78.5 0c37.8 0 71 25.2 97 25.2 24.7 0 61.6-26.5 107.2-26.5 16.5 0 79 1.3 134.2 56.5zM545.8 44.5C568.2 19.3 584.7 0 613.6 0c2.6 0 5.8 0 8.4.7-5.2 32.7-23.8 56.5-44.5 78.5-19.3 21.3-47.7 42-89.5 42-2 0-5.2 0-8.4-.7 5.2-29.3 22-55 66.2-76z"/>
                </svg>
                Continue with Apple
              </button>
            </div>
          )}

          {(view === 'login' || view === 'signup') && (
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-[#123524]/10" />
              <span className="text-[11px] text-[#123524]/35 uppercase tracking-widest">or</span>
              <div className="flex-1 h-px bg-[#123524]/10" />
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {view === 'signup' && (
              <div>
                <label className="block text-xs text-[#123524]/60 mb-1.5">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="Priya Sharma"
                  className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-transparent focus:border-[#C9A227]/40 transition-colors"
                />
              </div>
            )}

            {view !== 'otp' && (
              <div>
                <label className="block text-xs text-[#123524]/60 mb-1.5">
                  {view === 'signup' ? 'Email Address' : 'Email or Phone'}
                </label>
                <input
                  type={view === 'forgot' ? 'email' : 'text'}
                  required
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-transparent focus:border-[#C9A227]/40 transition-colors"
                />
              </div>
            )}

            {view === 'signup' && (
              <div>
                <label className="block text-xs text-[#123524]/60 mb-1.5">Phone Number</label>
                <div className="flex gap-2">
                  <div className="px-3 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] border border-transparent flex items-center gap-1 whitespace-nowrap">
                    🇮🇳 +91
                  </div>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                    placeholder="98765 43210"
                    className="flex-1 px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-transparent focus:border-[#C9A227]/40 transition-colors"
                  />
                </div>
              </div>
            )}

            {(view === 'login' || view === 'signup') && (
              <div>
                <label className="block text-xs text-[#123524]/60 mb-1.5">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 bg-[#F8F5F0] rounded-xl text-sm text-[#123524] placeholder:text-[#123524]/30 outline-none border border-transparent focus:border-[#C9A227]/40 transition-colors pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#123524]/35 hover:text-[#123524]/60 transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
            )}

            {/* OTP Input */}
            {view === 'otp' && (
              <div>
                <div className="flex justify-center gap-2.5 mb-3">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={e => handleOtpChange(i, e.target.value)}
                      className="w-11 h-12 text-center bg-[#F8F5F0] rounded-xl text-lg font-semibold text-[#123524] outline-none border-2 border-transparent focus:border-[#C9A227] transition-colors"
                    />
                  ))}
                </div>
                <p className="text-center text-xs text-[#123524]/40">
                  Didn't receive it?{' '}
                  <button type="button" className="text-[#C9A227] hover:underline">Resend OTP</button>
                </p>
              </div>
            )}

            {view === 'login' && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setView('forgot')}
                  className="text-xs text-[#C9A227] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 bg-[#123524] text-white rounded-xl text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#1a4a31] transition-all duration-200 active:scale-[0.98] mt-2"
            >
              {view === 'login' && 'Sign In'}
              {view === 'signup' && 'Create Account'}
              {view === 'otp' && 'Verify & Continue'}
              {view === 'forgot' && 'Send Reset Link'}
              <ArrowRight size={15} />
            </button>
          </form>

          {/* Toggle */}
          <div className="text-center mt-5 text-sm text-[#123524]/50">
            {view === 'login' ? (
              <>
                Don't have an account?{' '}
                <button className="text-[#C9A227] font-medium hover:underline" onClick={() => setView('signup')}>
                  Sign up
                </button>
              </>
            ) : view === 'signup' ? (
              <>
                Already have an account?{' '}
                <button className="text-[#C9A227] font-medium hover:underline" onClick={() => setView('login')}>
                  Sign in
                </button>
              </>
            ) : (
              <button className="text-[#C9A227] font-medium hover:underline" onClick={() => setView('login')}>
                ← Back to sign in
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
