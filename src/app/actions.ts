
'use server';

import { z } from 'zod';
import { adjustTicketPriceWithLLM } from '@/ai/flows/adjust-ticket-price-with-llm';
import type { AdjustTicketPriceWithLLMInput } from '@/ai/flows/adjust-ticket-price-with-llm';

const pricingSchema = z.object({
  basePrice: z.coerce.number().min(0, "Base price must be a positive number."),
  demand: z.coerce.number().int().min(0, "Demand must be a positive integer."),
  daysUntilEvent: z.coerce.number().int().min(0, "Days must be a positive integer."),
});

export async function runDynamicPricing(values: z.infer<typeof pricingSchema>) {
    const validatedFields = pricingSchema.safeParse(values);

    if (!validatedFields.success) {
        return { success: false, error: "Invalid input. Please check the values and try again." };
    }

    try {
        const result = await adjustTicketPriceWithLLM(validatedFields.data as AdjustTicketPriceWithLLMInput);
        return { success: true, data: result };
    } catch (error) {
        console.error("Dynamic Pricing Error:", error);
        return { success: false, error: 'An AI error occurred while calculating the price.' };
    }
}

const sumSchema = z.object({
  num1: z.coerce.number(),
  num2: z.coerce.number(),
});


export async function runSum(values: z.infer<typeof sumSchema>) {
    const validatedFields = sumSchema.safeParse(values);
    if (!validatedFields.success) {
        return { success: false, error: "Invalid input. Please enter valid numbers." };
    }
    try {
        const sum = validatedFields.data.num1 + validatedFields.data.num2;
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        return { success: true, data: { sum } };
    }
    catch (error) {
        console.error("Sum Error:", error);
        return { success: false, error: 'An error occurred while calculating the sum.' };
    }
}
