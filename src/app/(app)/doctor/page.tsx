import { HugeiconsIcon } from '@hugeicons/react';
import { UserIcon, Calendar03Icon, ArrowRight01Icon } from '@hugeicons/core-free-icons';
import { requirePageRole } from '@/lib/server';
import { fetchDoctorDashboard } from '@/services/healthService';

export default async function DoctorDashboard() {
  const user = await requirePageRole('doctor');
  const dashboard = await fetchDoctorDashboard(user);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Doctor Portal</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Manage your appointments and patients.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><HugeiconsIcon icon={Calendar03Icon} size={28} color="#6366F1" strokeWidth={2} /></div>
          <div><div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Today&apos;s Appointments</div><div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>{dashboard.todayCount}</div></div>
        </div>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: '#F0FDFA', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><HugeiconsIcon icon={UserIcon} size={28} color="#0D9488" strokeWidth={2} /></div>
          <div><div style={{ color: '#64748B', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>Total Patients</div><div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0F172A' }}>{dashboard.totalPatients}</div></div>
        </div>
      </div>

      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A' }}>Consultation Schedule</h2>
        </div>
        <div>
          {dashboard.consultations.length ? (
            dashboard.consultations.map((consultation, index) => (
              <div key={consultation.id} style={{ padding: '1.25rem 1.5rem', borderBottom: index !== dashboard.consultations.length - 1 ? '1px solid #E2E8F0' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#0F172A', fontSize: '1.05rem', marginBottom: '0.25rem' }}>{consultation.patientName || 'Patient'}</div>
                  <div style={{ fontSize: '0.875rem', color: '#64748B', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <span>{formatDateTime(consultation.scheduledAt)}</span>
                    <span>{consultation.type === 'virtual' ? 'Video Consult' : 'In-person'}</span>
                    <span style={{ textTransform: 'capitalize' }}>{consultation.status}</span>
                  </div>
                </div>
                <button style={{ padding: '0.5rem 1rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  View <HugeiconsIcon icon={ArrowRight01Icon} size={16} color="white" />
                </button>
              </div>
            ))
          ) : (
            <div style={{ padding: '2rem', color: '#64748B', textAlign: 'center' }}>
              No patient consultations are scheduled.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}
