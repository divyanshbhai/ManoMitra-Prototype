'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LoaderCircle, Send, Volume2 } from 'lucide-react';
import { sendMessageToGround } from '@/lib/actions';
import type { MissionControlFormState } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState: MissionControlFormState = {
  audioMessage: null,
  message: null,
};

function MessageForm() {
  const { pending } = useFormStatus();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Send Message</CardTitle>
        <CardDescription>
          Compose a message to send to the ground crew. It will be converted to speech and sent as an audio file.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="space-y-2">
            <Label htmlFor="messageText">Message</Label>
            <Textarea
              id="messageText"
              name="messageText"
              placeholder="Type your message here..."
              rows={5}
              required
              disabled={pending}
            />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" disabled={pending} className="w-full">
          {pending ? (
            <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          Send Message
        </Button>
      </CardFooter>
    </Card>
  );
}

function AudioPlayer({ audioData }: { audioData: string | null }) {
  if (!audioData) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-xl">
          <Volume2 /> Sent Message Audio
        </CardTitle>
        <CardDescription>
          This is the audio that was generated and sent to the ground crew.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <audio controls src={audioData} className="w-full">
          Your browser does not support the audio element.
        </audio>
      </CardContent>
    </Card>
  );
}

function ErrorMessage({ message }: { message: string | null }) {
    if (!message) return null;
  
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{message}</AlertDescription>
      </Alert>
    );
  }

export function MissionControlClient() {
  const [state, formAction] = useActionState(sendMessageToGround, initialState);

  return (
    <div className="grid auto-rows-max gap-6">
      <form action={formAction}>
        <MessageForm />
      </form>

      <ErrorMessage message={state.message} />

      {state.audioMessage && <AudioPlayer audioData={state.audioMessage} />}
    </div>
  );
}
