'use client';

import { useRouter } from 'next/navigation';
import { useState, type CSSProperties, type FormEvent } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Calendar03Icon } from '@hugeicons/core-free-icons';
import type { DoctorDTO } from '@/services/healthService';

type ApiResponse = {
  success: boolean;
  error?: string;
};

export default function ConsultationForm({ doctors }: { doctors: DoctorDTO[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!doctors.length) return;

    setLoading(true);
    setMessage('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      doctorId: formData.get('doctorId'),
      specialty: formData.get('specialty'),
      scheduledAt: formData.get('scheduledAt'),
      type: formData.get('type'),
      location: formData.get('location') || undefined,
      notes: formData.get('notes') || undefined,
    };

    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Unable to book consultation');
      }

      form.reset();
      router.refresh();
      setMessage('Consultation booked successfully.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to book consultation');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '20px', padding: '1.5rem', display: 'grid', gap: '1rem' }}>
      <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>Book Consultation</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <select name="doctorId" required disabled={!doctors.length} style={inputStyle} defaultValue="">
          <option value="" disabled>Select doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id} value={doctor.id}>{doctor.name} ({doctor.email})</option>
          ))}
        </select>
        <input name="specialty" required placeholder="Specialty or concern" style={inputStyle} />
        <input name="scheduledAt" required type="datetime-local" style={inputStyle} />
        <select name="type" required style={inputStyle} defaultValue="virtual">
          <option value="virtual">Virtual</option>
          <option value="in-person">In-person</option>
        </select>
        <input name="location" placeholder="Location or meeting details" style={inputStyle} />
      </div>
      <textarea name="notes" placeholder="Notes for the doctor" rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <p style={{ color: message.includes('successfully') ? '#047857' : '#BE123C', fontSize: '0.875rem', margin: 0 }}>{message || (!doctors.length ? 'No doctors are available for booking yet.' : '')}</p>
        <button disabled={loading || !doctors.length} type="submit" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700, cursor: loading || !doctors.length ? 'not-allowed' : 'pointer', opacity: loading || !doctors.length ? 0.7 : 1 }}>
          <HugeiconsIcon icon={Calendar03Icon} size={18} color="white" />
          {loading ? 'Booking...' : 'Book Consultation'}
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
