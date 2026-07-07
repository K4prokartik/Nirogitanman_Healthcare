import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import { MedicineBottle01Icon, PlusSignIcon } from '@hugeicons/core-free-icons';

export default async function MedicinesPage() {
  const session = await auth();
  if (!session?.user) redirect('/auth/signin');

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Medicines</h1>
          <p style={{ color: '#64748B', fontSize: '1rem' }}>Track your active prescriptions and reminders.</p>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.5rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 600, cursor: 'pointer' }}>
          <HugeiconsIcon icon={PlusSignIcon} size={20} color="white" />
          Add Medicine
        </button>
      </div>

      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '3rem', textAlign: 'center' }}>
        <div style={{ width: '80px', height: '80px', background: '#F8FAFC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <HugeiconsIcon icon={MedicineBottle01Icon} size={36} color="#94A3B8" />
        </div>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>No Active Prescriptions</h3>
        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>You don&apos;t have any medicines tracked right now. Add one to start getting reminders.</p>
      </div>
    </div>
  );
}