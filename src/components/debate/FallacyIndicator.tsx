
'use client';

import { Badge } from '@/components/ui/badge';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface Fallacy {
  type: string;
  description: string;
  detectedText: string;
}

interface FallacyIndicatorProps {
  fallacies: Fallacy[];
}

export function FallacyIndicator({ fallacies }: FallacyIndicatorProps) {
  if (!fallacies || fallacies.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-3">
      <TooltipProvider>
        {fallacies.map((fallacy, idx) => (
          <Tooltip key={idx}>
            <TooltipTrigger asChild>
              <Badge 
                variant="outline" 
                className="bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20 cursor-help flex items-center gap-1 py-1 px-2"
              >
                <AlertTriangle className="w-3 h-3" />
                {fallacy.type}
              </Badge>
            </TooltipTrigger>
            <TooltipContent className="max-w-xs glass-panel p-3 border-destructive/30">
              <div className="space-y-2">
                <p className="font-bold text-destructive flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {fallacy.type}
                </p>
                <p className="text-sm text-foreground/90">{fallacy.description}</p>
                <div className="text-xs p-2 bg-black/40 rounded italic text-muted-foreground">
                  "{fallacy.detectedText}"
                </div>
              </div>
            </TooltipContent>
          </Tooltip>
        ))}
      </TooltipProvider>
    </div>
  );
}
