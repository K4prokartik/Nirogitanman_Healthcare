'use server';

import { ApiError } from '@/lib/api';
import type { AIChatInput, DietInput } from '@/lib/validators';
import type { AIProviderResponse, DietProviderResponse } from '@/lib/ai/types';

const AI_PROVIDER_URL = process.env.AI_PROVIDER_URL;
const AI_PROVIDER_API_KEY = process.env.AI_PROVIDER_API_KEY;

const SAFETY_NOTE =
  'This is general wellness information, not a diagnosis or substitute for care from a licensed clinician. Seek urgent medical care for severe, sudden, or worsening symptoms.';

async function postToProvider<TResponse>(path: string, payload: Record<string, unknown>): Promise<TResponse> {
  if (!AI_PROVIDER_URL || !AI_PROVIDER_API_KEY) {
    throw new ApiError('AI provider is not configured', 503, 'SERVICE_UNAVAILABLE');
  }

  const response = await fetchWithRetry(new URL(path, AI_PROVIDER_URL), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${AI_PROVIDER_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new ApiError('AI provider request failed', 502, 'SERVICE_UNAVAILABLE');
  }

  return response.json() as Promise<TResponse>;
}

async function fetchWithRetry(url: URL, init: RequestInit) {
  try {
    return await fetch(url, init);
  } catch {
    return fetch(url, init);
  }
}

function createDevelopmentChatResponse(input: AIChatInput): AIProviderResponse {
  const message = input.message.toLowerCase();
  const suggestions = [
    'Track when this started, what makes it better or worse, and any medicines you have taken.',
    'Hydrate, rest, and avoid making major treatment changes without a clinician.',
    'Book a consultation if symptoms persist, worsen, or affect daily activity.',
  ];

  if (message.includes('sleep')) {
    suggestions.unshift('Keep a consistent sleep time, reduce screens before bed, and avoid caffeine late in the day.');
  } else if (message.includes('diet') || message.includes('eat') || message.includes('food')) {
    suggestions.unshift('Build meals around protein, fiber-rich carbohydrates, vegetables, and healthy fats.');
  } else if (message.includes('stress') || message.includes('anxiety')) {
    suggestions.unshift('Try slow breathing for 2 minutes, a short walk, and writing down the next single action you can control.');
  } else if (message.includes('pain')) {
    suggestions.unshift('Note pain location, severity from 1-10, duration, and whether movement or pressure changes it.');
  }

  return {
    reply: [
      '**Development Mode**',
      '',
      `I understood your question: "${input.message}".`,
      '',
      'Here are practical next steps:',
      ...suggestions.slice(0, 4).map((item) => `- ${item}`),
      '',
      SAFETY_NOTE,
    ].join('\n'),
  };
}

function createDevelopmentDietPlan(input: DietInput): DietProviderResponse {
  const totalCalories = Number(input.calories || 2000);
  const goalLabel = input.goal.replace('_', ' ');
  const restrictions = input.restrictions.length ? input.restrictions.join(', ') : 'none listed';

  return {
    plan: {
      totalCalories,
      macros: {
        protein: { grams: Math.round((totalCalories * 0.25) / 4), percentage: 25 },
        carbs: { grams: Math.round((totalCalories * 0.5) / 4), percentage: 50 },
        fats: { grams: Math.round((totalCalories * 0.25) / 9), percentage: 25 },
      },
      meals: {
        breakfast: {
          name: 'Development Mode Breakfast',
          calories: Math.round(totalCalories * 0.25),
          items: ['Oats or poha with curd', 'One fruit', 'Water'],
        },
        lunch: {
          name: 'Development Mode Lunch',
          calories: Math.round(totalCalories * 0.35),
          items: ['Dal, paneer, eggs, or lean protein', 'Vegetables', 'Rice or roti'],
        },
        snack: {
          name: 'Development Mode Snack',
          calories: Math.round(totalCalories * 0.1),
          items: ['Nuts, sprouts, or yogurt', 'Unsweetened drink'],
        },
        dinner: {
          name: 'Development Mode Dinner',
          calories: Math.round(totalCalories * 0.3),
          items: ['Light protein serving', 'Salad or cooked vegetables', 'Small whole-grain portion'],
        },
      },
      hydration: 'Development Mode: drink water steadily through the day unless a clinician has restricted fluids.',
      tips: [
        `Goal: ${goalLabel}.`,
        `Restrictions considered: ${restrictions}.`,
        'Adjust portions based on hunger, activity, and medical guidance.',
        SAFETY_NOTE,
      ],
      notes: 'Development Mode plan generated because the external AI provider is not configured or unavailable.',
    },
  };
}

function isProviderConfigured() {
  return Boolean(AI_PROVIDER_URL && AI_PROVIDER_API_KEY);
}

export async function sendAIMessage(input: AIChatInput & { userId: string }): Promise<AIProviderResponse> {
  if (!isProviderConfigured()) {
    return createDevelopmentChatResponse(input);
  }

  let response: AIProviderResponse;
  try {
    response = await postToProvider<AIProviderResponse>('/chat', input);
  } catch {
    return createDevelopmentChatResponse(input);
  }

  if (!response.reply?.trim()) {
    return createDevelopmentChatResponse(input);
  }
  return response;
}

export async function generateDietPlan(input: DietInput & { userId: string }): Promise<DietProviderResponse> {
  if (!isProviderConfigured()) {
    return createDevelopmentDietPlan(input);
  }

  let response: DietProviderResponse;
  try {
    response = await postToProvider<DietProviderResponse>('/diet', input);
  } catch {
    return createDevelopmentDietPlan(input);
  }

  if (!response.plan?.totalCalories || !response.plan.meals) {
    return createDevelopmentDietPlan(input);
  }
  return response;
}
