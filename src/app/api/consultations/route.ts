import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
const mockConsultations = [
  { id:"1", doctorName:"Dr. Priya Sharma",  specialty:"Cardiologist",      scheduledAt:"2026-07-10T10:00:00Z", type:"virtual",   status:"scheduled",  location:"Video Call" },
  { id:"2", doctorName:"Dr. Arjun Mehta",   specialty:"General Physician", scheduledAt:"2026-07-12T14:30:00Z", type:"in-person", status:"scheduled",  location:"City Health Clinic, Mumbai" },
  { id:"3", doctorName:"Dr. Ritu Agarwal",  specialty:"Dermatologist",     scheduledAt:"2026-07-05T09:00:00Z", type:"virtual",   status:"completed",  location:"Video Call" },
  { id:"4", doctorName:"Dr. Suresh Patel",  specialty:"Orthopedic",        scheduledAt:"2026-06-28T11:00:00Z", type:"in-person", status:"completed",  location:"Apollo Hospital" },
  { id:"5", doctorName:"Dr. Kavita Reddy",  specialty:"Neurologist",       scheduledAt:"2026-07-15T16:00:00Z", type:"virtual",   status:"scheduled",  location:"Video Call" },
];
export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error:"Unauthorized" }, { status:401 });
  return NextResponse.json({ consultations: mockConsultations });
}