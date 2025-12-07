import { ArrayBar, SortingStep, AlgorithmInfo } from './types';

export const mergeSortInfo: AlgorithmInfo = {
  id: 'merge',
  name: 'Merge Sort',
  description: 'Divise recursivement le tableau en deux, trie chaque moitie, puis fusionne les parties triees.',
  timeComplexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
  },
  spaceComplexity: 'O(n)',
  code: [
    { lineNumber: 1, content: 'function mergeSort(arr, l, r) {', indent: 0 },
    { lineNumber: 2, content: 'if (l < r) {', indent: 1 },
    { lineNumber: 3, content: 'const m = Math.floor((l + r) / 2);', indent: 2 },
    { lineNumber: 4, content: 'mergeSort(arr, l, m);', indent: 2 },
    { lineNumber: 5, content: 'mergeSort(arr, m + 1, r);', indent: 2 },
    { lineNumber: 6, content: 'merge(arr, l, m, r);', indent: 2 },
    { lineNumber: 7, content: '}', indent: 1 },
    { lineNumber: 8, content: '}', indent: 0 },
    { lineNumber: 9, content: '', indent: 0 },
    { lineNumber: 10, content: 'function merge(arr, l, m, r) {', indent: 0 },
    { lineNumber: 11, content: 'const left = arr.slice(l, m + 1);', indent: 1 },
    { lineNumber: 12, content: 'const right = arr.slice(m + 1, r + 1);', indent: 1 },
    { lineNumber: 13, content: 'let i = 0, j = 0, k = l;', indent: 1 },
    { lineNumber: 14, content: 'while (i < left.length && j < right.length) {', indent: 1 },
    { lineNumber: 15, content: 'if (left[i] <= right[j]) {', indent: 2 },
    { lineNumber: 16, content: 'arr[k++] = left[i++];', indent: 3 },
    { lineNumber: 17, content: '} else {', indent: 2 },
    { lineNumber: 18, content: 'arr[k++] = right[j++];', indent: 3 },
    { lineNumber: 19, content: '}', indent: 2 },
    { lineNumber: 20, content: '}', indent: 1 },
    { lineNumber: 21, content: 'while (i < left.length) arr[k++] = left[i++];', indent: 1 },
    { lineNumber: 22, content: 'while (j < right.length) arr[k++] = right[j++];', indent: 1 },
    { lineNumber: 23, content: '}', indent: 0 },
  ],
};

export function* mergeSort(array: ArrayBar[]): Generator<SortingStep, void, unknown> {
  const arr = array.map(item => ({ ...item }));

  yield* mergeSortHelper(arr, 0, arr.length - 1);

  // Mark all as sorted
  for (let i = 0; i < arr.length; i++) {
    arr[i].state = 'sorted';
  }

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 8,
    description: 'Tri termine!',
  };
}

function* mergeSortHelper(
  arr: ArrayBar[],
  left: number,
  right: number
): Generator<SortingStep, void, unknown> {
  if (left < right) {
    const mid = Math.floor((left + right) / 2);

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 3,
      description: `Division: [${left}..${mid}] et [${mid + 1}..${right}]`,
    };

    yield* mergeSortHelper(arr, left, mid);
    yield* mergeSortHelper(arr, mid + 1, right);
    yield* merge(arr, left, mid, right);
  }
}

function* merge(
  arr: ArrayBar[],
  left: number,
  mid: number,
  right: number
): Generator<SortingStep, void, unknown> {
  const leftArr = arr.slice(left, mid + 1).map(item => ({ ...item }));
  const rightArr = arr.slice(mid + 1, right + 1).map(item => ({ ...item }));

  yield {
    array: arr.map(item => ({ ...item })),
    currentLine: 11,
    description: `Fusion de [${left}..${mid}] et [${mid + 1}..${right}]`,
  };

  let i = 0;
  let j = 0;
  let k = left;

  while (i < leftArr.length && j < rightArr.length) {
    // Highlight elements being compared
    for (let idx = left; idx <= right; idx++) {
      arr[idx].state = 'default';
    }

    const leftIdx = left + i;
    const rightIdx = mid + 1 + j;

    if (leftIdx <= mid) arr[leftIdx].state = 'comparing';
    if (rightIdx <= right) arr[rightIdx].state = 'comparing';

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 14,
      description: `Comparaison: ${leftArr[i].value} vs ${rightArr[j].value}`,
    };

    if (leftArr[i].value <= rightArr[j].value) {
      arr[k] = { ...leftArr[i], state: 'swapping' };

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 16,
        description: `Placement de ${leftArr[i].value} a la position ${k}`,
      };

      arr[k].state = 'default';
      i++;
    } else {
      arr[k] = { ...rightArr[j], state: 'swapping' };

      yield {
        array: arr.map(item => ({ ...item })),
        currentLine: 18,
        description: `Placement de ${rightArr[j].value} a la position ${k}`,
      };

      arr[k].state = 'default';
      j++;
    }
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = { ...leftArr[i], state: 'swapping' };

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 22,
      description: `Copie restante: ${leftArr[i].value}`,
    };

    arr[k].state = 'default';
    i++;
    k++;
  }

  while (j < rightArr.length) {
    arr[k] = { ...rightArr[j], state: 'swapping' };

    yield {
      array: arr.map(item => ({ ...item })),
      currentLine: 23,
      description: `Copie restante: ${rightArr[j].value}`,
    };

    arr[k].state = 'default';
    j++;
    k++;
  }
}
