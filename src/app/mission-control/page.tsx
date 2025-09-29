import { MissionControlClient } from '@/components/mission-control-client';

export default function MissionControlPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:gap-8 md:p-6 lg:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-semibold">
          Mission Control Comms
        </h1>
      </div>
      <MissionControlClient />
    </main>
  );
}
