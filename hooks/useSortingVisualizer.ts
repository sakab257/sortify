'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import {
  ArrayBar,
  SortingStatus,
  SortingStep,
  SortingGenerator,
  AlgorithmInfo,
} from '@/lib/algorithms/types';
import { algorithms } from '@/lib/algorithms';
import { generateRandomArray, getDelayFromSpeed, SpeedMultiplier } from '@/lib/arrayUtils';

interface UseSortingVisualizerProps {
  initialSize?: number;
  initialAlgorithm?: string;
  initialSpeed?: SpeedMultiplier;
}

interface UseSortingVisualizerReturn {
  // State
  array: ArrayBar[];
  status: SortingStatus;
  selectedAlgorithm: string;
  algorithmInfo: AlgorithmInfo;
  currentLine: number;
  description: string;
  arraySize: number;
  speed: SpeedMultiplier;

  // Actions
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  setAlgorithm: (id: string) => void;
  setArraySize: (size: number) => void;
  setSpeed: (speed: SpeedMultiplier) => void;
}

export function useSortingVisualizer({
  initialSize = 30,
  initialAlgorithm = 'bubble',
  initialSpeed = 1,
}: UseSortingVisualizerProps = {}): UseSortingVisualizerReturn {
  const [array, setArray] = useState<ArrayBar[]>([]);
  const [status, setStatus] = useState<SortingStatus>('idle');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(initialAlgorithm);
  const [currentLine, setCurrentLine] = useState(0);
  const [description, setDescription] = useState('');
  const [arraySize, setArraySizeState] = useState(initialSize);
  const [speed, setSpeedState] = useState<SpeedMultiplier>(initialSpeed);
  const [isInitialized, setIsInitialized] = useState(false);

  // Generate random array only on client side to avoid hydration mismatch
  useEffect(() => {
    if (!isInitialized) {
      setArray(generateRandomArray(initialSize));
      setIsInitialized(true);
    }
  }, [initialSize, isInitialized]);

  const generatorRef = useRef<SortingGenerator | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isPausedRef = useRef(false);

  const algorithmInfo = algorithms[selectedAlgorithm]?.info ?? algorithms['bubble'].info;

  const clearTimeout = useCallback(() => {
    if (timeoutRef.current) {
      globalThis.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const runStep = useCallback(() => {
    if (!generatorRef.current || isPausedRef.current) return;

    const result = generatorRef.current.next();

    if (result.done) {
      setStatus('finished');
      setDescription('Tri termine!');
      generatorRef.current = null;
      return;
    }

    const step: SortingStep = result.value;
    setArray(step.array);
    setCurrentLine(step.currentLine);
    setDescription(step.description);

    const delay = getDelayFromSpeed(speed);
    timeoutRef.current = globalThis.setTimeout(runStep, delay);
  }, [speed]);

  const start = useCallback(() => {
    if (status === 'running') return;

    const algorithm = algorithms[selectedAlgorithm];
    if (!algorithm) return;

    // Reset array states
    const freshArray = array.map(item => ({ ...item, state: 'default' as const }));
    setArray(freshArray);

    generatorRef.current = algorithm.algorithm(freshArray);
    isPausedRef.current = false;
    setStatus('running');
    runStep();
  }, [status, selectedAlgorithm, array, runStep]);

  const pause = useCallback(() => {
    if (status !== 'running') return;
    isPausedRef.current = true;
    clearTimeout();
    setStatus('paused');
  }, [status, clearTimeout]);

  const resume = useCallback(() => {
    if (status !== 'paused') return;
    isPausedRef.current = false;
    setStatus('running');
    runStep();
  }, [status, runStep]);

  const reset = useCallback(() => {
    clearTimeout();
    generatorRef.current = null;
    isPausedRef.current = false;
    setArray(generateRandomArray(arraySize));
    setStatus('idle');
    setCurrentLine(0);
    setDescription('');
  }, [arraySize, clearTimeout]);

  const setAlgorithm = useCallback((id: string) => {
    if (status === 'running' || status === 'paused') {
      reset();
    }
    setSelectedAlgorithm(id);
  }, [status, reset]);

  const setArraySize = useCallback((size: number) => {
    if (status === 'running' || status === 'paused') {
      reset();
    }
    setArraySizeState(size);
    setArray(generateRandomArray(size));
  }, [status, reset]);

  const setSpeed = useCallback((newSpeed: SpeedMultiplier) => {
    setSpeedState(newSpeed);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearTimeout();
    };
  }, [clearTimeout]);

  // Update speed while running
  useEffect(() => {
    if (status === 'running' && !isPausedRef.current) {
      clearTimeout();
      runStep();
    }
  }, [speed, status, runStep, clearTimeout]);

  return {
    array,
    status,
    selectedAlgorithm,
    algorithmInfo,
    currentLine,
    description,
    arraySize,
    speed,
    start,
    pause,
    resume,
    reset,
    setAlgorithm,
    setArraySize,
    setSpeed,
  };
}
