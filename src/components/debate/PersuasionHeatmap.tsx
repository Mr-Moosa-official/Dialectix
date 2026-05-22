
'use client';

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { TrendingUp, Heart, Brain } from 'lucide-react';

interface PersuasionHeatmapProps {
  data: {
    round: number;
    logicalStrength: number;
    emotionalResonance: number;
  }[];
}

const chartConfig = {
  logicalStrength: {
    label: 'Logical Strength',
    color: 'hsl(var(--primary))',
  },
  emotionalResonance: {
    label: 'Emotional Resonance',
    color: 'hsl(var(--secondary))',
  },
} satisfies ChartConfig;

export function PersuasionHeatmap({ data }: PersuasionHeatmapProps) {
  return (
    <Card className="glass-panel border-white/5 h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-headline flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Persuasion Heatmap
        </CardTitle>
      </CardHeader>
      <CardContent className="h-[250px] sm:h-[300px]">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorLogical" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-logicalStrength)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-logicalStrength)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorEmotional" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-emotionalResonance)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-emotionalResonance)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="hsla(var(--border), 0.2)" />
            <XAxis
              dataKey="round"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(value) => `R${value}`}
            />
            <YAxis hide domain={[0, 100]} />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              type="monotone"
              dataKey="logicalStrength"
              stroke="var(--color-logicalStrength)"
              fillOpacity={1}
              fill="url(#colorLogical)"
              strokeWidth={3}
            />
            <Area
              type="monotone"
              dataKey="emotionalResonance"
              stroke="var(--color-emotionalResonance)"
              fillOpacity={1}
              fill="url(#colorEmotional)"
              strokeWidth={3}
            />
          </AreaChart>
        </ChartContainer>
        
        <div className="flex justify-center gap-6 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <Brain className="w-3 h-3 text-primary" />
            <span className="text-muted-foreground">Logical Strength</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-3 h-3 text-secondary" />
            <span className="text-muted-foreground">Emotional Resonance</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
