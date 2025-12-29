'use server';

/**
 * @fileOverview Adjusts ticket price dynamically using LLM based on base price, demand, and days until the event.
 *
 * - adjustTicketPriceWithLLM - A function that calculates the final ticket price.
 * - AdjustTicketPriceWithLLMInput - The input type for the adjustTicketPriceWithLLM function.
 * - AdjustTicketPriceWithLLMOutput - The return type for the adjustTicketPriceWithLLM function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustTicketPriceWithLLMInputSchema = z.object({
  basePrice: z.number().describe('The base price of the ticket.'),
  demand: z.number().describe('The demand for the ticket (e.g., number of requests).'),
  daysUntilEvent: z.number().describe('The number of days until the event.'),
});
export type AdjustTicketPriceWithLLMInput = z.infer<
  typeof AdjustTicketPriceWithLLMInputSchema
>;

const AdjustTicketPriceWithLLMOutputSchema = z.object({
  finalPrice: z.number().describe('The dynamically adjusted final price of the ticket.'),
});
export type AdjustTicketPriceWithLLMOutput = z.infer<
  typeof AdjustTicketPriceWithLLMOutputSchema
>;

export async function adjustTicketPriceWithLLM(
  input: AdjustTicketPriceWithLLMInput
): Promise<AdjustTicketPriceWithLLMOutput> {
  return adjustTicketPriceWithLLMFlow(input);
}

const adjustTicketPriceWithLLMPrompt = ai.definePrompt({
  name: 'adjustTicketPriceWithLLMPrompt',
  input: {schema: AdjustTicketPriceWithLLMInputSchema},
  output: {schema: AdjustTicketPriceWithLLMOutputSchema},
  prompt: `You are an expert in dynamic ticket pricing. Given the base price of a ticket, the current demand, and the number of days until the event, calculate the optimal final ticket price.

Consider these factors:
* High demand should increase the price.
* Fewer days until the event should increase the price (as urgency grows).

Base Price: {{{basePrice}}}
Demand: {{{demand}}}
Days Until Event: {{{daysUntilEvent}}}

Return the final price as a number.
`,
});

const adjustTicketPriceWithLLMFlow = ai.defineFlow(
  {
    name: 'adjustTicketPriceWithLLMFlow',
    inputSchema: AdjustTicketPriceWithLLMInputSchema,
    outputSchema: AdjustTicketPriceWithLLMOutputSchema,
  },
  async input => {
    const {output} = await adjustTicketPriceWithLLMPrompt(input);
    return output!;
  }
);
