import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
const mockMedicines = [
  { id:"1", name:"Metformin",    genericName:"Metformin HCl",   category:"Diabetes",     dosage:"500mg",   frequency:"Twice daily",      prescribedBy:"Dr. Priya Sharma", startDate:"2026-06-01", isActive:true  },
  { id:"2", name:"Lisinopril",   genericName:"Lisinopril",      category:"Hypertension", dosage:"10mg",    frequency:"Once daily",        prescribedBy:"Dr. Arjun Mehta",  startDate:"2026-05-15", isActive:true  },
  { id:"3", name:"Atorvastatin", genericName:"Atorvastatin",    category:"Cholesterol",  dosage:"20mg",    frequency:"Once at night",     prescribedBy:"Dr. Priya Sharma", startDate:"2026-04-20", isActive:true  },
  { id:"4", name:"Amoxicillin",  genericName:"Amoxicillin",     category:"Antibiotic",   dosage:"250mg",   frequency:"Three times daily", prescribedBy:"Dr. Ritu Agarwal", startDate:"2026-06-25", endDate:"2026-07-05", isActive:false },
  { id:"5", name:"Vitamin D3",   genericName:"Cholecalciferol", category:"Supplement",   dosage:"1000IU",  frequency:"Once daily",        prescribedBy:"Dr. Suresh Patel", startDate:"2026-06-01", isActive:true  },
  { id:"6", name:"Omeprazole",   genericName:"Omeprazole",      category:"Gastric",      dosage:"20mg",    frequency:"Before meals",      prescribedBy:"Dr. Arjun Mehta",  startDate:"2026-07-01", isActive:true  },
];
export async function GET() {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error:"Unauthorized" }, { status:401 });
  return NextResponse.json({ medicines: mockMedicines });
}