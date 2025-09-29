'use client';

import type { HistoricalData } from '@/lib/types';
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ComposedChart,
} from 'recharts';

import {
  ChartContainer,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip as ChartTooltipWrapper
} from '@/components/ui/chart';
import type { ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  heartRate: {
    label: 'Heart Rate (BPM)',
    color: 'hsl(var(--accent))',
  },
  sleepDuration: {
    label: 'Sleep (Hours)',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function ProgressChart({ data }: { data: HistoricalData[] }) {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <ComposedChart
        accessibilityLayer
        data={data}
        margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="date"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis
          yAxisId="left"
          orientation="left"
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
          axisLine={false}
        />
         <YAxis
          yAxisId="right"
          orientation="right"
          stroke="hsl(var(--muted-foreground))"
          tickLine={false}
          axisLine={false}
        />
        <ChartTooltipWrapper
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          dataKey="heartRate"
          type="monotone"
          stroke="var(--color-heartRate)"
          strokeWidth={2}
          dot={true}
          yAxisId="left"
          name="Heart Rate"
        />
        <Bar
          dataKey="sleepDuration"
          fill="var(--color-sleepDuration)"
          radius={4}
          yAxisId="right"
          name="Sleep Duration"
        />
      </ComposedChart>
    </ChartContainer>
  );
}
