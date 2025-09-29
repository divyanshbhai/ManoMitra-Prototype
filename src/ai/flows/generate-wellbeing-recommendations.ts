'use server';
/**
 * @fileOverview Generates personalized well-being recommendations based on astronaut biometric data and detected anomalies.
 *
 * - generateWellbeingRecommendations - A function that generates well-being recommendations.
 * - GenerateWellbeingRecommendationsInput - The input type for the generateWellbeingRecommendations function.
 * - GenerateWellbeingRecommendationsOutput - The return type for the generateWellbeingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWellbeingRecommendationsInputSchema = z.object({
  heartRate: z.number().describe('The astronaut\'s heart rate in beats per minute.'),
  sleepDuration: z.number().describe('The astronaut\'s sleep duration in hours.'),
  mood: z.string().describe('The astronaut\'s current mood.'),
  anomalies: z.string().describe('Any detected anomalies in the astronaut\'s biometric data.'),
  availableResources: z
    .string()
    .describe(
      'A list of available resources that can be recommended to the astronaut, such as exercises, mindfulness techniques, and dietary adjustments.'
    ),
});
export type GenerateWellbeingRecommendationsInput = z.infer<
  typeof GenerateWellbeingRecommendationsInputSchema
>;

const GenerateWellbeingRecommendationsOutputSchema = z.object({
  recommendations: z
    .string()
    .describe('Personalized well-being recommendations for the astronaut.'),
});
export type GenerateWellbeingRecommendationsOutput = z.infer<
  typeof GenerateWellbeingRecommendationsOutputSchema
>;

export async function generateWellbeingRecommendations(
  input: GenerateWellbeingRecommendationsInput
): Promise<GenerateWellbeingRecommendationsOutput> {
  return generateWellbeingRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWellbeingRecommendationsPrompt',
  input: {schema: GenerateWellbeingRecommendationsInputSchema},
  output: {schema: GenerateWellbeingRecommendationsOutputSchema},
  prompt: `You are an AI assistant specializing in providing well-being recommendations for astronauts.

  Based on the astronaut's biometric data, detected anomalies, and available resources, generate personalized well-being recommendations.

  Biometric Data:
  - Heart Rate: {{heartRate}} bpm
  - Sleep Duration: {{sleepDuration}} hours
  - Mood: {{mood}}
  - Anomalies: {{anomalies}}

  Available Resources: {{availableResources}}

  Recommendations:`,
});

const generateWellbeingRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateWellbeingRecommendationsFlow',
    inputSchema: GenerateWellbeingRecommendationsInputSchema,
    outputSchema: GenerateWellbeingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
