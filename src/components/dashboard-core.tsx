'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { submitBiometricData } from '@/lib/actions';
import type { FormState } from '@/lib/types';
import {
  AlertCircle,
  AlertTriangle,
  HeartPulse,
  BedDouble,
  Smile,
  LoaderCircle,
  Sparkles,
  ClipboardCheck,
} from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Progress } from './ui/progress';

const initialState: FormState = {
  anomalyReport: null,
  recommendations: null,
  message: null,
};

function BiometricForm() {
  const { pending } = useFormStatus();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Log Biometrics</CardTitle>
        <CardDescription>
          Enter your current biometric data for AI analysis.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="heartRate">
              <HeartPulse className="mr-2 inline-block h-4 w-4" />
              Heart Rate (BPM)
            </Label>
            <Input
              id="heartRate"
              name="heartRate"
              type="number"
              placeholder="e.g., 65"
              required
              disabled={pending}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="sleepDuration">
              <BedDouble className="mr-2 inline-block h-4 w-4" />
              Sleep (Hours)
            </Label>
            <Input
              id="sleepDuration"
              name="sleepDuration"
              type="number"
              step="0.1"
              placeholder="e.g., 7.5"
              required
              disabled={pending}
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label>
            <Smile className="mr-2 inline-block h-4 w-4" />
            Current Mood
          </Label>
          <RadioGroup
            name="mood"
            defaultValue="Neutral"
            className="flex space-x-4"
            required
            disabled={pending}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Happy" id="mood-happy" />
              <Label htmlFor="mood-happy">Happy</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Neutral" id="mood-neutral" />
              <Label htmlFor="mood-neutral">Neutral</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Stressed" id="mood-stressed" />
              <Label htmlFor="mood-stressed">Stressed</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="Sad" id="mood-sad" />
              <Label htmlFor="mood-sad">Sad</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Analyze Data
        </Button>
      </CardFooter>
    </Card>
  );
}

function EmergencyAlert({ report }: { report: FormState['anomalyReport'] }) {
  if (!report?.anomalyDetected) return null;

  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Critical Anomaly Detected!</AlertTitle>
      <AlertDescription>
        A significant deviation from baseline has been detected. Medical
        personnel have been notified. Please review the anomaly report below.
      </AlertDescription>
    </Alert>
  );
}

function AnomalyReport({ report }: { report: FormState['anomalyReport'] }) {
  if (!report) return null;

  const confidencePercentage = report.confidenceScore * 100;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <AlertCircle /> Anomaly Report
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">{report.explanation}</p>
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <Label>AI Confidence</Label>
                <span className="text-sm font-medium">{confidencePercentage.toFixed(0)}%</span>
            </div>
          <Progress value={confidencePercentage} aria-label={`${confidencePercentage.toFixed(0)}% confidence`} />
        </div>
        <Alert variant={report.anomalyDetected ? "destructive" : "default"} className="mt-4">
            <AlertTitle className="font-semibold">
                {report.anomalyDetected ? "Anomaly Detected" : "No Anomaly Detected"}
            </AlertTitle>
            <AlertDescription>
                The AI's confidence score of {confidencePercentage.toFixed(0)}% {report.anomalyDetected ? `exceeds the risk threshold of ${(report.riskThreshold * 100).toFixed(0)}%` : `is below the risk threshold of ${(report.riskThreshold * 100).toFixed(0)}%`}.
            </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

function WellbeingRecommendations({
  recs,
}: {
  recs: FormState['recommendations'];
}) {
  if (!recs) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <ClipboardCheck /> AI Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground whitespace-pre-wrap">{recs.recommendations}</p>
      </CardContent>
    </Card>
  );
}

export function DashboardCore() {
  const [state, formAction] = useActionState(submitBiometricData, initialState);

  return (
    <div className="grid auto-rows-max gap-6">
      <form action={formAction}>
        <BiometricForm />
      </form>

      <EmergencyAlert report={state.anomalyReport} />

      {state.anomalyReport && <AnomalyReport report={state.anomalyReport} />}

      {state.recommendations && (
        <WellbeingRecommendations recs={state.recommendations} />
      )}
    </div>
  );
}
