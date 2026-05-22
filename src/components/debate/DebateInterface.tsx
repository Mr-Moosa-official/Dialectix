
'use client';

import { useState } from 'react';
import { ArgumentTranscript } from './ArgumentTranscript';
import { PersuasionHeatmap } from './PersuasionHeatmap';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, History, Award, Info, RefreshCw } from 'lucide-react';
import { generateCounterArgument } from '@/ai/flows/debate-counter-argument-generation';
import { detectFallacies } from '@/ai/flows/debate-fallacy-detection';
import { useToast } from '@/hooks/use-toast';

interface Message {
  speaker: 'user' | 'ai';
  argument: string;
  fallacies?: any[];
  timestamp: Date;
  logicalStrength: number;
  emotionalResonance: number;
}

interface DebateInterfaceProps {
  topic: string;
  aiStance: 'pro' | 'con';
  onReset: () => void;
}

export function DebateInterface({ topic, aiStance, onReset }: DebateInterfaceProps) {
  const { toast } = useToast();
  const [messages, setMessages] = useState<Message[]>([
    {
      speaker: 'ai',
      argument: `Greetings. We are debating: "${topic}". I am maintaining the stance: ${aiStance === 'pro' ? 'Affirmative' : 'Opposition'}. Please present your opening premise.`,
      timestamp: new Date(),
      logicalStrength: 50,
      emotionalResonance: 50
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    const currentInput = userInput;
    setUserInput('');
    setIsLoading(true);

    try {
      // 1. Detect Fallacies in real-time
      const fallacyResult = await detectFallacies({ argumentText: currentInput });
      
      // Calculate scores (simulated for UI, but logic-driven)
      const logicalScore = Math.max(0, 100 - (fallacyResult.fallacies.length * 15) - (currentInput.length < 50 ? 20 : 0));
      const emotionalScore = Math.min(100, (currentInput.match(/!|\?|must|should|essential|crucial/g)?.length || 0) * 10 + 40);

      const userMsg: Message = {
        speaker: 'user',
        argument: currentInput,
        fallacies: fallacyResult.fallacies,
        timestamp: new Date(),
        logicalStrength: logicalScore,
        emotionalResonance: emotionalScore
      };

      const updatedHistory = [...messages, userMsg];
      setMessages(updatedHistory);

      // 2. Generate AI Counter-Argument
      const aiResponse = await generateCounterArgument({
        topic,
        aiStance,
        debateHistory: updatedHistory.map(m => ({ speaker: m.speaker, argument: m.argument })),
        lastStatement: currentInput
      });

      const aiMsg: Message = {
        speaker: 'ai',
        argument: aiResponse.counterArgument,
        timestamp: new Date(),
        logicalStrength: 85, // AI aims for high logic
        emotionalResonance: 30  // AI is colder
      };

      setMessages(prev => [...prev, aiMsg]);

    } catch (error) {
      console.error(error);
      toast({
        title: "Communication Error",
        description: "The Socratic link was severed. Please try your argument again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const chartData = messages.map((m, idx) => ({
    round: idx + 1,
    logicalStrength: m.logicalStrength,
    emotionalResonance: m.emotionalResonance
  }));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-120px)] p-4">
      {/* Sidebar Metrics */}
      <div className="lg:col-span-4 space-y-6">
        <div className="glass-panel p-6 rounded-2xl border-primary/20">
          <h2 className="text-2xl font-headline mb-4 text-primary">Topic Profile</h2>
          <div className="p-4 bg-background/40 rounded-lg border border-white/5 italic text-sm leading-relaxed">
            "{topic}"
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs uppercase tracking-widest opacity-60">AI Stance</span>
            <span className={`text-xs px-2 py-1 rounded font-bold ${aiStance === 'pro' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
              {aiStance === 'pro' ? 'AFFIRMATIVE' : 'OPPOSITION'}
            </span>
          </div>
        </div>

        <PersuasionHeatmap data={chartData} />

        <div className="glass-panel p-6 rounded-2xl border-white/5 space-y-4">
          <h3 className="text-lg font-headline flex items-center gap-2">
            <Award className="w-4 h-4 text-secondary" />
            Debate Summary
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-background/40 rounded-lg text-center">
              <div className="text-2xl font-bold">{messages.filter(m => m.speaker === 'user').length}</div>
              <div className="text-[10px] uppercase tracking-tighter opacity-50">Arguments</div>
            </div>
            <div className="p-3 bg-background/40 rounded-lg text-center">
              <div className="text-2xl font-bold text-destructive">
                {messages.reduce((acc, m) => acc + (m.fallacies?.length || 0), 0)}
              </div>
              <div className="text-[10px] uppercase tracking-tighter opacity-50">Fallacies</div>
            </div>
          </div>
          <Button 
            variant="ghost" 
            className="w-full text-xs text-muted-foreground hover:text-foreground"
            onClick={onReset}
          >
            <RefreshCw className="mr-2 w-3 h-3" />
            End & New Session
          </Button>
        </div>
      </div>

      {/* Main Debate Column */}
      <div className="lg:col-span-8 flex flex-col glass-panel rounded-2xl border-white/5 overflow-hidden">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-card/20">
          <div className="flex items-center gap-3">
            <History className="w-5 h-5 text-primary" />
            <h2 className="font-headline text-xl">Argument Transcript</h2>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest opacity-50">Live Sync</span>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-hidden">
          <ArgumentTranscript messages={messages} isGenerating={isLoading} />
        </div>

        <div className="p-6 bg-card/40 border-t border-white/5">
          <form onSubmit={handleSubmit} className="relative">
            <Textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Structure your premise here... (Ctrl+Enter to send)"
              className="min-h-[120px] pr-16 bg-background/40 border-white/10 focus:ring-secondary resize-none text-base"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.ctrlKey) {
                  handleSubmit(e);
                }
              }}
            />
            <Button 
              type="submit"
              disabled={!userInput.trim() || isLoading}
              className="absolute bottom-4 right-4 h-10 w-10 p-0 rounded-full bg-secondary hover:bg-secondary/80 text-white shadow-lg shadow-secondary/20"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <div className="mt-3 flex justify-between items-center px-1">
             <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
               <Info className="w-3 h-3" />
               <span>Persuasion analysis is processed instantly</span>
             </div>
             <div className="text-[10px] opacity-40">
               Dialectix reasoning engine v1.0
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
