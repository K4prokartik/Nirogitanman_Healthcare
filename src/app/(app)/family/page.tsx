import { requirePageUser } from '@/lib/server';
import { listFamilyProfiles } from '@/services/platformService';

export default async function FamilyPage() {
  const user = await requirePageUser();
  const profiles = await listFamilyProfiles(user);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Family Profiles</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>Manage dependent and family health profiles under your account.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        {profiles.length ? profiles.map((profile) => (
          <div key={profile.id as string} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A' }}>{String(profile.name)}</strong>
            <div style={{ color: '#64748B', fontSize: '0.9rem' }}>{String(profile.relationship)}</div>
          </div>
        )) : <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No family profiles created yet.</div>}
      </section>
    </div>
  );
}
