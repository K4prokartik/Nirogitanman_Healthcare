export type AIProviderResponse = {
  reply: string;
};

export type DietMeal = {
  name: string;
  calories: number;
  items: string[];
};

export type DietProviderResponse = {
  plan: {
    totalCalories: number;
    macros: {
      protein: { grams: number; percentage: number };
      carbs: { grams: number; percentage: number };
      fats: { grams: number; percentage: number };
    };
    meals: Record<string, DietMeal>;
    hydration?: string;
    tips?: string[];
    notes?: string;
  };
};
