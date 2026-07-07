"use client";
import Link from "next/link";
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon, HeartPulseIcon, UserIcon } from "@hugeicons/core-free-icons";

export default function MarketingNav() {
  const [open, setOpen] = useState(false);
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid #E2E8F0" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: "64px" }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", textDecoration: "none" }}>
          <div style={{ width: "32px", height: "32px", background: "linear-gradient(135deg, #0D9488, #6366F1)", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <HugeiconsIcon icon={HeartPulseIcon} size={18} color="white" strokeWidth={2} />
          </div>
          <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A" }}>Nirogitanman</span>
        </Link>
        <div style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="hidden md:flex">
          {[{href:"/about",label:"About"},{href:"/pricing",label:"Pricing"}].map(item => (
            <Link key={item.href} href={item.href} style={{ fontFamily: "Inter, sans-serif", color: "#64748B", textDecoration: "none", fontSize: "0.9rem", fontWeight: 500, transition: "color 0.2s" }}>{item.label}</Link>
          ))}
          <Link href="/auth/signin" style={{ display: "flex", alignItems: "center", gap: "0.4rem", padding: "0.5rem 1.2rem", background: "linear-gradient(135deg, #0D9488, #6366F1)", color: "white", borderRadius: "8px", textDecoration: "none", fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "0.875rem" }}>
            <HugeiconsIcon icon={UserIcon} size={15} color="white" strokeWidth={2} />
            Sign In
          </Link>
        </div>
        <button onClick={() => setOpen(!open)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex" }} className="md:hidden">
          <HugeiconsIcon icon={open ? Cancel01Icon : Menu01Icon} size={24} color="#0F172A" strokeWidth={2} />
        </button>
      </div>
      {open && (
        <div style={{ background: "white", borderTop: "1px solid #E2E8F0", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <Link href="/about" style={{ color: "#64748B", textDecoration: "none", fontFamily: "Inter, sans-serif" }}>About</Link>
          <Link href="/pricing" style={{ color: "#64748B", textDecoration: "none", fontFamily: "Inter, sans-serif" }}>Pricing</Link>
          <Link href="/auth/signin" style={{ color: "#0D9488", textDecoration: "none", fontFamily: "Inter, sans-serif", fontWeight: 600 }}>Sign In</Link>
        </div>
      )}
    </nav>
  );
}