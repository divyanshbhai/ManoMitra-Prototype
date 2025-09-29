import type { HistoricalData, EducationalResource } from './types';

export const mockHistoricalData: HistoricalData[] = [
  { date: 'Mon', heartRate: 68, sleepDuration: 7.2 },
  { date: 'Tue', heartRate: 71, sleepDuration: 6.8 },
  { date: 'Wed', heartRate: 66, sleepDuration: 8.1 },
  { date: 'Thu', heartRate: 75, sleepDuration: 6.5 },
  { date: 'Fri', heartRate: 72, sleepDuration: 7.0 },
  { date: 'Sat', heartRate: 69, sleepDuration: 8.5 },
  { date: 'Sun', heartRate: 67, sleepDuration: 7.8 },
];

export const educationalResources: EducationalResource[] = [
  {
    id: 'mental-health-space',
    title: 'Mental Resilience in Isolation',
    description: 'Techniques for maintaining mental well-being during long-duration space missions.',
    category: 'Mental Health',
    imageId: 'mental-health-resource',
  },
  {
    id: 'microgravity-exercise',
    title: 'Exercise in Microgravity',
    description: 'A guide to effective physical training to counter muscle and bone density loss in space.',
    category: 'Physical Health',
    imageId: 'physical-exercise-resource',
  },
  {
    id: 'space-nutrition',
    title: 'Nutrition for Peak Performance',
    description: 'Understanding the dietary needs of an astronaut to maintain health and energy levels.',
    category: 'Nutrition',
    imageId: 'nutrition-guide-resource',
  },
];

export const availableWellbeingResources = `
- Meditation and mindfulness exercises (10-15 minute guided sessions available)
- Zero-gravity yoga and stretching routines
- High-intensity interval training (HIIT) on the station's treadmill/cycle
- Cognitive-behavioral therapy (CBT) self-guided modules
- Increasing hydration and adjusting electrolyte intake
- Social connection: schedule a video call with family or crewmates
- Journaling prompts for stress reflection
`;

// Simulate async data fetching
export async function getHistoricalData(): Promise<HistoricalData[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockHistoricalData);
    }, 200);
  });
}
