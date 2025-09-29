import { DashboardCore } from '@/components/dashboard-core';
import { WellbeingProgress } from '@/components/wellbeing-progress';

export default function DashboardPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:gap-8 md:p-6 lg:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-semibold">
          Astronaut Well-being Dashboard
        </h1>
      </div>
      <div className="grid auto-rows-max gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <DashboardCore />
        </div>
        <div className="lg:col-span-2">
          <WellbeingProgress />
        </div>
      </div>
    </main>
  );
}
