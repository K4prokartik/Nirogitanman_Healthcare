'use client';

import { useRouter } from 'next/navigation';
import { useState, type CSSProperties, type FormEvent } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { PlusSignIcon } from '@hugeicons/core-free-icons';

type ApiResponse = {
  success: boolean;
  error?: string;
};

export default function MedicineForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get('name'),
      genericName: formData.get('genericName') || undefined,
      category: formData.get('category'),
      dosage: formData.get('dosage'),
      frequency: formData.get('frequency'),
      prescribedBy: formData.get('prescribedBy'),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate') || undefined,
      notes: formData.get('notes') || undefined,
      isActive: true,
    };

    try {
      const response = await fetch('/api/medicines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to add medicine');
      }

      form.reset();
      router.refresh();
      setMessage('Medicine added successfully.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to add medicine');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'grid', gap: '1rem' }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>Add Medicine</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        <input name="name" required placeholder="Medicine name" style={inputStyle} />
        <input name="genericName" placeholder="Generic name" style={inputStyle} />
        <input name="category" required placeholder="Category" style={inputStyle} />
        <input name="dosage" required placeholder="Dosage" style={inputStyle} />
        <input name="frequency" required placeholder="Frequency" style={inputStyle} />
        <input name="prescribedBy" required placeholder="Prescribed by" style={inputStyle} />
        <input name="startDate" required type="date" style={inputStyle} />
        <input name="endDate" type="date" style={inputStyle} />
      </div>
      <textarea name="notes" placeholder="Notes" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <p style={{ color: message.includes('successfully') ? '#047857' : '#BE123C', fontSize: '0.875rem', margin: 0 }}>{message}</p>
        <button disabled={loading} type="submit" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.7 : 1 }}>
          <HugeiconsIcon icon={PlusSignIcon} size={18} color="white" />
          {loading ? 'Saving...' : 'Save Medicine'}
        </button>
      </div>
    </form>
  );
}

const inputStyle: CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: '10px',
  border: '1px solid #E2E8F0',
  outline: 'none',
  color: '#0F172A',
  boxSizing: 'border-box',
  font: 'inherit',
};
