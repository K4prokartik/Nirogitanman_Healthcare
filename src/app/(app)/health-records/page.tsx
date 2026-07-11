import { requirePageUser } from '@/lib/server';
import { listHealthRecords } from '@/services/platformService';

export default async function HealthRecordsPage() {
  const user = await requirePageUser();
  const records = await listHealthRecords(user);

  return (
    <div>
      <Header title="Health Records Vault" description="Securely track lab reports, prescriptions, imaging, and clinical documents." />
      <Card title="Records">
        {records.length ? records.map((record) => <Item key={record.id as string} title={String(record.title)} detail={String(record.category)} />) : <Empty text="No health records uploaded yet." />}
      </Card>
    </div>
  );
}

function Header({ title, description }: { title: string; description: string }) {
  return <div style={{ marginBottom: '2rem' }}><h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>{title}</h1><p style={{ color: '#64748B' }}>{description}</p></div>;
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}><h2 style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0', fontSize: '1.25rem', fontWeight: 800 }}>{title}</h2>{children}</section>;
}

function Item({ title, detail }: { title: string; detail: string }) {
  return <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}><div style={{ fontWeight: 800 }}>{title}</div><div style={{ color: '#64748B', fontSize: '0.9rem', textTransform: 'capitalize' }}>{detail.replaceAll('_', ' ')}</div></div>;
}

function Empty({ text }: { text: string }) {
  return <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>{text}</div>;
}
