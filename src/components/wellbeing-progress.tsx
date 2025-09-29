import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ProgressChart } from '@/components/progress-chart';
import { getHistoricalData } from '@/lib/data';
import { TrendingUp } from 'lucide-react';

export async function WellbeingProgress() {
  const historicalData = await getHistoricalData();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <TrendingUp />
          Well-being Trends
        </CardTitle>
        <CardDescription>
          Your biometric data over the last 7 days.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ProgressChart data={historicalData} />
      </CardContent>
    </Card>
  );
}
