import { EmotionSimulationClient } from '@/components/emotion-simulation-client';

export default function EmotionSimulationPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:gap-8 md:p-6 lg:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-semibold">
          Emotion Recognition Simulation
        </h1>
      </div>
      <EmotionSimulationClient />
    </main>
  );
}
