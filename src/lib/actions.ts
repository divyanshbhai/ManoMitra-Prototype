'use server';

import { z } from 'zod';
import { detectBiometricAnomalies } from '@/ai/flows/detect-biometric-anomalies';
import { generateWellbeingRecommendations } from '@/ai/flows/generate-wellbeing-recommendations';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import type { FormState, MissionControlFormState, EmotionSimulationFormState } from './types';
import { availableWellbeingResources } from './data';
import { revalidatePath } from 'next/cache';
import { detectEmotionFromAudiovisual } from '@/ai/flows/detect-emotion-from-audiovisual';
import { generateSupportiveIntervention } from '@/ai/flows/generate-supportive-intervention';

const BiometricFormSchema = z.object({
  heartRate: z.coerce.number().min(30, "Heart rate seems too low.").max(220, "Heart rate seems too high."),
  sleepDuration: z.coerce.number().min(0).max(24, "Sleep duration must be between 0 and 24 hours."),
  mood: z.enum(['Happy', 'Neutral', 'Stressed', 'Sad']),
});

export async function submitBiometricData(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = BiometricFormSchema.safeParse({
      heartRate: formData.get('heartRate'),
      sleepDuration: formData.get('sleepDuration'),
      mood: formData.get('mood'),
    });

    if (!validatedFields.success) {
      return {
        ...initialState,
        message: 'Invalid form data. Please check your inputs.',
      };
    }

    const { heartRate, sleepDuration, mood } = validatedFields.data;

    const baseline = {
      baselineHeartRate: 70,
      baselineSleepDuration: 7.5,
      recentEvents: 'Routine space station operations.',
    };

    const anomalyReport = await detectBiometricAnomalies({
      heartRate,
      sleepDuration,
      mood,
      ...baseline,
    });
    
    const recommendations = await generateWellbeingRecommendations({
        heartRate,
        sleepDuration,
        mood,
        anomalies: anomalyReport.explanation,
        availableResources: availableWellbeingResources,
    });

    revalidatePath('/');
    return {
      anomalyReport,
      recommendations,
      message: 'Data processed successfully.',
    };
  } catch (error) {
    console.error(error);
    return {
      ...initialState,
      message: 'An unexpected error occurred while analyzing data.',
    };
  }
}

const initialState: FormState = {
    anomalyReport: null,
    recommendations: null,
    message: null,
};


const MessageFormSchema = z.object({
  messageText: z.string().min(1, 'Message cannot be empty.'),
});

export async function sendMessageToGround(
  prevState: MissionControlFormState,
  formData: FormData
): Promise<MissionControlFormState> {
  try {
    const validatedFields = MessageFormSchema.safeParse({
      messageText: formData.get('messageText'),
    });

    if (!validatedFields.success) {
      return {
        ...missionControlInitialState,
        message: 'Invalid form data. Message cannot be empty.',
      };
    }

    const { messageText } = validatedFields.data;

    const ttsResponse = await textToSpeech(messageText);

    if (!ttsResponse.media) {
      return {
        ...missionControlInitialState,
        message: 'Failed to generate audio from text.',
      };
    }

    revalidatePath('/mission-control');
    return {
      audioMessage: ttsResponse.media,
      message: 'Message sent successfully.',
    };
  } catch (error) {
    console.error(error);
    return {
      ...missionControlInitialState,
      message: 'An unexpected error occurred while sending the message.',
    };
  }
}

const missionControlInitialState: MissionControlFormState = {
  audioMessage: null,
  message: null,
};

const EmotionSimulationFormSchema = z.object({
  videoFrame: z.string().min(1, 'Video frame is missing.'),
  audioRecording: z.string().min(1, 'Audio recording is missing.'),
});

const emotionSimulationInitialState: EmotionSimulationFormState = {
    emotionReport: null,
    intervention: null,
    message: null,
  };
  

export async function analyzeEmotions(prevState: EmotionSimulationFormState, formData: FormData): Promise<EmotionSimulationFormState> {
    try {
        const validatedFields = EmotionSimulationFormSchema.safeParse({
            videoFrame: formData.get('videoFrame'),
            audioRecording: formData.get('audioRecording'),
        });

        if (!validatedFields.success) {
            return {
                ...emotionSimulationInitialState,
                message: 'Missing video or audio data. Please record again.',
            };
        }

        const { videoFrame, audioRecording } = validatedFields.data;
        
        const [emotionReport, intervention] = await Promise.all([
            detectEmotionFromAudiovisual({
                videoFrameDataUri: videoFrame,
                audioDataUri: audioRecording,
            }),
            generateSupportiveIntervention({
                emotion: (await detectEmotionFromAudiovisual({ videoFrameDataUri: videoFrame, audioDataUri: audioRecording })).detectedEmotion
            })
        ]);
        
        revalidatePath('/emotion-simulation');
        return {
            emotionReport,
            intervention,
            message: 'Analysis complete.'
        };

    } catch (error) {
        console.error('Error analyzing emotions:', error);
        return {
            ...emotionSimulationInitialState,
            message: 'An unexpected error occurred during emotion analysis.',
        };
    }
}
