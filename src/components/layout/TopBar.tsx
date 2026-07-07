'use client';
import { HugeiconsIcon } from '@hugeicons/react';
import { Notification01Icon, Search01Icon, Menu01Icon } from '@hugeicons/core-free-icons';

type TopBarUser = {
  name?: string | null;
  role?: string;
};

export default function TopBar({ user }: { user?: TopBarUser }) {
  return (
    <header style={{ height: '70px', background: 'white', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 1.5rem', position: 'sticky', top: 0, zIndex: 40 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button className="md:hidden" style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}>
          <HugeiconsIcon icon={Menu01Icon} size={24} color="#0F172A" />
        </button>
        <div style={{ position: 'relative', width: '300px' }} className="hidden md:block">
          <div style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }}>
            <HugeiconsIcon icon={Search01Icon} size={18} color="#94A3B8" />
          </div>
          <input type="text" placeholder="Search patients, doctors, medicines..." style={{ width: '100%', padding: '0.6rem 1rem 0.6rem 2.5rem', background: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '99px', fontSize: '0.875rem', outline: 'none', color: '#0F172A', fontFamily: 'inherit' }} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', display: 'flex' }}>
          <HugeiconsIcon icon={Notification01Icon} size={22} color="#64748B" />
          <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: '#EF4444', borderRadius: '50%' }} />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ textAlign: 'right' }} className="hidden sm:block">
            <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>{user?.name || 'User'}</div>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', textTransform: 'capitalize' }}>{user?.role || 'patient'}</div>
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0D9488, #6366F1)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '1rem' }}>
            {(user?.name || 'U').charAt(0).toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}