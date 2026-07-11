'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';

type RegisterResponse = {
  success: boolean;
  error?: string;
};

export default function SignUpPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
    };

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as RegisterResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to create account');
      }

      setMessage('Account created. Redirecting to sign in...');
      setTimeout(() => router.push('/auth/signin'), 700);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to create account');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-8 shadow-[0_30px_100px_rgba(15,23,42,0.08)]">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-teal-700">Create account</p>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950">Join Nirogitanman</h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">Create a patient account for consultations, medicines, and AI health guidance.</p>

        <div className="mt-8 space-y-5">
          <input name="name" required minLength={2} placeholder="Full name" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100" />
          <input name="email" required type="email" placeholder="Email address" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100" />
          <input name="password" required type="password" minLength={8} placeholder="Password, minimum 8 characters" className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-100" />
        </div>

        {message ? (
          <div className={`mt-6 rounded-2xl border px-4 py-3 text-sm ${message.includes('created') ? 'border-teal-200 bg-teal-50 text-teal-800' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
            {message}
          </div>
        ) : null}

        <button disabled={loading} type="submit" className="mt-6 w-full rounded-2xl bg-gradient-to-r from-teal-600 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 disabled:cursor-not-allowed disabled:opacity-75">
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account? <Link href="/auth/signin" className="font-semibold text-teal-700">Sign in</Link>
        </p>
      </form>
    </main>
  );
}
