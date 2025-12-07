'use client';

import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { algorithmList } from '@/lib/algorithms';
import { SortingStatus } from '@/lib/algorithms/types';
import { SPEED_MULTIPLIERS, SpeedMultiplier } from '@/lib/arrayUtils';

interface ControlPanelProps {
  status: SortingStatus;
  selectedAlgorithm: string;
  arraySize: number;
  speed: SpeedMultiplier;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onAlgorithmChange: (id: string) => void;
  onArraySizeChange: (size: number) => void;
  onSpeedChange: (speed: SpeedMultiplier) => void;
}

export function ControlPanel({
  status,
  selectedAlgorithm,
  arraySize,
  speed,
  onStart,
  onPause,
  onResume,
  onReset,
  onAlgorithmChange,
  onArraySizeChange,
  onSpeedChange,
}: ControlPanelProps) {
  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const isIdle = status === 'idle';
  const isFinished = status === 'finished';

  const handlePlayPause = () => {
    if (isRunning) {
      onPause();
    } else if (isPaused) {
      onResume();
    } else {
      onStart();
    }
  };

  const speedIndex = SPEED_MULTIPLIERS.indexOf(speed);

  return (
    <div className="neo-card p-6">
      <h2 className="text-lg font-mono text-[#00ff41] text-glow mb-6">
        {'>'} Controles
      </h2>

      <div className="space-y-6">
        {/* Algorithm selection */}
        <div className="space-y-2">
          <label className="text-sm font-mono text-[#666]">
            Algorithme
          </label>
          <Select
            value={selectedAlgorithm}
            onValueChange={onAlgorithmChange}
            disabled={isRunning || isPaused}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selectionnez un algorithme" />
            </SelectTrigger>
            <SelectContent>
              {algorithmList.map((algo) => (
                <SelectItem key={algo.id} value={algo.id}>
                  {algo.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Array size */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <label className="text-sm font-mono text-[#666]">
              Taille du tableau
            </label>
            <span className="text-sm font-mono text-[#00ff41]">
              {arraySize}
            </span>
          </div>
          <Slider
            value={[arraySize]}
            onValueChange={([value]) => onArraySizeChange(value)}
            min={10}
            max={100}
            step={1}
            disabled={isRunning || isPaused}
          />
          <div className="flex justify-between text-xs font-mono text-[#444]">
            <span>10</span>
            <span>100</span>
          </div>
        </div>

        {/* Speed control */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <label className="text-sm font-mono text-[#666]">
              Vitesse
            </label>
            <span className="text-sm font-mono text-[#00ff41]">
              x{speed}
            </span>
          </div>
          <Slider
            value={[speedIndex]}
            onValueChange={([index]) => onSpeedChange(SPEED_MULTIPLIERS[index])}
            min={0}
            max={SPEED_MULTIPLIERS.length - 1}
            step={1}
          />
          <div className="flex justify-between text-xs font-mono text-[#444]">
            <span>x0.25</span>
            <span>x32</span>
          </div>
        </div>

        {/* Control buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            variant={isRunning ? 'destructive' : 'primary'}
            className="flex-1"
            onClick={handlePlayPause}
            disabled={isFinished}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            ) : isPaused ? (
              <>
                <Play className="w-4 h-4" />
                Reprendre
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Demarrer
              </>
            )}
          </Button>

          <Button
            variant="outline"
            onClick={onReset}
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>

        {/* Status indicator */}
        <div className="pt-4 border-t border-[#222]">
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isRunning
                  ? 'bg-[#00ff41] animate-pulse'
                  : isPaused
                  ? 'bg-yellow-400'
                  : isFinished
                  ? 'bg-[#00ff41]'
                  : 'bg-[#444]'
              }`}
            />
            <span className="text-sm font-mono text-[#666]">
              Statut:{' '}
              <span className={isRunning ? 'text-[#00ff41]' : isPaused ? 'text-yellow-400' : isFinished ? 'text-[#00ff41]' : 'text-[#666]'}>
                {isRunning
                  ? 'En cours...'
                  : isPaused
                  ? 'En pause'
                  : isFinished
                  ? 'Termine'
                  : 'Pret'}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
