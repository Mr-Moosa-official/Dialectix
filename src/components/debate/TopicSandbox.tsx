
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Scale, Sparkles, MessageSquare } from 'lucide-react';

interface TopicSandboxProps {
  onStart: (topic: string, stance: 'pro' | 'con') => void;
}

const PRESET_TOPICS = [
  "Should artificial intelligence have legal personhood?",
  "Is universal basic income the best solution to job automation?",
  "Should space exploration be prioritized over solving terrestrial issues?",
  "Can subjective morality exist without a religious framework?"
];

export function TopicSandbox({ onStart }: TopicSandboxProps) {
  const [topic, setTopic] = useState('');
  const [stance, setStance] = useState<'pro' | 'con'>('con');

  const handleStart = () => {
    if (topic.trim()) {
      onStart(topic, stance);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <Card className="w-full max-w-2xl glass-panel border-primary/20">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Scale className="w-8 h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-4xl font-headline tracking-tight text-primary">Initialize Debate</CardTitle>
          <CardDescription className="text-lg">
            Select a complex premise and assign the AI its initial perspective.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <Label className="text-lg font-medium">Select or enter a topic</Label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
              {PRESET_TOPICS.map((preset) => (
                <Button
                  key={preset}
                  variant="outline"
                  className="h-auto py-3 px-4 text-left justify-start whitespace-normal border-white/5 hover:border-primary/50 text-sm"
                  onClick={() => setTopic(preset)}
                >
                  {preset}
                </Button>
              ))}
            </div>
            <div className="relative">
              <Input
                placeholder="Type your own custom topic..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-background/50 border-white/10 h-12 focus:ring-primary"
              />
              <MessageSquare className="absolute right-3 top-3 text-muted-foreground w-6 h-6" />
            </div>
          </div>

          <div className="space-y-4">
            <Label className="text-lg font-medium">AI Opponent Stance</Label>
            <RadioGroup
              value={stance}
              onValueChange={(v) => setStance(v as 'pro' | 'con')}
              className="flex gap-8"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="pro" id="pro" />
                <Label htmlFor="pro" className="cursor-pointer">Affirmative (AI Supports Topic)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="con" id="con" />
                <Label htmlFor="con" className="cursor-pointer">Opposition (AI Refutes Topic)</Label>
              </div>
            </RadioGroup>
          </div>

          <Button 
            className="w-full h-14 text-lg bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl transition-all hover:scale-[1.02]"
            onClick={handleStart}
            disabled={!topic.trim()}
          >
            <Sparkles className="mr-2 w-5 h-5" />
            Engage Socratic Opponent
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
