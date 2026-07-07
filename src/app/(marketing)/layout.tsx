import type { Metadata } from "next";
import MarketingNav from "@/components/layout/MarketingNav";

export const metadata: Metadata = {
  title: "Nirogitanman — Your Digital Health Partner",
  description: "Access world-class healthcare from anywhere. Book consultations, manage prescriptions, and get AI-powered health guidance.",
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "#F8FAFC" }}>
      <MarketingNav />
      <main>{children}</main>
      <footer className="py-12 text-center" style={{ background: "#0F172A", color: "#94A3B8" }}>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "0.875rem" }}>
          © 2026 Nirogitanman. Your health, our priority.
        </p>
      </footer>
    </div>
  );
}