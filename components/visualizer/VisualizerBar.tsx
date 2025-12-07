'use client';

import { memo } from 'react';
import { cn } from '@/lib/utils';
import { BarState } from '@/lib/algorithms/types';

interface VisualizerBarProps {
  value: number;
  maxValue: number;
  state: BarState;
  index: number;
  totalBars: number;
}

const stateColors: Record<BarState, string> = {
  default: 'bg-[#00ff41]/50',
  comparing: 'bg-yellow-400',
  swapping: 'bg-[#ff4141]',
  sorted: 'bg-[#00ff41]',
  pivot: 'bg-purple-500',
};

function VisualizerBarComponent({
  value,
  maxValue,
  state,
  totalBars,
}: VisualizerBarProps) {
  const heightPercent = (value / maxValue) * 100;

  // Show value labels only on desktop with small arrays
  const showLabel = totalBars <= 15;

  return (
    <div
      className={cn(
        'flex-1 rounded-t-sm transition-all duration-100 relative min-w-0',
        stateColors[state]
      )}
      style={{ height: `${heightPercent}%` }}
    >
      {/* Value label for smaller arrays - hidden on mobile */}
      {showLabel && (
        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-[10px] font-mono text-[#00ff41]/80 hidden sm:block">
          {value}
        </span>
      )}
    </div>
  );
}

export const VisualizerBar = memo(VisualizerBarComponent);
