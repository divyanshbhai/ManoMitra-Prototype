export type BiometricData = {
  heartRate: number;
  sleepDuration: number;
  mood: 'Happy' | 'Neutral' | 'Stressed' | 'Sad';
};

export type HistoricalData = {
  date: string;
  heartRate: number;
  sleepDuration: number;
};

export type EducationalResource = {
  id: string;
  title: string;
  description: string;
  category: string;
  imageId: string;
};

export type AnomalyReport = {
  anomalyDetected: boolean;
  explanation: string;
  confidenceScore: number;
  riskThreshold: number;
};

export type WellbeingRecommendations = {
  recommendations: string;
};

export type FormState = {
  anomalyReport: AnomalyReport | null;
  recommendations: WellbeingRecommendations | null;
  message: string | null;
};

export type MissionControlFormState = {
  audioMessage: string | null;
  message: string | null;
};

export type EmotionReport = {
    detectedEmotion: string;
    explanation: string;
    emotions: {
      happy: number;
      sad: number;
      neutral: number;
      stressed: number;
      angry: number;
      surprised: number;
    };
};
  
export type Intervention = {
    suggestion: string;
};
  
export type EmotionSimulationFormState = {
    emotionReport: EmotionReport | null;
    intervention: Intervention | null;
    message: string | null;
};
