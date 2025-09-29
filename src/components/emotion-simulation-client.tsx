'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { LoaderCircle, Mic, Video, Sparkles, AlertTriangle, HeartHandshake, MessageSquare } from 'lucide-react';
import { analyzeEmotions } from '@/lib/actions';
import type { EmotionSimulationFormState } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Progress } from './ui/progress';

const initialState: EmotionSimulationFormState = {
  emotionReport: null,
  intervention: null,
  message: null,
};

function SimulationForm() {
  const { pending } = useFormStatus();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        toast({
            variant: 'destructive',
            title: 'Unsupported Browser',
            description: 'Your browser does not support camera access.',
        });
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

        mediaRecorderRef.current = new MediaRecorder(stream);
        mediaRecorderRef.current.ondataavailable = (event) => {
          audioChunksRef.current.push(event.data);
        };

      } catch (error) {
        console.error('Error accessing camera or microphone:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Access Denied',
          description: 'Please enable camera and microphone permissions in your browser settings.',
        });
      }
    };

    getCameraPermission();
  }, [toast]);

  const handleRecord = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      audioChunksRef.current = [];
      mediaRecorderRef.current?.start();
      setIsRecording(true);
    }
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Run Simulation</CardTitle>
        <CardDescription>
          Allow camera and microphone access. Record a short message expressing an emotion, then click Analyze.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="space-y-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-md border">
                <video ref={videoRef} className="h-full w-full" autoPlay muted playsInline />
                {!hasCameraPermission && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80">
                        <Video className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-2 text-muted-foreground">Camera access is required.</p>
                    </div>
                )}
            </div>
             {!hasCameraPermission && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Camera and Microphone Access Required</AlertTitle>
                    <AlertDescription>
                        Please allow camera and microphone access to use this feature. You may need to refresh the page after granting permissions.
                    </AlertDescription>
                </Alert>
            )}
        </div>
        <input type="hidden" name="videoFrame" ref={(input) => {
            if (!pending || !input) return;
            const canvas = document.createElement('canvas');
            if (videoRef.current) {
                canvas.width = videoRef.current.videoWidth;
                canvas.height = videoRef.current.videoHeight;
                canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
                input.value = canvas.toDataURL('image/jpeg');
            }
        }}/>
        <input type="hidden" name="audioRecording" ref={(input) => {
            if (!pending || !input || audioChunksRef.current.length === 0) return;
            const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
            const reader = new FileReader();
            reader.onloadend = () => {
                input.value = reader.result as string;
            };
            reader.readAsDataURL(audioBlob);
        }} />
      </CardContent>
      <CardFooter className="flex flex-col gap-4">
        <Button onClick={handleRecord} disabled={!hasCameraPermission || pending} className="w-full" variant={isRecording ? 'destructive' : 'outline'}>
          <Mic className="mr-2 h-4 w-4" />
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </Button>
        <Button type="submit" disabled={pending || isRecording} className="w-full">
          {pending ? (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Analyze Emotion
        </Button>
      </CardFooter>
    </Card>
  );
}

function EmotionReport({ report }: { report: EmotionSimulationFormState['emotionReport'] }) {
  if (!report) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <MessageSquare /> Emotion Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
            {Object.entries(report.emotions).map(([emotion, score]) => (
                <div key={emotion} className="space-y-2">
                    <div className="flex justify-between items-center">
                        <Label className="capitalize">{emotion}</Label>
                        <span className="text-sm font-medium">{(score * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={score * 100} />
                </div>
            ))}
        </div>
         <Alert>
            <AlertTitle>Detected Emotion: <span className="font-bold capitalize">{report.detectedEmotion}</span></AlertTitle>
            <AlertDescription>{report.explanation}</AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}

function InterventionSuggestion({ suggestion }: { suggestion: EmotionSimulationFormState['intervention'] }) {
    if (!suggestion) return null;
  
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline text-xl">
            <HeartHandshake /> Supportive Intervention
          </CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground mb-4">Based on the detected emotion, here is a suggested supportive interaction:</p>
            <blockquote className="border-l-4 border-primary pl-4 italic">
                {suggestion.suggestion}
            </blockquote>
        </CardContent>
      </Card>
    );
  }

function ErrorMessage({ message }: { message: string | null }) {
    if (!message) return null;
  
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    );
}

export function EmotionSimulationClient() {
  const [state, formAction] = useActionState(analyzeEmotions, initialState);
  
  return (
    <div className="grid auto-rows-max gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-6">
        <form action={formAction}>
          <SimulationForm />
        </form>
        <ErrorMessage message={state.message} />
      </div>
      <div className="flex flex-col gap-6">
        {state.emotionReport && <EmotionReport report={state.emotionReport} />}
        {state.intervention && <InterventionSuggestion suggestion={state.intervention} />}
      </div>
    </div>
  );
}
