export default function TermsPage() {
  return (
    <main style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem', color: '#0F172A', lineHeight: 1.8 }}>
      <p style={{ color: '#0D9488', fontWeight: 800, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: '0.8rem' }}>Terms</p>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Terms of Use</h1>
      <p>Nirogitanman is a healthcare management platform for appointments, medicines, and general wellness support. Users are responsible for providing accurate information and using the service lawfully.</p>
      <h2>Accounts</h2>
      <p>Users must keep login credentials secure. Administrators should remove access for users who no longer need the platform.</p>
      <h2>Healthcare Use</h2>
      <p>The platform supports care coordination but does not replace emergency care, licensed medical diagnosis, or treatment from a qualified clinician.</p>
      <h2>Availability</h2>
      <p>Production deployments should include monitoring, backups, and incident response. Demo/local mode is not suitable for real patient records.</p>
    </main>
  );
}
