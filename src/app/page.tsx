
'use client';

import { useState } from 'react';
import { TopicSandbox } from '@/components/debate/TopicSandbox';
import { DebateInterface } from '@/components/debate/DebateInterface';
import { Scale } from 'lucide-react';

export default function DialectixHome() {
  const [session, setSession] = useState<{
    topic: string;
    aiStance: 'pro' | 'con';
    active: boolean;
  }>({
    topic: '',
    aiStance: 'con',
    active: false,
  });

  const handleStartDebate = (topic: string, stance: 'pro' | 'con') => {
    setSession({
      topic,
      aiStance: stance,
      active: true,
    });
  };

  const handleReset = () => {
    setSession({
      topic: '',
      aiStance: 'con',
      active: false,
    });
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <nav className="p-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Scale className="w-6 h-6 text-primary" />
          </div>
          <h1 className="text-2xl font-headline font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Dialectix
          </h1>
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-widest opacity-60">
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Methodology</span>
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Socratic AI</span>
          <span className="hover:opacity-100 cursor-pointer transition-opacity">Archive</span>
        </div>
      </nav>

      {/* Content Area */}
      <div className="max-w-[1600px] mx-auto py-8">
        {!session.active ? (
          <TopicSandbox onStart={handleStartDebate} />
        ) : (
          <DebateInterface 
            topic={session.topic} 
            aiStance={session.aiStance} 
            onReset={handleReset} 
          />
        )}
      </div>

      {/* Subtle Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px]" />
      </div>
    </main>
  );
}
