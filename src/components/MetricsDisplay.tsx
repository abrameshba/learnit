import React from 'react';
import { Timer, ArrowUpDown, GitCompare, Database } from 'lucide-react';

interface MetricsDisplayProps {
  comparisons: number;
  swaps: number;
  time: number;
  stepCount: number;
  totalSteps: number;
  isRunning: boolean;
}

export const MetricsDisplay: React.FC<MetricsDisplayProps> = ({
  comparisons,
  swaps,
  time,
  stepCount,
  totalSteps,
  isRunning,
}) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="algo-card flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <GitCompare className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Comparisons</p>
          <p className="text-2xl font-bold font-mono">{comparisons}</p>
        </div>
      </div>

      <div className="algo-card flex items-center gap-3">
        <div className="p-2 rounded-lg bg-algo-bubble/10">
          <ArrowUpDown className="w-5 h-5 text-algo-bubble" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Swaps</p>
          <p className="text-2xl font-bold font-mono">{swaps}</p>
        </div>
      </div>

      <div className="algo-card flex items-center gap-3">
        <div className="p-2 rounded-lg bg-algo-merge/10">
          <Timer className="w-5 h-5 text-algo-merge" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Time (ms)</p>
          <p className="text-2xl font-bold font-mono">{time.toFixed(1)}</p>
        </div>
      </div>

      <div className="algo-card flex items-center gap-3">
        <div className="p-2 rounded-lg bg-algo-quick/10">
          <Database className="w-5 h-5 text-algo-quick" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Steps</p>
          <p className="text-2xl font-bold font-mono">
            {stepCount}
            {totalSteps > 0 && <span className="text-sm text-muted-foreground">/{totalSteps}</span>}
          </p>
        </div>
      </div>
    </div>
  );
};
