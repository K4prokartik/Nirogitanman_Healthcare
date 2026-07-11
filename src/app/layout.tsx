import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Nirogitanman - Your Digital Health Partner',
  description: 'Access world-class healthcare from anywhere. Book consultations, manage prescriptions, and get AI-powered health guidance with Nirogitanman.',
  keywords: ['healthcare', 'telemedicine', 'AI health', 'doctor consultation', 'prescription management'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
