import { config } from 'dotenv';
config();

import '@/ai/flows/detect-biometric-anomalies.ts';
import '@/ai/flows/generate-wellbeing-recommendations.ts';
import '@/ai/flows/text-to-speech.ts';
import '@/ai/flows/detect-emotion-from-audiovisual.ts';
import '@/ai/flows/generate-supportive-intervention.ts';
