import { requirePageUser } from '@/lib/server';
import { listChatThreads } from '@/services/platformService';

export default async function ChatPage() {
  const user = await requirePageUser();
  const threads = await listChatThreads(user);

  return (
    <div>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Doctor-Patient Chat</h1>
      <p style={{ color: '#64748B', marginBottom: '2rem' }}>Secure chat threads connected to real user accounts.</p>
      <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
        {threads.length ? threads.map((thread) => (
          <div key={thread.id as string} style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <strong style={{ color: '#0F172A' }}>Thread {String(thread.id)}</strong>
          </div>
        )) : <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>No chat threads yet.</div>}
      </section>
    </div>
  );
}
