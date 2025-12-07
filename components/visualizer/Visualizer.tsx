'use client';

import { ArrayBar } from '@/lib/algorithms/types';
import { VisualizerBar } from './VisualizerBar';

interface VisualizerProps {
  array: ArrayBar[];
  description: string;
}

export function Visualizer({ array, description }: VisualizerProps) {
  if (array.length === 0) {
    return (
      <div className="neo-card p-6 h-full flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-6 h-6 border-2 border-[#00ff41] border-t-transparent rounded-full animate-spin mb-3" />
        <p className="text-sm font-mono text-[#666]">Chargement...</p>
      </div>
    );
  }

  const maxValue = Math.max(...array.map((item) => item.value), 1);

  return (
    <div className="neo-card p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-mono text-[#00ff41] text-glow">
          {'>'} Visualisation
        </h2>
        <div className="flex items-center gap-4 text-xs font-mono">
          <span className="text-[#666]">{array.length} elements</span>
        </div>
      </div>

      {/* Status bar */}
      <div className="mb-4 px-3 py-2 rounded-lg bg-[#0a0a0a] border border-[#222]">
        <p className="text-sm font-mono text-[#00ff41]/80 truncate">
          {description || '> Pret. Selectionnez un algorithme et cliquez sur Demarrer.'}
        </p>
      </div>

      {/* Visualization area */}
      <div className="flex-1 neo-card-inset p-4 rounded-lg flex items-end gap-0.5 min-h-[250px]">
        {array.map((bar, index) => (
          <VisualizerBar
            key={index}
            value={bar.value}
            maxValue={maxValue}
            state={bar.state}
            index={index}
            totalBars={array.length}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono justify-center">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-[#00ff41]/50" />
          <span className="text-[#666]">Normal</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-yellow-400" />
          <span className="text-[#666]">Comparaison</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-[#ff4141]" />
          <span className="text-[#666]">Echange</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-purple-500" />
          <span className="text-[#666]">Pivot</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-sm bg-[#00ff41]" />
          <span className="text-[#666]">Trie</span>
        </div>
      </div>
    </div>
  );
}
