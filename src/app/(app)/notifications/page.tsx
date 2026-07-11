import { requirePageUser } from '@/lib/server';
import { listNotifications } from '@/services/platformService';

export default async function NotificationsPage() {
  const user = await requirePageUser();
  const notifications = await listNotifications(user);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Notifications</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>System, consultation, medicine, payment, and chat updates.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        {notifications.length ? notifications.map((notification) => (
          <div key={notification.id as string} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A' }}>{String(notification.title)}</strong>
            <div style={{ color: '#64748B', fontSize: '0.9rem' }}>{String(notification.message)}</div>
          </div>
        )) : <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No notifications yet.</div>}
      </section>
    </div>
  );
}
