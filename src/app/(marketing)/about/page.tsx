import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, UserIcon, AiBrain01Icon, SecurityCheckIcon } from '@hugeicons/core-free-icons';

export default function AboutPage() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      <section style={{ background: 'linear-gradient(135deg, #F0FDFA, #EEF2FF)', padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>About <span style={{ background: 'linear-gradient(135deg,#0D9488,#6366F1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Nirogitanman</span></h1>
        <p style={{ color: '#64748B', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 2rem', lineHeight: 1.7 }}>We are on a mission to make quality healthcare accessible to every Indian — from metro cities to tier-3 towns.</p>
      </section>
      <section style={{ padding: '4rem 1.5rem', maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
          {[
            { icon: UserIcon, title: 'Expert Doctors', desc: '1,200+ verified specialists across 40+ medical disciplines.', color: '#6366F1' },
            { icon: AiBrain01Icon, title: 'AI-Powered Care', desc: 'Smart health bots and diet planners personalized for you.', color: '#0D9488' },
            { icon: SecurityCheckIcon, title: 'Data Security', desc: 'End-to-end encrypted. Your health data is yours, always.', color: '#10B981' },
          ].map(item => (
            <div key={item.title} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '2rem', textAlign: 'center' }}>
              <div style={{ width: '56px', height: '56px', background: `${item.color}18`, borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                <HugeiconsIcon icon={item.icon} size={28} color={item.color} strokeWidth={1.8} />
              </div>
              <h3 style={{ fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>{item.title}</h3>
              <p style={{ color: '#64748B', fontSize: '0.875rem', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <Link href="/auth/signin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', borderRadius: '12px', textDecoration: 'none', fontWeight: 700 }}>Join Today <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="white" strokeWidth={2.5} /></Link>
        </div>
      </section>
    </div>
  );
}
