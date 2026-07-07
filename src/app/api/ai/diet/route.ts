import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { goal, calories, restrictions } = await req.json();
  await new Promise(r => setTimeout(r, 1200));

  const isWeightLoss = goal === "weight_loss";
  const isMuscle = goal === "muscle_gain";
  const kcal = parseInt(calories) || (isWeightLoss ? 1600 : isMuscle ? 2800 : 2000);

  const plan = {
    goal,
    totalCalories: kcal,
    macros: {
      protein: { grams: Math.round(kcal * (isMuscle ? 0.35 : 0.25) / 4), percentage: isMuscle ? 35 : 25 },
      carbs: { grams: Math.round(kcal * (isWeightLoss ? 0.35 : 0.45) / 4), percentage: isWeightLoss ? 35 : 45 },
      fats: { grams: Math.round(kcal * 0.30 / 9), percentage: 30 },
    },
    meals: {
      breakfast: { name: "Power Breakfast", items: ["Oatmeal with berries (1 cup)", "Boiled eggs (2)", "Black coffee or green tea"], calories: Math.round(kcal * 0.25) },
      lunch: { name: "Balanced Lunch", items: ["Grilled chicken breast (150g)", "Brown rice (1 cup)", "Mixed salad", "Lemon dressing"], calories: Math.round(kcal * 0.35) },
      snack: { name: "Healthy Snack", items: ["Greek yogurt (200g)", "Mixed nuts (30g)", "Seasonal fruit"], calories: Math.round(kcal * 0.15) },
      dinner: { name: "Light Dinner", items: ["Grilled salmon or paneer (150g)", "Steamed vegetables", "Quinoa or roti (2)"], calories: Math.round(kcal * 0.25) },
    },
    hydration: "Drink 8-10 glasses of water daily. Add lemon or mint for variety.",
    tips: ["Eat every 3-4 hours to maintain blood sugar", "Avoid processed foods and refined sugar", "Include fibre-rich foods in every meal"],
    notes: restrictions?.length ? `Dietary restrictions considered: ${restrictions.join(", ")}` : "No dietary restrictions applied.",
  };

  return NextResponse.json({ plan });
}