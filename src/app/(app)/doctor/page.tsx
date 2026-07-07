import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { UserIcon, Calendar03Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';

export default async function DoctorDashboard() {
  const session = await auth();
  if (!session?.user || session.user.role !== 'doctor') {
    redirect('/dashboard');
  }

  const appointments = [
    { patient: 'Rahul Sharma', time: '10:00 AM', type: 'Video Consult', status: 'Upcoming' },
    { patient: 'Priya Patel', time: '11:30 AM', type: 'In-Person', status: 'Waiting' },
    { patient: 'Amit Kumar', time: '02:00 PM', type: 'Video Consult', status: 'Scheduled' },
  ];

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Doctor Portal</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Manage your appointments and patients.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><HugeiconsIcon icon={Calendar03Icon} size={28} color="#6366F1" strokeWidth={2} /></div>
          <div><div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Today&apos;s Appointments</div><div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>8</div></div>
        </div>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#F0FDFA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><HugeiconsIcon icon={UserIcon} size={28} color="#0D9488" strokeWidth={2} /></div>
          <div><div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Patients</div><div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>1,245</div></div>
        </div>
      </div>

      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A' }}>Today&apos;s Schedule</h2>
        </div>
        <div>
          {appointments.map((apt, i) => (
            <div key={i} style={{ padding: '1.25rem 1.5rem', borderBottom: i !== appointments.length - 1 ? '1px solid #E2E8F0' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#0F172A', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{apt.patient}</div>
                <div style={{ fontSize: '0.875rem', color: '#64748B', display: 'flex', gap: '1rem' }}>
                  <span>{apt.time}</span>
                  <span>•</span>
                  <span>{apt.type}</span>
                </div>
              </div>
              <button style={{ padding: '0.5rem 1rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                View <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="white" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
