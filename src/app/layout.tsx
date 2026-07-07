import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Nirogitanman — Your Digital Health Partner',
  description: 'Access world-class healthcare from anywhere. Book consultations, manage prescriptions, and get AI-powered health guidance with Nirogitanman.',
  keywords: ['healthcare', 'telemedicine', 'AI health', 'doctor consultation', 'prescription management'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}