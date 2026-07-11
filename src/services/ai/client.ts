'use server';

import {
  generateDietPlan as generateProviderDietPlan,
  sendAIMessage as sendProviderAIMessage,
} from './provider';
import type { AIChatInput, DietInput } from '@/lib/validators';

export async function sendAIMessage(input: AIChatInput & { userId: string }) {
  return sendProviderAIMessage(input);
}

export async function generateDietPlan(input: DietInput & { userId: string }) {
  return generateProviderDietPlan(input);
}
