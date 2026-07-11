import { requirePageUser } from '@/lib/server';
import { searchDoctors } from '@/services/platformService';

export default async function DoctorsPage() {
  await requirePageUser();
  const doctors = await searchDoctors('');

  return (
    <div>
      <PageHeader title="Find Doctors" description="Search and review available doctors for consultations." />
      <Panel title="Available Doctors">
        {doctors.length ? doctors.map((doctor) => (
          <Row key={doctor.id} title={doctor.name} detail={doctor.email} />
        )) : <Empty text="No doctors are available yet. Seed or create doctor accounts in MongoDB." />}
      </Panel>
    </div>
  );
}

function PageHeader({ title, description }: { title: string; description: string }) {
  return <div style={{ marginBottom: '2rem' }}><h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>{title}</h1><p style={{ color: '#64748B', fontSize: '1rem' }}>{description}</p></div>;
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}><h2 style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0', fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>{title}</h2>{children}</section>;
}

function Row({ title, detail }: { title: string; detail: string }) {
  return <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0' }}><div style={{ fontWeight: 800, color: '#0F172A' }}>{title}</div><div style={{ color: '#64748B', fontSize: '0.9rem' }}>{detail}</div></div>;
}

function Empty({ text }: { text: string }) {
  return <div style={{ padding: '3rem', textAlign: 'center', color: '#64748B' }}>{text}</div>;
}
