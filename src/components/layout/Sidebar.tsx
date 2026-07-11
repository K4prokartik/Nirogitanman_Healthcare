'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  HeartPulseIcon, DashboardSquare01Icon, Calendar03Icon, MedicineBottle01Icon,
  AiBrain01Icon, SmartPhone01Icon, Settings02Icon, Logout01Icon, UserIcon,
  Folder01Icon, Activity01Icon, Notification01Icon, Message01Icon, Search01Icon,
  UserMultiple02Icon, Shield01Icon
} from '@hugeicons/core-free-icons';
import { signOut } from 'next-auth/react';

export default function Sidebar({ role }: { role: string }) {
  const pathname = usePathname();

  const nav = [
    { name: 'Dashboard', href: '/dashboard', icon: DashboardSquare01Icon },
    { name: 'Consultations', href: '/consultations', icon: Calendar03Icon },
    { name: 'Find Doctors', href: '/doctors', icon: Search01Icon },
    { name: 'Medicines', href: '/medicines', icon: MedicineBottle01Icon },
    { name: 'Health Records', href: '/health-records', icon: Folder01Icon },
    { name: 'Vitals', href: '/vitals', icon: Activity01Icon },
    { name: 'Family', href: '/family', icon: UserMultiple02Icon },
    { name: 'Notifications', href: '/notifications', icon: Notification01Icon },
    { name: 'Chat', href: '/chat', icon: Message01Icon },
    { name: 'AI Diet Planner', href: '/ai/diet-planner', icon: AiBrain01Icon },
    { name: 'Health Bot', href: '/ai/health-bot', icon: SmartPhone01Icon },
  ];

  if (role === 'doctor') {
    nav.splice(1, 0, { name: 'Doctor Panel', href: '/doctor', icon: UserIcon });
  }

  if (role === 'admin') {
    nav.splice(1, 0, { name: 'Admin Panel', href: '/admin', icon: Shield01Icon });
  }

  return (
    <aside style={{ width: '280px', background: 'white', borderRight: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', height: '100vh', position: 'sticky', top: 0 }} className="hidden md:flex">
      <div style={{ padding: '1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #0D9488, #6366F1)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <HugeiconsIcon icon={HeartPulseIcon} size={20} color="white" strokeWidth={2} />
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.25rem', color: '#0F172A' }}>Nirogitanman</span>
      </div>
      <div style={{ padding: '1.5rem 1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', overflowY: 'auto' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem', paddingLeft: '0.5rem' }}>Menu</div>
        {nav.map(item => {
          const active = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link key={item.name} href={item.href} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '12px', textDecoration: 'none', background: active ? 'linear-gradient(135deg, #0D9488, #6366F1)' : 'transparent', color: active ? 'white' : '#64748B', fontWeight: active ? 600 : 500, transition: 'all 0.2s' }}>
              <HugeiconsIcon icon={item.icon} size={20} color={active ? 'white' : '#94A3B8'} strokeWidth={active ? 2 : 1.5} />
              {item.name}
            </Link>
          );
        })}
      </div>
      <div style={{ padding: '1.5rem 1rem', borderTop: '1px solid #E2E8F0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <Link href="/settings" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '12px', textDecoration: 'none', color: '#64748B', fontWeight: 500, transition: 'all 0.2s' }}>
          <HugeiconsIcon icon={Settings02Icon} size={20} color="#94A3B8" strokeWidth={1.5} /> Settings
        </Link>
        <button onClick={() => signOut({ callbackUrl: '/' })} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '12px', background: 'none', border: 'none', color: '#EF4444', fontWeight: 500, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
          <HugeiconsIcon icon={Logout01Icon} size={20} color="#EF4444" strokeWidth={1.5} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
