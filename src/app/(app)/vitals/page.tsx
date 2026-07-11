import { requirePageUser } from '@/lib/server';
import { listVitals } from '@/services/platformService';

export default async function VitalsPage() {
  const user = await requirePageUser();
  const vitals = await listVitals(user);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Vitals Tracking</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>Monitor blood pressure, glucose, heart rate, temperature, oxygen, weight, and height.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        {vitals.length ? vitals.map((vital) => (
          <div key={vital.id as string} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A', textTransform: 'capitalize' }}>{String(vital.type).replaceAll('_', ' ')}</strong>
            <span style={{ color: '#64748B', marginLeft: '0.75rem' }}>{String(vital.value)} {String(vital.unit)}</span>
          </div>
        )) : <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No vitals recorded yet.</div>}
      </section>
    </div>
  );
}
