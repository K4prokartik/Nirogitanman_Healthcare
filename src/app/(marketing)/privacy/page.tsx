export default function PrivacyPage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem', color: '#0F172A', lineHeight: 1.8 }}>
      <p style={{ color: '#0D9488', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem' }}>Privacy</p>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Privacy Policy</h1>
      <p>Nirogitanman stores account, consultation, medicine, and AI interaction data so the platform can provide healthcare workflows. Health data should be treated as sensitive and accessed only by authorized users.</p>
      <h2>Data We Collect</h2>
      <p>We may collect your name, email, role, subscription status, medicines, consultations, and AI prompts or responses. Production deployments should connect this app to a secured database and restrict operational access.</p>
      <h2>How Data Is Used</h2>
      <p>Data is used to authenticate users, show dashboard records, manage consultations, track medicines, and power AI wellness features. It should not be sold or used for advertising.</p>
      <h2>Security Expectations</h2>
      <p>Use strong secrets, HTTPS, database access controls, backups, audit logging, and least-privilege admin access before handling real patient data.</p>
      <h2>User Rights</h2>
      <p>Production deployments should provide a way for users to request data export, correction, or deletion.</p>
    </main>
  );
}
