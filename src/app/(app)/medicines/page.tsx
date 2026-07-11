import { HugeiconsIcon } from '@hugeicons/react';
import { MedicineBottle01Icon } from '@hugeicons/core-free-icons';
import MedicineForm from '@/components/health/MedicineForm';
import { requirePageUser } from '@/lib/server';
import { fetchMedicinesForUser } from '@/services/healthService';

export default async function MedicinesPage() {
  const user = await requirePageUser();
  const medicines = await fetchMedicinesForUser(user);
  const activeCount = medicines.filter((medicine) => medicine.isActive).length;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>Medicines</h1>
          <p style={{ color: '#64748B', fontSize: '1rem' }}>{activeCount} active prescription{activeCount === 1 ? '' : 's'} in your medication record.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1.5rem' }}>
        <MedicineForm />

        <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A' }}>Medication Record</h2>
          </div>

          {medicines.length ? (
            medicines.map((medicine, index) => (
              <div key={medicine.id} style={{ padding: '1.25rem 1.5rem', borderBottom: index !== medicines.length - 1 ? '1px solid #E2E8F0' : 'none', display: 'grid', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: medicine.isActive ? '#ECFDF5' : '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <HugeiconsIcon icon={MedicineBottle01Icon} size={24} color={medicine.isActive ? '#10B981' : '#94A3B8'} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 800, color: '#0F172A', fontSize: '1.05rem' }}>{medicine.name}</div>
                      <div style={{ color: '#64748B', fontSize: '0.875rem' }}>{medicine.genericName || medicine.category}</div>
                    </div>
                  </div>
                  <span style={{ borderRadius: '999px', padding: '0.4rem 0.75rem', fontSize: '0.75rem', fontWeight: 800, background: medicine.isActive ? '#ECFDF5' : '#F1F5F9', color: medicine.isActive ? '#047857' : '#64748B' }}>
                    {medicine.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.75rem', color: '#475569', fontSize: '0.9rem' }}>
                  <span><strong>Dosage:</strong> {medicine.dosage}</span>
                  <span><strong>Frequency:</strong> {medicine.frequency}</span>
                  <span><strong>Prescribed by:</strong> {medicine.prescribedBy}</span>
                  <span><strong>Started:</strong> {formatDate(medicine.startDate)}</span>
                </div>
                {medicine.notes ? <p style={{ margin: 0, color: '#64748B', fontSize: '0.9rem' }}>{medicine.notes}</p> : null}
              </div>
            ))
          ) : (
            <div style={{ padding: '3rem', textAlign: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: '#F8FAFC', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                <HugeiconsIcon icon={MedicineBottle01Icon} size={36} color="#94A3B8" />
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0F172A', marginBottom: '0.5rem' }}>No medicines recorded</h3>
              <p style={{ color: '#64748B', fontSize: '0.95rem' }}>Add your first medicine to start tracking prescriptions.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}
