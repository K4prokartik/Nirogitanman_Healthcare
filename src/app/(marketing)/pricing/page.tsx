import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle01Icon } from '@hugeicons/core-free-icons';

const plans = [
  { name: 'Free', price: '₹0', period: 'forever', features: ['Basic health dashboard', 'AI Health Bot (3 msgs/day)', 'Health articles', 'Community support'], cta: 'Get Started', highlighted: false, color: '#64748B' },
  { name: 'Premium', price: '₹499', period: 'per month', features: ['Unlimited consultations', 'Full AI Health Bot', 'Custom diet plans', 'Medicine tracker', 'Priority support', 'Video consultations'], cta: 'Start Free Trial', highlighted: true, color: '#0D9488' },
  { name: 'Doctor', price: '₹999', period: 'per month', features: ['Patient management', 'Consultation scheduling', 'Prescription tools', 'Patient records', 'Analytics', 'Dedicated support'], cta: 'Join as Doctor', highlighted: false, color: '#6366F1' },
];

export default function PricingPage() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif', padding: '5rem 1.5rem', background: '#F8FAFC' }}>
      <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Simple, Transparent Pricing</h1>
        <p style={{ color: '#64748B', fontSize: '1.05rem' }}>Start free. Upgrade when you need more.</p>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
        {plans.map(p => (
          <div key={p.name} style={{ border: p.highlighted ? `2px solid ${p.color}` : '1.5px solid #E2E8F0', borderRadius: '20px', padding: '2rem', background: p.highlighted ? 'linear-gradient(135deg,#F0FDFA,#EEF2FF)' : 'white', position: 'relative', boxShadow: p.highlighted ? '0 16px 40px rgba(13,148,136,0.15)' : 'none' }}>
            {p.highlighted && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', padding: '0.2rem 1rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700 }}>MOST POPULAR</div>}
            <div style={{ color: p.color, fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem' }}>{p.name}</div>
            <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A', marginBottom: '1.5rem' }}>{p.price}<span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 400 }}>/{p.period}</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
              {p.features.map(f => (<div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color={p.color} strokeWidth={2} /><span style={{ fontSize: '0.875rem', color: '#475569' }}>{f}</span></div>))}
            </div>
            <Link href="/auth/signin" style={{ display: 'block', textAlign: 'center', padding: '0.75rem', background: p.highlighted ? `linear-gradient(135deg, #0D9488, #6366F1)` : 'transparent', color: p.highlighted ? 'white' : p.color, border: p.highlighted ? 'none' : `1.5px solid ${p.color}`, borderRadius: '10px', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>{p.cta}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}