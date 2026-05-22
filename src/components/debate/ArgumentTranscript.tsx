
'use client';

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FallacyIndicator } from './FallacyIndicator';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Cpu } from 'lucide-react';

interface Message {
  speaker: 'user' | 'ai';
  argument: string;
  fallacies?: any[];
  timestamp: Date;
}

interface ArgumentTranscriptProps {
  messages: Message[];
  isGenerating?: boolean;
}

export function ArgumentTranscript({ messages, isGenerating }: ArgumentTranscriptProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isGenerating]);

  return (
    <ScrollArea className="h-full pr-4" ref={scrollRef}>
      <div className="space-y-8 pb-8">
        {messages.map((msg, idx) => (
          <div 
            key={idx} 
            className={cn(
              "flex flex-col max-w-[85%] animate-in fade-in slide-in-from-bottom-4 duration-500",
              msg.speaker === 'user' ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            <div className={cn(
              "flex items-center gap-2 mb-2",
              msg.speaker === 'user' ? "flex-row-reverse" : "flex-row"
            )}>
              <Avatar className={cn(
                "h-8 w-8",
                msg.speaker === 'user' ? "bg-secondary" : "bg-primary"
              )}>
                <AvatarFallback>
                  {msg.speaker === 'user' ? <User className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                </AvatarFallback>
              </Avatar>
              <span className="text-sm font-headline tracking-widest uppercase opacity-60">
                {msg.speaker === 'user' ? 'Debater' : 'Socratic AI'}
              </span>
            </div>
            
            <div className={cn(
              "p-5 rounded-2xl inking-text",
              msg.speaker === 'user' 
                ? "bg-secondary/10 border border-secondary/20 text-right" 
                : "bg-primary/10 border border-primary/20 text-left"
            )}>
              <p className="leading-relaxed whitespace-pre-wrap">{msg.argument}</p>
              {msg.speaker === 'user' && msg.fallacies && (
                <FallacyIndicator fallacies={msg.fallacies} />
              )}
            </div>
            
            <span className="text-[10px] mt-2 opacity-30 italic">
              {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        ))}
        {isGenerating && (
          <div className="flex flex-col max-w-[85%] items-start animate-pulse">
            <div className="flex items-center gap-2 mb-2">
              <Avatar className="h-8 w-8 bg-primary/40">
                <AvatarFallback><Cpu className="w-4 h-4" /></AvatarFallback>
              </Avatar>
              <span className="text-sm font-headline tracking-widest uppercase opacity-40">Reasoning...</span>
            </div>
            <div className="h-20 w-full bg-primary/5 rounded-2xl border border-primary/10" />
          </div>
        )}
      </div>
    </ScrollArea>
  );
}
