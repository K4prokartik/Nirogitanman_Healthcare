import { requirePageUser } from '@/lib/server';

export default async function SettingsPage() {
  const user = await requirePageUser();

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Settings</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>Account settings and profile details.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem' }}>
        <div style={{ fontWeight: 800, color: '#0F172A' }}>{user.name}</div>
        <div style={{ color: '#64748B' }}>{user.email}</div>
        <div style={{ color: '#0D9488', fontWeight: 800, marginTop: '0.75rem', textTransform: 'capitalize' }}>{user.role}</div>
      </section>
    </div>
  );
}
