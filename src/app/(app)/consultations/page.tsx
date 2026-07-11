import { HugeiconsIcon } from '@hugeicons/react';
import { VideoReplayIcon, UserIcon } from '@hugeicons/core-free-icons';
import ConsultationForm from '@/components/health/ConsultationForm';
import { requirePageUser } from '@/lib/server';
import { fetchConsultationsForUser, fetchDoctors } from '@/services/healthService';

export default async function ConsultationsPage() {
  const user = await requirePageUser();
  const [consultations, doctors] = await Promise.all([
    fetchConsultationsForUser(user),
    fetchDoctors(),
  ]);

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Consultations</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Book and manage doctor appointments from your health record.</p>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <ConsultationForm doctors={doctors} />

        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>Appointments</h2>
          </div>

          {consultations.length ? (
            consultations.map((consultation, index) => (
              <div key={consultation.id} style={{ padding: '1.25rem 1.5rem', borderBottom: index !== consultations.length - 1 ? '1px solid #E2E8F0' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '52px', height: '52px', background: consultation.type === 'virtual' ? '#EEF2FF' : '#F0FDFA', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <HugeiconsIcon icon={consultation.type === 'virtual' ? VideoReplayIcon : UserIcon} size={25} color={consultation.type === 'virtual' ? '#6366F1' : '#0D9488'} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>{consultation.doctorName}</div>
                    <div style={{ color: '#64748B', fontSize: '0.875rem' }}>{consultation.specialty} | {formatDateTime(consultation.scheduledAt)}</div>
                  </div>
                </div>
                <span style={{ borderRadius: '999px', padding: '0.4rem 0.75rem', fontSize: '0.75rem', fontWeight: 800, background: statusBackground[consultation.status], color: statusColor[consultation.status], textTransform: 'capitalize' }}>
                  {consultation.status}
                </span>
              </div>
            ))
          ) : (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>No consultations booked</h3>
              <p style={{ color: '#64748B', fontSize: '0.95rem' }}>Book a consultation to see it in your appointment record.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const statusBackground = {
  scheduled: '#EEF2FF',
  completed: '#ECFDF5',
  cancelled: '#FEF2F2',
};

const statusColor = {
  scheduled: '#4F46E5',
  completed: '#047857',
  cancelled: '#BE123C',
};

function formatDateTime(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(value));
}
