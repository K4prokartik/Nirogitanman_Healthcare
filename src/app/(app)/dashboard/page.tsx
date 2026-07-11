import { HugeiconsIcon } from '@hugeicons/react';
import { Calendar03Icon, MedicineBottle01Icon, AiBrain01Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import Link from 'next/link';
import { requirePageUser } from '@/lib/server';
import { fetchPatientDashboard } from '@/services/healthService';

export default async function DashboardPage() {
  const user = await requirePageUser();
  const dashboard = await fetchPatientDashboard(user);

  const stats = [
    { title: 'Upcoming Appointments', value: dashboard.upcomingAppointments.toString(), icon: Calendar03Icon, color: '#6366F1', bg: '#EEF2FF' },
    { title: 'Active Prescriptions', value: dashboard.activePrescriptions.toString(), icon: MedicineBottle01Icon, color: '#10B981', bg: '#ECFDF5' },
    { title: 'Account Role', value: roleLabel[user.role], icon: AiBrain01Icon, color: '#0D9488', bg: '#F0FDFA' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Welcome back, {user.name.split(' ')[0]}</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Here&apos;s your health overview for today.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {stats.map((stat) => (
          <div key={stat.title} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HugeiconsIcon icon={stat.icon} size={28} color={stat.color} strokeWidth={2} />
            </div>
            <div>
              <div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>{stat.title}</div>
              <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '1.5rem' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A' }}>Quick Actions</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Link href="/consultations" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: 'linear-gradient(135deg, #F0FDFA, #EEF2FF)', borderRadius: '16px', textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><HugeiconsIcon icon={Calendar03Icon} size={24} color="#0D9488" /></div>
                <div>
                  <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1.05rem' }}>Book Consultation</div>
                  <div style={{ color: '#64748B', fontSize: '0.875rem' }}>Schedule care with a doctor</div>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} color="#0D9488" />
            </Link>
            <Link href="/ai/health-bot" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', background: '#FFFBEB', borderRadius: '16px', textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><HugeiconsIcon icon={AiBrain01Icon} size={24} color="#F59E0B" /></div>
                <div>
                  <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1.05rem' }}>AI Health Assistant</div>
                  <div style={{ color: '#64748B', fontSize: '0.875rem' }}>Ask wellness and care questions</div>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowRight01Icon} size={20} color="#F59E0B" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

const roleLabel = {
  admin: 'Admin',
  doctor: 'Doctor',
  paid_user: 'Premium',
  free_user: 'Free',
};
