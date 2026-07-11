'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  HeartPulseIcon,
  GoogleIcon,
  Mail01Icon,
  LockPasswordIcon,
  EyeIcon,
  EyeOffIcon,
  ArrowRight01Icon,
  SecurityCheckIcon,
} from '@hugeicons/core-free-icons';

type SignInClientProps = {
  isGoogleConfigured: boolean;
  localAuthPassword: string | null;
};

export default function SignInClient({ isGoogleConfigured, localAuthPassword }: SignInClientProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCredentials(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const res = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError(localAuthPassword ? `Local login password is ${localAuthPassword}.` : 'Invalid email or password. Please try again.');
      return;
    }

    window.location.href = '/dashboard';
  }

  async function handleGoogle() {
    if (!isGoogleConfigured) {
      setError('Google sign-in is not configured yet. Add real Google OAuth credentials in .env.local and restart the dev server.');
      return;
    }

    setLoading(true);
    setError('');

    const response = await signIn('google', {
      callbackUrl: '/dashboard',
      redirect: false,
    });

    setLoading(false);

    if (response?.error) {
      setError('Google sign-in failed. Please try again or contact support.');
      return;
    }

    if (response?.url) {
      window.location.href = response.url;
    }
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans" style={{ fontFamily: 'Inter, sans-serif' }}>
      <aside className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-slate-950 px-14 py-16" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 40%, #0D3B36 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <span className="absolute -top-24 -right-24 h-72 w-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(13,148,136,0.2) 0%, transparent 72%)' }} />
          <span className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.16) 0%, transparent 72%)' }} />
        </div>
        <div className="relative mt-auto mb-auto space-y-10 text-white">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: 'linear-gradient(135deg, #0D9488, #6366F1)' }}>
              <HugeiconsIcon icon={HeartPulseIcon} size={22} color="white" strokeWidth={2} />
            </div>
            <span className="text-xl font-semibold tracking-tight">Nirogitanman</span>
          </div>

          <div className="space-y-4">
            <h2 className="text-4xl font-extrabold leading-tight">
              Your health,
              <span className="block bg-gradient-to-r from-teal-400 to-indigo-400 bg-clip-text text-transparent">
                reinvented for the digital age.
              </span>
            </h2>
            <p className="max-w-md text-sm leading-7 text-slate-300">
              Book doctor appointments, manage prescriptions, and access AI-powered wellness guidance from one secure healthcare hub.
            </p>
          </div>

          <div className="space-y-4">
            {[
              { icon: SecurityCheckIcon, text: 'End-to-end encrypted health data' },
              { icon: HeartPulseIcon, text: '1,200+ verified specialist doctors' },
              { icon: SecurityCheckIcon, text: '24/7 AI health support available' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-900/50 text-teal-300">
                  <HugeiconsIcon icon={item.icon} size={18} color="#14B8A6" strokeWidth={2} />
                </div>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <main className="flex-1 flex items-center justify-center bg-slate-50 px-6 py-12 sm:px-10">
        <div className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_30px_100px_rgba(15,23,42,0.08)] sm:p-10">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 text-white shadow-lg shadow-teal-500/20">
              <HugeiconsIcon icon={HeartPulseIcon} size={22} color="white" strokeWidth={2} />
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">Secure healthcare login</p>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">Welcome back.</h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">Sign in to access your doctor consultations, prescriptions, and AI health assistant.</p>
          </div>

          <button
            onClick={handleGoogle}
            disabled={loading || !isGoogleConfigured}
            className="group mb-5 flex w-full items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-300 hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-80"
            type="button"
            title={isGoogleConfigured ? 'Continue with Google' : 'Google OAuth credentials are not configured'}
          >
            <HugeiconsIcon icon={GoogleIcon} size={20} color="#EA4335" strokeWidth={1.5} />
            Continue with Google
          </button>

          <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-slate-400">
            <span className="h-px flex-1 bg-slate-200" />
            or sign in with email
            <span className="h-px flex-1 bg-slate-200" />
          </div>

          {error ? (
            <div role="alert" aria-live="assertive" className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          {localAuthPassword ? (
            <div className="mb-6 rounded-2xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-800">
              Local login: use your email with password <strong>{localAuthPassword}</strong>.
            </div>
          ) : null}

          <form onSubmit={handleCredentials} className="space-y-5">
            <label className="block text-sm font-semibold text-slate-700">
              Email address
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <HugeiconsIcon icon={Mail01Icon} size={18} color="#94A3B8" strokeWidth={1.8} />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-14 pr-4 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                  autoComplete="email"
                />
              </div>
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Password
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <HugeiconsIcon icon={LockPasswordIcon} size={18} color="#94A3B8" strokeWidth={1.8} />
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-14 pr-14 text-sm text-slate-900 outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-100"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-slate-700"
                  aria-label={showPass ? 'Hide password' : 'Show password'}
                >
                  <HugeiconsIcon icon={showPass ? EyeOffIcon : EyeIcon} size={18} color="#94A3B8" strokeWidth={1.8} />
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-75"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="white" strokeWidth={2.5} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            New here? <Link href="/auth/signup" className="font-semibold text-teal-700">Create an account</Link> to start your health journey.
          </p>
        </div>
      </main>
    </div>
  );
}
