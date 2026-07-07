'use client';

import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  UserIcon, Calendar03Icon, MedicineBottle01Icon,
  AiBrain01Icon, CheckmarkCircle01Icon, ArrowRight01Icon,
  SecurityCheckIcon, VideoReplayIcon
} from '@hugeicons/core-free-icons';

const features = [
  {
    icon: UserIcon,
    title: 'Doctor Consultations',
    desc: 'Connect with certified specialists virtually or in-person. Get expert medical advice from the comfort of your home.',
    color: '#6366F1', bg: '#EEF2FF'
  },
  {
    icon: Calendar03Icon,
    title: 'Smart Scheduling',
    desc: 'Book, reschedule, or cancel appointments effortlessly. Receive reminders and never miss a consultation.',
    color: '#0D9488', bg: '#F0FDFA'
  },
  {
    icon: MedicineBottle01Icon,
    title: 'Medicine Tracker',
    desc: 'Keep all your prescriptions organized. Track dosage schedules and get refill reminders automatically.',
    color: '#10B981', bg: '#ECFDF5'
  },
  {
    icon: AiBrain01Icon,
    title: 'AI Health Assistant',
    desc: 'Get personalized diet plans and 24/7 AI health guidance. Your intelligent wellness companion, always available.',
    color: '#F59E0B', bg: '#FFFBEB'
  },
];

const plans = [
  {
    name: 'Free', price: '₹0', period: 'forever',
    features: ['Basic health dashboard', 'AI Health Bot (3 msgs/day)', 'Health articles access', 'Community support'],
    cta: 'Get Started', highlighted: false, color: '#64748B'
  },
  {
    name: 'Premium', price: '₹499', period: 'per month',
    features: ['Unlimited consultations', 'Full AI Health Bot access', 'Custom diet plans', 'Medicine tracker', 'Priority support', 'Video consultations'],
    cta: 'Start Free Trial', highlighted: true, color: '#0D9488'
  },
  {
    name: 'Doctor', price: '₹999', period: 'per month',
    features: ['Patient management dashboard', 'Consultation scheduling', 'Prescription management', 'Patient health records', 'Analytics dashboard', 'Dedicated support'],
    cta: 'Join as Doctor', highlighted: false, color: '#6366F1'
  },
];

const stats = [
  { value: '50K+', label: 'Active Patients' },
  { value: '1,200+', label: 'Verified Doctors' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '24/7', label: 'AI Support' },
];

export default function HomePage() {
  return (
    <div style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '6rem 1.5rem 5rem', textAlign: 'center', background: 'linear-gradient(135deg, #F0FDFA 0%, #EEF2FF 50%, #F0FDF4 100%)' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '-100px', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(13,148,136,0.12) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-80px', right: '-80px', width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(13,148,136,0.1)', border: '1px solid rgba(13,148,136,0.2)', borderRadius: '99px', padding: '0.35rem 1rem', marginBottom: '1.5rem' }}>
            <HugeiconsIcon icon={SecurityCheckIcon} size={14} color="#0D9488" strokeWidth={2} />
            <span style={{ fontSize: '0.8rem', color: '#0D9488', fontWeight: 600 }}>Trusted by 50,000+ patients across India</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#0F172A', lineHeight: 1.15, marginBottom: '1.25rem' }}>
            Your Complete
            <span style={{ display: 'block', background: 'linear-gradient(135deg, #0D9488, #6366F1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Digital Health Partner
            </span>
          </h1>
          <p style={{ fontSize: '1.125rem', color: '#64748B', lineHeight: 1.7, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Book doctor consultations, manage prescriptions, generate AI-powered diet plans, and get 24/7 health guidance — all in one place.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/auth/signin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', borderRadius: '12px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem', boxShadow: '0 8px 24px rgba(13,148,136,0.3)' }}>
              Get Started Free
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="white" strokeWidth={2.5} />
            </Link>
            <Link href="/about" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2rem', background: 'white', color: '#0F172A', borderRadius: '12px', textDecoration: 'none', fontWeight: 600, fontSize: '1rem', border: '1.5px solid #E2E8F0', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <HugeiconsIcon icon={VideoReplayIcon} size={18} color="#0D9488" strokeWidth={2} />
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: '#0F172A', padding: '2.5rem 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontSize: '2rem', fontWeight: 800, background: 'linear-gradient(135deg, #0D9488, #6366F1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
              <div style={{ color: '#94A3B8', fontSize: '0.875rem', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '5rem 1.5rem', background: '#F8FAFC' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Everything You Need for Better Health</h2>
            <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '550px', margin: '0 auto', lineHeight: 1.7 }}>Four powerful pillars designed to give you complete control over your healthcare journey.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {features.map(f => (
              <div key={f.title} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '1.75rem', transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'default' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 32px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'none'; (e.currentTarget as HTMLDivElement).style.boxShadow = 'none'; }}>
                <div style={{ width: '48px', height: '48px', background: f.bg, borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <HugeiconsIcon icon={f.icon} size={24} color={f.color} strokeWidth={1.8} />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#0F172A', marginBottom: '0.5rem' }}>{f.title}</h3>
                <p style={{ color: '#64748B', fontSize: '0.875rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '5rem 1.5rem', background: 'white' }}>
        <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>Simple, Transparent Pricing</h2>
            <p style={{ color: '#64748B', fontSize: '1.05rem' }}>Start free. Upgrade when you need more.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {plans.map(p => (
              <div key={p.name} style={{ border: p.highlighted ? `2px solid ${p.color}` : '1.5px solid #E2E8F0', borderRadius: '20px', padding: '2rem', position: 'relative', background: p.highlighted ? 'linear-gradient(135deg, #F0FDFA, #EEF2FF)' : 'white', boxShadow: p.highlighted ? '0 16px 40px rgba(13,148,136,0.15)' : 'none' }}>
                {p.highlighted && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', padding: '0.2rem 1rem', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 700 }}>MOST POPULAR</div>}
                <div style={{ fontWeight: 700, fontSize: '1.1rem', color: p.color, marginBottom: '0.5rem' }}>{p.name}</div>
                <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#0F172A' }}>{p.price}<span style={{ fontSize: '0.9rem', color: '#94A3B8', fontWeight: 400 }}>/{p.period}</span></div>
                <div style={{ margin: '1.5rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {p.features.map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color={p.color} strokeWidth={2} />
                      <span style={{ fontSize: '0.875rem', color: '#475569' }}>{f}</span>
                    </div>
                  ))}
                </div>
                <Link href="/auth/signin" style={{ display: 'block', textAlign: 'center', padding: '0.75rem', background: p.highlighted ? `linear-gradient(135deg, #0D9488, #6366F1)` : 'transparent', color: p.highlighted ? 'white' : p.color, border: p.highlighted ? 'none' : `1.5px solid ${p.color}`, borderRadius: '10px', textDecoration: 'none', fontWeight: 700, fontSize: '0.9rem' }}>{p.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '4rem 1.5rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>Start Your Health Journey Today</h2>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '2rem', fontSize: '1rem' }}>Join thousands of Indians taking control of their health with Nirogitanman.</p>
        <Link href="/auth/signin" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem 2.5rem', background: 'white', color: '#0D9488', borderRadius: '12px', textDecoration: 'none', fontWeight: 700, fontSize: '1rem' }}>
          Get Started Free <HugeiconsIcon icon={ArrowRight01Icon} size={18} color="#0D9488" strokeWidth={2.5} />
        </Link>
      </section>
    </div>
  );
}
