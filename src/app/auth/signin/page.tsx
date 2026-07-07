'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  HeartPulseIcon, GoogleIcon, Mail01Icon, LockPasswordIcon,
  EyeIcon, EyeOffIcon, ArrowRight01Icon, SecurityCheckIcon
} from '@hugeicons/core-free-icons';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleCredentials(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError('');
    const res = await signIn('credentials', { email, password, redirect: false });
    setLoading(false);
    if (res?.error) setError('Invalid email or password. Please try again.');
    else window.location.href = '/dashboard';
  }

  async function handleGoogle() {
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
    <div style={{ minHeight: '100vh', display: 'flex', fontFamily: 'Inter, sans-serif' }}>
      {/* Left Brand Panel */}
      <div style={{ flex: '0 0 45%', background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 40%, #0D3B36 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '3rem', position: 'relative', overflow: 'hidden' }} className="hidden lg:flex">
        <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(13,148,136,0.2) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem' }}>
            <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, #0D9488, #6366F1)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <HugeiconsIcon icon={HeartPulseIcon} size={22} color="white" strokeWidth={2} />
            </div>
            <span style={{ color: 'white', fontWeight: 800, fontSize: '1.3rem' }}>Nirogitanman</span>
          </div>
          <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800, lineHeight: 1.25, marginBottom: '1.25rem' }}>Your health,<br />reimagined for<br /><span style={{ background: 'linear-gradient(135deg, #14B8A6, #818CF8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>the digital age.</span></h2>
          <p style={{ color: '#94A3B8', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '2.5rem' }}>Connect with certified doctors, manage prescriptions, and get AI-powered health guidance — all from one secure platform.</p>
          {[{icon: SecurityCheckIcon, text: 'End-to-end encrypted health data'}, {icon: HeartPulseIcon, text: '1,200+ verified specialist doctors'}, {icon: SecurityCheckIcon, text: '24/7 AI health support always available'}].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div style={{ width: '32px', height: '32px', background: 'rgba(13,148,136,0.2)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <HugeiconsIcon icon={item.icon} size={16} color="#14B8A6" strokeWidth={2} />
              </div>
              <span style={{ color: '#CBD5E1', fontSize: '0.875rem' }}>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Form Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', padding: '2rem', background: '#F8FAFC' }}>
        <div style={{ width: '100%', maxWidth: '420px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }} className="lg:hidden">
              <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #0D9488, #6366F1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <HugeiconsIcon icon={HeartPulseIcon} size={18} color="white" strokeWidth={2} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#0F172A' }}>Nirogitanman</span>
            </div>
            <h1 style={{ fontSize: '1.625rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Welcome back</h1>
            <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Sign in to your health portal</p>
          </div>

          {/* Google */}
          <button onClick={handleGoogle} disabled={loading} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', padding: '0.85rem', background: 'white', border: '1.5px solid #E2E8F0', borderRadius: '12px', cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: '#0F172A', marginBottom: '1.25rem', boxShadow: '0 2px 6px rgba(0,0,0,0.06)', transition: 'box-shadow 0.2s' }}>
            <HugeiconsIcon icon={GoogleIcon} size={20} color="#EA4335" strokeWidth={1.5} />
            Continue with Google
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
            <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
            <span style={{ color: '#94A3B8', fontSize: '0.8rem', fontWeight: 500 }}>or sign in with email</span>
            <div style={{ flex: 1, height: '1px', background: '#E2E8F0' }} />
          </div>

          {error && <div style={{ background: '#FEF2F2', border: '1px solid #FECACA', borderRadius: '10px', padding: '0.75rem 1rem', color: '#DC2626', fontSize: '0.875rem', marginBottom: '1rem' }}>{error}</div>}

          <form onSubmit={handleCredentials}>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '0.4rem' }}>Email Address</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}>
                  <HugeiconsIcon icon={Mail01Icon} size={17} color="#94A3B8" strokeWidth={1.8} />
                </div>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com"
                  style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', outline: 'none', background: 'white', boxSizing: 'border-box', color: '#0F172A' }} />
              </div>
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#475569', marginBottom: '0.4rem' }}>Password</label>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }}>
                  <HugeiconsIcon icon={LockPasswordIcon} size={17} color="#94A3B8" strokeWidth={1.8} />
                </div>
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required placeholder="••••••••"
                  style={{ width: '100%', padding: '0.75rem 2.5rem 0.75rem 2.5rem', border: '1.5px solid #E2E8F0', borderRadius: '10px', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem', outline: 'none', background: 'white', boxSizing: 'border-box', color: '#0F172A' }} />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: '0.85rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
                  <HugeiconsIcon icon={showPass ? EyeOffIcon : EyeIcon} size={17} color="#94A3B8" strokeWidth={1.8} />
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', padding: '0.85rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontFamily: 'Inter, sans-serif', fontWeight: 700, fontSize: '1rem', cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.75 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', boxShadow: '0 6px 20px rgba(13,148,136,0.3)' }}>
              {loading ? 'Signing in...' : (<>Sign In <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="white" strokeWidth={2.5} /></>)}
            </button>
          </form>
          <p style={{ textAlign: 'center', marginTop: '1.5rem', color: '#64748B', fontSize: '0.875rem' }}>
            New here? Contact support to get started with your health account.
          </p>
        </div>
      </div>
    </div>
  );
}
