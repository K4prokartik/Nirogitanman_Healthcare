import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const BOT_RESPONSES: Record<string, string> = {
  default: "I understand your concern. Based on general health guidelines, I recommend consulting your primary care physician for a personalized assessment. Is there anything specific you'd like to know more about?",
  headache: "Headaches can have many causes — dehydration, stress, eye strain, or tension. Try drinking water, resting in a dark quiet room, and applying a cold compress. If headaches are severe or frequent, please consult a neurologist.",
  diet: "A balanced diet includes plenty of vegetables, fruits, whole grains, lean proteins, and healthy fats. Aim for at least 5 portions of fruit and vegetables daily, limit processed foods, and stay hydrated with 8+ glasses of water.",
  exercise: "WHO recommends at least 150 minutes of moderate-intensity aerobic activity per week. Brisk walking, cycling, and swimming are excellent choices. Always warm up before and cool down after exercise.",
  sleep: "Adults need 7-9 hours of quality sleep per night. Maintain a consistent sleep schedule, avoid screens 1 hour before bed, keep your room cool and dark, and limit caffeine after 2 PM.",
  stress: "Managing stress is vital for overall health. Try deep breathing, mindfulness, regular physical activity, and maintaining social connections. If stress feels overwhelming, consider speaking with a mental health professional.",
  fever: "For a mild fever (below 38.5°C), rest and stay hydrated. Paracetamol can help reduce fever and discomfort. If the fever is above 39°C, lasts more than 3 days, or is accompanied by severe symptoms, seek medical attention immediately.",
  diabetes: "Diabetes management involves monitoring blood glucose levels, following a low-glycemic diet, regular exercise, and taking prescribed medications. Regular HbA1c checks are important. Always follow your endocrinologist's guidance.",
};

function getBotResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("headache") || lower.includes("head pain") || lower.includes("migraine")) return BOT_RESPONSES.headache;
  if (lower.includes("diet") || lower.includes("nutrition") || lower.includes("food") || lower.includes("eat")) return BOT_RESPONSES.diet;
  if (lower.includes("exercise") || lower.includes("workout") || lower.includes("fitness") || lower.includes("gym")) return BOT_RESPONSES.exercise;
  if (lower.includes("sleep") || lower.includes("insomnia") || lower.includes("tired")) return BOT_RESPONSES.sleep;
  if (lower.includes("stress") || lower.includes("anxiety") || lower.includes("mental")) return BOT_RESPONSES.stress;
  if (lower.includes("fever") || lower.includes("temperature")) return BOT_RESPONSES.fever;
  if (lower.includes("diabetes") || lower.includes("sugar") || lower.includes("glucose")) return BOT_RESPONSES.diabetes;
  return BOT_RESPONSES.default;
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { message } = await req.json();
  if (!message?.trim()) return NextResponse.json({ error: "Message required" }, { status: 400 });
  await new Promise(r => setTimeout(r, 900));
  return NextResponse.json({ reply: getBotResponse(message), timestamp: new Date().toISOString() });
}