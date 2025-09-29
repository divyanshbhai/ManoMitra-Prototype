'use server';
/**
 * @fileOverview Detects human emotions from audio-visual input.
 *
 * - detectEmotionFromAudiovisual - A function that analyzes video and audio to detect emotions.
 * - DetectEmotionFromAudiovisualInput - The input type for the function.
 * - DetectEmotionFromAudiovisualOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DetectEmotionFromAudiovisualInputSchema = z.object({
  videoFrameDataUri: z
    .string()
    .describe(
      "A single video frame captured as a data URI, including a MIME type and Base64 encoding. Expected format: 'data:image/jpeg;base64,<encoded_data>'."
    ),
  audioDataUri: z
    .string()
    .describe(
      "A short audio clip as a data URI, including a MIME type and Base64 encoding. Expected format: 'data:audio/webm;base64,<encoded_data>'."
    ),
});
export type DetectEmotionFromAudiovisualInput = z.infer<typeof DetectEmotionFromAudiovisualInputSchema>;

const DetectEmotionFromAudiovisualOutputSchema = z.object({
  detectedEmotion: z.string().describe('The primary emotion detected from the analysis (e.g., happy, sad, stressed).'),
  explanation: z.string().describe('A brief explanation of why this emotion was detected, citing facial and vocal cues.'),
  emotions: z.object({
      happy: z.number().describe('Confidence score (0-1) for happiness.'),
      sad: z.number().describe('Confidence score (0-1) for sadness.'),
      neutral: z.number().describe('Confidence score (0-1) for neutrality.'),
      stressed: z.number().describe('Confidence score (0-1) for stress.'),
      angry: z.number().describe('Confidence score (0-1) for anger.'),
      surprised: z.number().describe('Confidence score (0-1) for surprise.'),
  }).describe('A breakdown of confidence scores for various emotions.')
});
export type DetectEmotionFromAudiovisualOutput = z.infer<typeof DetectEmotionFromAudiovisualOutputSchema>;

export async function detectEmotionFromAudiovisual(input: DetectEmotionFromAudiovisualInput): Promise<DetectEmotionFromAudiovisualOutput> {
  return detectEmotionFromAudiovisualFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectEmotionPrompt',
  input: { schema: DetectEmotionFromAudiovisualInputSchema },
  output: { schema: DetectEmotionFromAudiovisualOutputSchema },
  prompt: `You are an expert in audio-visual emotion recognition. Analyze the provided video frame and audio clip to determine the person's emotional state.

  Evaluate facial expressions, action units, vocal tone, pitch, and speaking rate.
  
  Based on your analysis, provide the primary detected emotion, an explanation for your conclusion, and a breakdown of confidence scores for the following emotions: happy, sad, neutral, stressed, angry, and surprised.

  Video Frame: {{media url=videoFrameDataUri}}
  Audio Clip: {{media url=audioDataUri}}`,
});

const detectEmotionFromAudiovisualFlow = ai.defineFlow(
  {
    name: 'detectEmotionFromAudiovisualFlow',
    inputSchema: DetectEmotionFromAudiovisualInputSchema,
    outputSchema: DetectEmotionFromAudiovisualOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
