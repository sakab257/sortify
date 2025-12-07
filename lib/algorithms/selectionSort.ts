import { ArrayBar, SortingStep, AlgorithmInfo } from './types';

export const selectionSortInfo: AlgorithmInfo = {
  id: 'selection',
  name: 'Selection Sort',
  description: 'Trouve le minimum de la partie non triee et le place au debut. Repete pour chaque position.',
  timeComplexity: {
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  code: [
    { lineNumber: 1, content: 'function selectionSort(arr) {', indent: 0 },
    { lineNumber: 2, content: 'const n = arr.length;', indent: 1 },
    { lineNumber: 3, content: 'for (let i = 0; i < n - 1; i++) {', indent: 1 },
    { lineNumber: 4, content: 'let minIdx = i;', indent: 2 },
    { lineNumber: 5, content: 'for (let j = i + 1; j < n; j++) {', indent: 2 },
    { lineNumber: 6, content: 'if (arr[j] < arr[minIdx]) {', indent: 3 },
    { lineNumber: 7, content: 'minIdx = j;', indent: 4 },
    { lineNumber: 8, content: '}', indent: 3 },
    { lineNumber: 9, content: '}', indent: 2 },
    { lineNumber: 10, content: 'if (minIdx !== i) {', indent: 2 },
    { lineNumber: 11, content: '[arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];', indent: 3 },
    { lineNumber: 12, content: '}', indent: 2 },
    { lineNumber: 13, content: '}', indent: 1 },
    { lineNumber: 14, content: 'return arr;', indent: 1 },
    { lineNumber: 15, content: '}', indent: 0 },
  ],
};

export function* selectionSort(array: ArrayBar[]): Generator<SortingStep, void, unknown> {
  const arr = array.map(item => ({ ...item }));
  const n = arr.length;

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 2,
    description: 'Initialisation: n = ' + n,
  };

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    arr[i].state = 'pivot';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 4,
      description: `Position ${i}: recherche du minimum`,
    };

    for (let j = i + 1; j < n; j++) {
      arr[j].state = 'comparing';

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 5,
        description: `Comparaison: position ${j}`,
      };

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 6,
        description: `${arr[j].value} < ${arr[minIdx].value} ?`,
      };

      if (arr[j].value < arr[minIdx].value) {
        if (minIdx !== i) {
          arr[minIdx].state = 'default';
        }
        minIdx = j;
        arr[minIdx].state = 'pivot';

        yield {
          array: arr.map(item => ({ ...item })),
          currentLine: 7,
          description: `Nouveau minimum trouve: ${arr[minIdx].value}`,
        };
      } else {
        arr[j].state = 'default';
      }
    }

    if (minIdx !== i) {
      arr[i].state = 'swapping';
      arr[minIdx].state = 'swapping';

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 11,
        description: `Echange: ${arr[i].value} <-> ${arr[minIdx].value}`,
      };

      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;

      arr[minIdx].state = 'default';
    }

    arr[i].state = 'sorted';
  }

  arr[n - 1].state = 'sorted';

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 14,
    description: 'Tri termine!',
  };
}
