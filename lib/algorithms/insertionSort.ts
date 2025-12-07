import { ArrayBar, SortingStep, AlgorithmInfo } from './types';

export const insertionSortInfo: AlgorithmInfo = {
  id: 'insertion',
  name: 'Insertion Sort',
  description: 'Insere chaque element a sa bonne position dans la partie deja triee, comme on trie des cartes.',
  timeComplexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
  },
  spaceComplexity: 'O(1)',
  code: [
    { lineNumber: 1, content: 'function insertionSort(arr) {', indent: 0 },
    { lineNumber: 2, content: 'const n = arr.length;', indent: 1 },
    { lineNumber: 3, content: 'for (let i = 1; i < n; i++) {', indent: 1 },
    { lineNumber: 4, content: 'let key = arr[i];', indent: 2 },
    { lineNumber: 5, content: 'let j = i - 1;', indent: 2 },
    { lineNumber: 6, content: 'while (j >= 0 && arr[j] > key) {', indent: 2 },
    { lineNumber: 7, content: 'arr[j + 1] = arr[j];', indent: 3 },
    { lineNumber: 8, content: 'j--;', indent: 3 },
    { lineNumber: 9, content: '}', indent: 2 },
    { lineNumber: 10, content: 'arr[j + 1] = key;', indent: 2 },
    { lineNumber: 11, content: '}', indent: 1 },
    { lineNumber: 12, content: 'return arr;', indent: 1 },
    { lineNumber: 13, content: '}', indent: 0 },
  ],
};

export function* insertionSort(array: ArrayBar[]): Generator<SortingStep, void, unknown> {
  const arr = array.map(item => ({ ...item }));
  const n = arr.length;

  arr[0].state = 'sorted';

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 2,
    description: 'Initialisation: premier element considere comme trie',
  };

  for (let i = 1; i < n; i++) {
    const key = arr[i].value;
    arr[i].state = 'pivot';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 4,
      description: `Cle a inserer: ${key}`,
    };

    let j = i - 1;

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 5,
      description: `Position de depart: j = ${j}`,
    };

    while (j >= 0 && arr[j].value > key) {
      arr[j].state = 'comparing';

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 6,
        description: `${arr[j].value} > ${key} ? Oui, decalage`,
      };

      arr[j].state = 'swapping';
      arr[j + 1].state = 'swapping';

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 7,
        description: `Decalage de ${arr[j].value} vers la droite`,
      };

      // Move element
      arr[j + 1] = { ...arr[j] };
      arr[j + 1].state = 'sorted';
      arr[j].state = 'sorted';

      j--;
    }

    // Insert key
    arr[j + 1] = { value: key, state: 'sorted' };

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 10,
      description: `Insertion de ${key} a la position ${j + 1}`,
    };
  }

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 12,
    description: 'Tri termine!',
  };
}
