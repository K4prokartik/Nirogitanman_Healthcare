import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { VideoReplayIcon, UserIcon } from '@hugeicons/core-free-icons';

export default async function ConsultationsPage() {
  const session = await auth();
  if (!session?.user) redirect('/auth/signin');

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Consultations</h1>
        <p style={{ color: '#64748B', fontSize: '1rem' }}>Book and manage your doctor appointments.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', background: '#EEF2FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <HugeiconsIcon icon={VideoReplayIcon} size={36} color="#6366F1" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>Video Consultation</h3>
          <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '2rem' }}>Consult with top specialists from the comfort of your home.</p>
          <button style={{ padding: '0.85rem 2rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', width: '100%' }}>Book Video Consult</button>
        </div>
        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <div style={{ width: '80px', height: '80px', background: '#F0FDFA', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
            <HugeiconsIcon icon={UserIcon} size={36} color="#0D9488" />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>In-Person Visit</h3>
          <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '2rem' }}>Find clinics and book appointments with local specialists.</p>
          <button style={{ padding: '0.85rem 2rem', background: 'white', color: '#0D9488', border: '2px solid #0D9488', borderRadius: '12px', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', width: '100%' }}>Find Clinics Near Me</button>
        </div>
      </div>
    </div>
  );
}
