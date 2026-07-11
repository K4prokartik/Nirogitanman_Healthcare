'use client';

import Link from 'next/link';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  UserIcon,
  Calendar03Icon,
  MedicineBottle01Icon,
  AiBrain01Icon,
  CheckmarkCircle01Icon,
  ArrowRight01Icon,
  SecurityCheckIcon,
} from '@hugeicons/core-free-icons';

const features = [
  {
    icon: UserIcon,
    title: 'Doctor Consultations',
    desc: 'Connect with certified specialists virtually or in-person and get expert medical advice from anywhere.',
    color: '#6366F1',
    bg: '#EEF2FF',
  },
  {
    icon: Calendar03Icon,
    title: 'Smart Scheduling',
    desc: 'Book and manage appointments with reminders, easy rescheduling, and care continuity.',
    color: '#0D9488',
    bg: '#F0FDFA',
  },
  {
    icon: MedicineBottle01Icon,
    title: 'Prescription Management',
    desc: 'Track your medicines, doses, and refills in one secure dashboard for worry-free treatment adherence.',
    color: '#10B981',
    bg: '#ECFDF5',
  },
  {
    icon: AiBrain01Icon,
    title: 'AI Health Assistant',
    desc: 'Receive personalized wellness tips, diet guidance, and symptom insights 24/7 from your digital health companion.',
    color: '#F59E0B',
    bg: '#FFFBEB',
  },
];

