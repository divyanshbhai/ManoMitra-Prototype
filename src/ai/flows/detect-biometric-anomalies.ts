'use server';
/**
 * @fileOverview Detects anomalies in astronaut biometric data.
 *
 * - detectBiometricAnomalies - A function that detects anomalies in biometric data.
 * - DetectBiometricAnomaliesInput - The input type for the detectBiometricAnomalies function.
 * - DetectBiometricAnomaliesOutput - The return type for the detectBiometricAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectBiometricAnomaliesInputSchema = z.object({
  heartRate: z.number().describe("The astronaut's heart rate in beats per minute."),
  sleepDuration: z.number().describe("The duration of the astronaut's sleep in hours."),
  mood: z.string().describe("The astronaut's self-reported mood (e.g., happy, sad, stressed)."),
  baselineHeartRate: z.number().describe("The astronaut's baseline heart rate in beats per minute."),
  baselineSleepDuration: z.number().describe("The astronaut's baseline sleep duration in hours."),
  recentEvents: z.string().describe('Any recent events that may have affected the astronaut\'s health.'),
});
export type DetectBiometricAnomaliesInput = z.infer<typeof DetectBiometricAnomaliesInputSchema>;

const DetectBiometricAnomaliesOutputSchema = z.object({
  anomalyDetected: z.boolean().describe('Whether an anomaly has been detected in the biometric data.'),
  explanation: z.string().describe('An explanation of why the anomaly was detected or not detected.'),
  confidenceScore: z.number().describe('The confidence score of the anomaly detection, from 0 to 1.'),
  riskThreshold: z.number().describe('The risk threshold that was used to determine if an anomaly was present.')
});
export type DetectBiometricAnomaliesOutput = z.infer<typeof DetectBiometricAnomaliesOutputSchema>;

export async function detectBiometricAnomalies(input: DetectBiometricAnomaliesInput): Promise<DetectBiometricAnomaliesOutput> {
  return detectBiometricAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectBiometricAnomaliesPrompt',
  input: {schema: DetectBiometricAnomaliesInputSchema},
  output: {schema: DetectBiometricAnomaliesOutputSchema},
  prompt: `You are an AI system that analyzes astronaut biometric data to detect anomalies.

  Analyze the following biometric data and determine if there are any anomalies compared to the astronaut's baseline.

  Heart Rate: {{heartRate}} bpm
  Sleep Duration: {{sleepDuration}} hours
  Mood: {{mood}}
  Recent Events: {{recentEvents}}

  Baseline Heart Rate: {{baselineHeartRate}} bpm
  Baseline Sleep Duration: {{baselineSleepDuration}} hours

  Consider all factors and provide a clear explanation for your determination. Set anomalyDetected to true if an anomaly is detected, and false otherwise.
  
  The risk threshold for anomaly detection is 0.75.
  
  Provide a confidence score for your assessment, representing the probability that your analysis is correct.
  `,
});

const detectBiometricAnomaliesFlow = ai.defineFlow(
  {
    name: 'detectBiometricAnomaliesFlow',
    inputSchema: DetectBiometricAnomaliesInputSchema,
    outputSchema: DetectBiometricAnomaliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
