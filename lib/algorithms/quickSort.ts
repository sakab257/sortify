import { ArrayBar, SortingStep, AlgorithmInfo } from './types';

export const quickSortInfo: AlgorithmInfo = {
  id: 'quick',
  name: 'Quick Sort',
  description: 'Choisit un pivot, partitionne le tableau autour du pivot, puis trie recursivement les partitions.',
  timeComplexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(log n)',
  code: [
    { lineNumber: 1, content: 'function quickSort(arr, low, high) {', indent: 0 },
    { lineNumber: 2, content: 'if (low < high) {', indent: 1 },
    { lineNumber: 3, content: 'const pi = partition(arr, low, high);', indent: 2 },
    { lineNumber: 4, content: 'quickSort(arr, low, pi - 1);', indent: 2 },
    { lineNumber: 5, content: 'quickSort(arr, pi + 1, high);', indent: 2 },
    { lineNumber: 6, content: '}', indent: 1 },
    { lineNumber: 7, content: '}', indent: 0 },
    { lineNumber: 8, content: '', indent: 0 },
    { lineNumber: 9, content: 'function partition(arr, low, high) {', indent: 0 },
    { lineNumber: 10, content: 'const pivot = arr[high];', indent: 1 },
    { lineNumber: 11, content: 'let i = low - 1;', indent: 1 },
    { lineNumber: 12, content: 'for (let j = low; j < high; j++) {', indent: 1 },
    { lineNumber: 13, content: 'if (arr[j] < pivot) {', indent: 2 },
    { lineNumber: 14, content: 'i++;', indent: 3 },
    { lineNumber: 15, content: '[arr[i], arr[j]] = [arr[j], arr[i]];', indent: 3 },
    { lineNumber: 16, content: '}', indent: 2 },
    { lineNumber: 17, content: '}', indent: 1 },
    { lineNumber: 18, content: '[arr[i+1], arr[high]] = [arr[high], arr[i+1]];', indent: 1 },
    { lineNumber: 19, content: 'return i + 1;', indent: 1 },
    { lineNumber: 20, content: '}', indent: 0 },
  ],
};

export function* quickSort(array: ArrayBar[]): Generator<SortingStep, void, unknown> {
  const arr = array.map(item => ({ ...item }));

  yield* quickSortHelper(arr, 0, arr.length - 1);

  // Mark all as sorted
  for (let i = 0; i < arr.length; i++) {
    arr[i].state = 'sorted';
  }

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 7,
    description: 'Tri termine!',
  };
}

function* quickSortHelper(
  arr: ArrayBar[],
  low: number,
  high: number
): Generator<SortingStep, void, unknown> {
  if (low < high) {
    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 2,
      description: `QuickSort sur [${low}..${high}]`,
    };

    const pi = yield* partition(arr, low, high);

    // Mark pivot as sorted
    arr[pi].state = 'sorted';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 4,
      description: `Pivot ${arr[pi].value} en position finale ${pi}`,
    };

    yield* quickSortHelper(arr, low, pi - 1);
    yield* quickSortHelper(arr, pi + 1, high);
  } else if (low === high) {
    arr[low].state = 'sorted';
  }
}

function* partition(
  arr: ArrayBar[],
  low: number,
  high: number
): Generator<SortingStep, number, unknown> {
  const pivot = arr[high].value;
  arr[high].state = 'pivot';

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 10,
    description: `Pivot choisi: ${pivot}`,
  };

  let i = low - 1;

  for (let j = low; j < high; j++) {
    arr[j].state = 'comparing';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 12,
      description: `Comparaison: ${arr[j].value} < ${pivot} ?`,
    };

    if (arr[j].value < pivot) {
      i++;

      if (i !== j) {
        arr[i].state = 'swapping';
        arr[j].state = 'swapping';

        yield {
          array: arr.map(item => ({ ...item })),
          currentLine: 15,
          description: `Echange: ${arr[i].value} <-> ${arr[j].value}`,
        };

        // Swap
        const temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }

    // Reset state
    if (arr[j]) arr[j].state = 'default';
    if (i >= low && arr[i]) arr[i].state = 'default';
  }

  // Place pivot in correct position
  arr[high].state = 'swapping';
  if (i + 1 !== high) {
    arr[i + 1].state = 'swapping';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 18,
      description: `Placement du pivot: ${arr[high].value} a la position ${i + 1}`,
    };

    const temp = arr[i + 1];
    arr[i + 1] = arr[high];
    arr[high] = temp;
  }

  // Reset states
  for (let k = low; k <= high; k++) {
    if (arr[k].state !== 'sorted') {
      arr[k].state = 'default';
    }
  }

  return i + 1;
}
