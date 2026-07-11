import { requirePageRole } from '@/lib/server';
import { listAdminUsers } from '@/services/platformService';

export default async function AdminPage() {
  const user = await requirePageRole('admin');
  const users = await listAdminUsers(user);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Admin Panel</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>Manage users, roles, and platform operations.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        {users.length ? users.map((item) => (
          <div key={item.id} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div><strong style={{ color: '#0F172A' }}>{item.name}</strong><div style={{ color: '#64748B', fontSize: '0.9rem' }}>{item.email}</div></div>
            <span style={{ color: '#0D9488', fontWeight: 800 }}>{item.role}</span>
          </div>
        )) : <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No users found.</div>}
      </section>
    </div>
  );
}
