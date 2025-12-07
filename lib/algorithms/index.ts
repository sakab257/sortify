export * from './types';
export { bubbleSort, bubbleSortInfo } from './bubbleSort';
export { selectionSort, selectionSortInfo } from './selectionSort';
export { insertionSort, insertionSortInfo } from './insertionSort';
export { mergeSort, mergeSortInfo } from './mergeSort';
export { quickSort, quickSortInfo } from './quickSort';

import { bubbleSort, bubbleSortInfo } from './bubbleSort';
import { selectionSort, selectionSortInfo } from './selectionSort';
import { insertionSort, insertionSortInfo } from './insertionSort';
import { mergeSort, mergeSortInfo } from './mergeSort';
import { quickSort, quickSortInfo } from './quickSort';
import { AlgorithmInfo, SortingAlgorithm } from './types';

export interface AlgorithmEntry {
  info: AlgorithmInfo;
  algorithm: SortingAlgorithm;
}

export const algorithms: Record<string, AlgorithmEntry> = {
  bubble: { info: bubbleSortInfo, algorithm: bubbleSort },
  selection: { info: selectionSortInfo, algorithm: selectionSort },
  insertion: { info: insertionSortInfo, algorithm: insertionSort },
  merge: { info: mergeSortInfo, algorithm: mergeSort },
  quick: { info: quickSortInfo, algorithm: quickSort },
};

export const algorithmList = Object.values(algorithms).map(entry => entry.info);
