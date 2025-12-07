export type SortingStatus = 'idle' | 'running' | 'paused' | 'finished';

export type BarState = 'default' | 'comparing' | 'swapping' | 'sorted' | 'pivot';

export interface ArrayBar {
  value: number;
  state: BarState;
}

export interface SortingStep {
  array: ArrayBar[];
  currentLine: number;
  description: string;
}

export interface AlgorithmInfo {
  id: string;
  name: string;
  description: string;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  code: CodeLine[];
}

export interface CodeLine {
  lineNumber: number;
  content: string;
  indent: number;
}

export type SortingGenerator = Generator<SortingStep, void, unknown>;

export type SortingAlgorithm = (array: ArrayBar[]) => SortingGenerator;