const plans = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    features: ['Basic health dashboard', 'AI Health Bot (3 msgs/day)', 'Health articles', 'Community support'],
    cta: 'Get Started',
    highlighted: false,
    color: '#64748B',
  },
  {
    name: 'Premium',
    price: '₹499',
    period: 'per month',
    features: ['Unlimited consultations', 'AI Health Assistant', 'Custom diet plans', 'Prescription tracking', 'Priority support', 'Video visits'],
    cta: 'Start Free Trial',
    highlighted: true,
    color: '#0D9488',
  },
  {
    name: 'Doctor',
    price: '₹999',
    period: 'per month',
    features: ['Patient management', 'Consultation scheduling', 'Prescription tools', 'Patient records', 'Analytics dashboard', 'Dedicated support'],
    cta: 'Join as Doctor',
    highlighted: false,
    color: '#6366F1',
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
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: '6rem 1.5rem 5rem',
          background: 'linear-gradient(135deg, #F4FBFA 0%, #E8F4FE 48%, #F8FAFC 100%)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-90px',
            left: '-90px',
            width: '360px',
            height: '360px',
            background: 'radial-gradient(circle, rgba(13,148,136,0.12) 0%, transparent 72%)',
            borderRadius: '50%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '-90px',
            right: '-90px',
            width: '420px',
            height: '420px',
            background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 72%)',
            borderRadius: '50%',
          }}
        />
        <div style={{ position: 'relative', maxWidth: '1080px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              background: 'rgba(13,148,136,0.12)',
              border: '1px solid rgba(13,148,136,0.25)',
              borderRadius: '999px',
              padding: '0.45rem 1rem',
              marginBottom: '1.5rem',
            }}
          >
            <HugeiconsIcon icon={SecurityCheckIcon} size={16} color='#0D9488' strokeWidth={2} />
            <span style={{ fontSize: '0.8rem', color: '#0F766E', fontWeight: 700 }}>
              Trusted by 50,000+ patients across India
            </span>
          </div>

          <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
            <h1
              style={{
                fontSize: 'clamp(2.8rem, 5vw, 4.5rem)',
                fontWeight: 800,
                color: '#0F172A',
                lineHeight: 1.05,
                marginBottom: '1.25rem',
              }}
            >
              The premium healthcare platform for smarter, safer care.
            </h1>
            <p style={{ fontSize: '1.12rem', color: '#475569', lineHeight: 1.9, maxWidth: '720px', margin: '0 auto' }}>
              Book consultations, manage prescriptions, monitor your wellness, and get AI-powered health guidance from a beautifully designed digital clinic.
            </p>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              href='/auth/signin'
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.8rem',
                padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #0D9488, #6366F1)',
                color: 'white',
                borderRadius: '14px',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1rem',
                boxShadow: '0 24px 60px rgba(13,148,136,0.18)',
              }}
            >
              Get Started Free
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} color='white' strokeWidth={2.2} />
            </Link>
            <Link
              href='/about'
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1rem 2rem',
                background: 'white',
                color: '#0F172A',
                borderRadius: '14px',
                border: '1px solid #E2E8F0',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1rem',
              }}
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section style={{ padding: '2.5rem 1.5rem', background: '#ffffff' }}>
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            textAlign: 'center',
          }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: '1.5rem',
                borderRadius: '24px',
                background: 'linear-gradient(180deg, rgba(13,148,136,0.08), rgba(255,255,255,0.95))',
                border: '1px solid rgba(13,148,136,0.14)',
                boxShadow: '0 16px 35px rgba(15,23,42,0.06)',
              }}
            >
              <div style={{ fontSize: '1.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.35rem' }}>{stat.value}</div>
              <div style={{ fontSize: '0.95rem', color: '#64748B' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '5rem 1.5rem', background: '#F8FAFC' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <p style={{ color: '#0D9488', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Care that feels premium
            </p>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>
              A complete experience for patients and doctors.
            </h2>
            <p style={{ color: '#64748B', fontSize: '1.02rem', maxWidth: '640px', margin: '0 auto', lineHeight: 1.9 }}>
              Premium healthcare features for booking consultations, managing prescriptions, and staying on top of your wellness routine.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))', gap: '1.5rem' }}>
            {features.map((feature) => (
              <div
                key={feature.title}
                style={{
                  background: 'white',
                  borderRadius: '26px',
                  padding: '2rem',
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 20px 50px rgba(15,23,42,0.06)',
                  minHeight: '260px',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-6px)';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 26px 60px rgba(15,23,42,0.12)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = 'none';
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 20px 50px rgba(15,23,42,0.06)';
                }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '18px',
                    background: feature.bg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                  }}
                >
                  <HugeiconsIcon icon={feature.icon} size={24} color={feature.color} strokeWidth={1.9} />
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.85rem' }}>{feature.title}</h3>
                <p style={{ color: '#475569', lineHeight: 1.8, fontSize: '0.95rem' }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '5rem 1.5rem', background: '#ffffff' }}>
        <div style={{ maxWidth: '1120px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <p style={{ color: '#0D9488', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Plans designed for health journeys
            </p>
            <h2 style={{ fontSize: '2.4rem', fontWeight: 800, color: '#0F172A', marginBottom: '1rem' }}>
              Simple pricing for individuals, families, and clinics.
            </h2>
            <p style={{ color: '#64748B', fontSize: '1.02rem', maxWidth: '640px', margin: '0 auto', lineHeight: 1.9 }}>
              Choose the plan that fits your care needs and unlock more powerful tools as you grow.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {plans.map((plan) => (
              <div
                key={plan.name}
                style={{
                  position: 'relative',
                  borderRadius: '26px',
                  padding: '2rem',
                  background: plan.highlighted ? 'linear-gradient(180deg, #F0FDFA, #EEF2FF)' : 'white',
                  border: plan.highlighted ? '1px solid rgba(13,148,136,0.16)' : '1px solid #E2E8F0',
                  boxShadow: plan.highlighted ? '0 24px 70px rgba(13,148,136,0.12)' : '0 16px 40px rgba(15,23,42,0.06)',
                }}
              >
                {plan.highlighted && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      background: 'linear-gradient(135deg, #0D9488, #6366F1)',
                      color: 'white',
                      padding: '0.4rem 0.95rem',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                    }}
                  >
                    Most Popular
                  </div>
                )}
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: plan.color, marginBottom: '0.6rem' }}>{plan.name}</div>
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: '#0F172A', lineHeight: 1 }}>{plan.price}</div>
                  <div style={{ fontSize: '0.95rem', color: '#64748B' }}>/ {plan.period}</div>
                </div>
                <div style={{ display: 'grid', gap: '0.9rem', marginBottom: '1.75rem' }}>
                  {plan.features.map((feature) => (
                    <div key={feature} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color={plan.color} strokeWidth={2} />
                      <span style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6 }}>{feature}</span>
                    </div>
                  ))}
                </div>
                <Link
                  href='/auth/signin'
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    padding: '1rem',
                    background: plan.highlighted ? 'linear-gradient(135deg, #0D9488, #6366F1)' : 'transparent',
                    color: plan.highlighted ? 'white' : plan.color,
                    border: plan.highlighted ? 'none' : `1.5px solid ${plan.color}`,
                    borderRadius: '16px',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{
          padding: '4rem 1.5rem',
          background: 'linear-gradient(135deg, #0D9488, #6366F1)',
          color: 'white',
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: '1.5rem',
            alignItems: 'center',
          }}
        >
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.8rem' }}>
              Start your personal health journey today.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', lineHeight: 1.75 }}>
              Join thousands of patients and doctors using Nirogitanman for seamless care, better insights, and smarter health decisions.
            </p>
          </div>
          <Link
            href='/auth/signin'
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem 2rem',
              background: 'white',
              color: '#0D9488',
              borderRadius: '14px',
              fontWeight: 700,
              textDecoration: 'none',
              boxShadow: '0 24px 60px rgba(0,0,0,0.15)',
            }}
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
