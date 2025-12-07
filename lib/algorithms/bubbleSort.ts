import { ArrayBar, SortingStep, AlgorithmInfo, CodeLine } from './types';

export const bubbleSortInfo: AlgorithmInfo = {
  id: 'bubble',
  name: 'Bubble Sort',
  description: 'Compare les elements adjacents et les echange si necessaire. Repete jusqu\'a ce que la liste soit triee.',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  code: [
    { lineNumber: 1, content: 'function bubbleSort(arr) {', indent: 0 },
    { lineNumber: 2, content: 'const n = arr.length;', indent: 1 },
    { lineNumber: 3, content: 'for (let i = 0; i < n - 1; i++) {', indent: 1 },
    { lineNumber: 4, content: 'for (let j = 0; j < n - i - 1; j++) {', indent: 2 },
    { lineNumber: 5, content: 'if (arr[j] > arr[j + 1]) {', indent: 3 },
    { lineNumber: 6, content: '[arr[j], arr[j+1]] = [arr[j+1], arr[j]];', indent: 4 },
    { lineNumber: 7, content: '}', indent: 3 },
    { lineNumber: 8, content: '}', indent: 2 },
    { lineNumber: 9, content: '}', indent: 1 },
    { lineNumber: 10, content: 'return arr;', indent: 1 },
    { lineNumber: 11, content: '}', indent: 0 },
  ],
};

export function* bubbleSort(array: ArrayBar[]): Generator<SortingStep, void, unknown> {
  const arr = array.map(item => ({ ...item }));
  const n = arr.length;

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 2,
    description: 'Initialisation: n = ' + n,
  };

  for (let i = 0; i < n - 1; i++) {
    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 3,
      description: `Boucle externe: i = ${i}`,
    };

    for (let j = 0; j < n - i - 1; j++) {
      // Mark comparing elements
      arr[j].state = 'comparing';
      arr[j + 1].state = 'comparing';

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 4,
        description: `Boucle interne: j = ${j}`,
      };

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 5,
        description: `Comparaison: ${arr[j].value} > ${arr[j + 1].value} ?`,
      };

      if (arr[j].value > arr[j + 1].value) {
        arr[j].state = 'swapping';
        arr[j + 1].state = 'swapping';

        yield {
          array: arr.map(item => ({ ...item })),
          currentLine: 7,
          description: `Echange: ${arr[j].value} <-> ${arr[j + 1].value}`,
        };

        // Swap
        const temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }

      // Reset states
      arr[j].state = 'default';
      arr[j + 1].state = 'default';
    }

    // Mark sorted element
    arr[n - i - 1].state = 'sorted';
  }

  // Mark first element as sorted
  arr[0].state = 'sorted';

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 11,
    description: 'Tri termine!',
  };
}
