'use server';
/**
 * @fileOverview Generates a short, supportive intervention based on a detected emotion.
 *
 * - generateSupportiveIntervention - A function that generates the intervention.
 * - GenerateSupportiveInterventionInput - The input type for the function.
 * - GenerateSupportiveInterventionOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateSupportiveInterventionInputSchema = z.object({
  emotion: z.string().describe('The detected emotion (e.g., happy, sad, stressed).'),
});
export type GenerateSupportiveInterventionInput = z.infer<typeof GenerateSupportiveInterventionInputSchema>;

const GenerateSupportiveInterventionOutputSchema = z.object({
  suggestion: z.string().describe('A brief, supportive, and empathetic message based on the detected emotion.'),
});
export type GenerateSupportiveInterventionOutput = z.infer<typeof GenerateSupportiveInterventionOutputSchema>;

export async function generateSupportiveIntervention(input: GenerateSupportiveInterventionInput): Promise<GenerateSupportiveInterventionOutput> {
  return generateSupportiveInterventionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'supportiveInterventionPrompt',
  input: { schema: GenerateSupportiveInterventionInputSchema },
  output: { schema: GenerateSupportiveInterventionOutputSchema },
  prompt: `You are an empathetic AI companion for an astronaut. The astronaut is currently feeling {{emotion}}.

  Generate a single, short, supportive, and non-intrusive sentence to offer psychological support. Use principles of motivational interviewing or cognitive-behavioral therapy where appropriate, but keep it very brief and conversational.
  
  Example for "Stressed": "It looks like you might be under some pressure. Remember to take a deep breath."
  Example for "Happy": "It's great to see you smiling. Keep that positive energy going."
  `,
});

const generateSupportiveInterventionFlow = ai.defineFlow(
  {
    name: 'generateSupportiveInterventionFlow',
    inputSchema: GenerateSupportiveInterventionInputSchema,
    outputSchema: GenerateSupportiveInterventionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
