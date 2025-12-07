import { ArrayBar } from './algorithms/types';

export function generateRandomArray(size: number, min = 5, max = 100): ArrayBar[] {
  return Array.from({ length: size }, () => ({
    value: Math.floor(Math.random() * (max - min + 1)) + min,
    state: 'default' as const,
  }));
}

export function generateNearlySortedArray(size: number): ArrayBar[] {
  const arr = generateRandomArray(size);
  arr.sort((a, b) => a.value - b.value);

  // Swap a few random pairs
  const swaps = Math.floor(size * 0.1);
  for (let i = 0; i < swaps; i++) {
    const idx1 = Math.floor(Math.random() * size);
    const idx2 = Math.floor(Math.random() * size);
    [arr[idx1], arr[idx2]] = [arr[idx2], arr[idx1]];
  }

  return arr;
}

export function generateReversedArray(size: number): ArrayBar[] {
  const arr = generateRandomArray(size);
  arr.sort((a, b) => b.value - a.value);
  return arr;
}

export const SPEED_MULTIPLIERS = [0.25, 0.5, 1, 2, 4, 8, 16, 32] as const;
export type SpeedMultiplier = typeof SPEED_MULTIPLIERS[number];

export function getDelayFromSpeed(speedMultiplier: SpeedMultiplier): number {
  const baseDelay = 200; // ms at 1x speed
  return baseDelay / speedMultiplier;
}
