export type SortStep = {
  array: number[];
  comparing: number[];
  swapping: number[];
  sorted: number[];
  pivot?: number;
  message: string;
};

export type SortResult = {
  steps: SortStep[];
  comparisons: number;
  swaps: number;
};

// Bubble Sort - O(n²)
export function* bubbleSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing elements at index ${j} (${array[j]}) and ${j + 1} (${array[j + 1]})`,
      };

      if (array[j] > array[j + 1]) {
        swaps++;
        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        yield {
          array: [...array],
          comparing: [],
          swapping: [j, j + 1],
          sorted: [...sorted],
          message: `Swapping ${array[j + 1]} and ${array[j]}`,
        };
      }
    }
    sorted.push(n - 1 - i);
  }
  sorted.push(0);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Sorting complete! Comparisons: ${comparisons}, Swaps: ${swaps}`,
  };
}

// Selection Sort - O(n²)
export function* selectionSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [minIdx, j],
        swapping: [],
        sorted: [...sorted],
        message: `Finding minimum: comparing ${array[minIdx]} with ${array[j]}`,
      };

      if (array[j] < array[minIdx]) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      swaps++;
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      yield {
        array: [...array],
        comparing: [],
        swapping: [i, minIdx],
        sorted: [...sorted],
        message: `Placing minimum ${array[i]} at position ${i}`,
      };
    }
    sorted.push(i);
  }
  sorted.push(n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Sorting complete! Comparisons: ${comparisons}, Swaps: ${swaps}`,
  };
}

// Insertion Sort - O(n²)
export function* insertionSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [0];

  for (let i = 1; i < n; i++) {
    const key = array[i];
    let j = i - 1;

    yield {
      array: [...array],
      comparing: [i],
      swapping: [],
      sorted: [...sorted],
      message: `Inserting element ${key} into sorted portion`,
    };

    while (j >= 0 && array[j] > key) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [j, j + 1],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing ${array[j]} > ${key}`,
      };

      swaps++;
      array[j + 1] = array[j];
      yield {
        array: [...array],
        comparing: [],
        swapping: [j, j + 1],
        sorted: [...sorted],
        message: `Shifting ${array[j + 1]} to the right`,
      };
      j--;
    }
    
    if (j >= 0) {
      comparisons++;
    }
    
    array[j + 1] = key;
    sorted.push(i);
  }

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Sorting complete! Comparisons: ${comparisons}, Swaps: ${swaps}`,
  };
}

// Merge Sort - O(n log n)
export function* mergeSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  function* mergeSortHelper(
    start: number,
    end: number
  ): Generator<SortStep> {
    if (start >= end) return;

    const mid = Math.floor((start + end) / 2);

    yield* mergeSortHelper(start, mid);
    yield* mergeSortHelper(mid + 1, end);

    // Merge
    const left = array.slice(start, mid + 1);
    const right = array.slice(mid + 1, end + 1);
    let i = 0, j = 0, k = start;

    yield {
      array: [...array],
      comparing: Array.from({ length: end - start + 1 }, (_, idx) => start + idx),
      swapping: [],
      sorted: [...sorted],
      message: `Merging subarrays [${start}..${mid}] and [${mid + 1}..${end}]`,
    };

    while (i < left.length && j < right.length) {
      comparisons++;
      yield {
        array: [...array],
        comparing: [start + i, mid + 1 + j],
        swapping: [],
        sorted: [...sorted],
        message: `Comparing ${left[i]} and ${right[j]}`,
      };

      if (left[i] <= right[j]) {
        array[k] = left[i];
        i++;
      } else {
        array[k] = right[j];
        j++;
      }
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Placing ${array[k]} at position ${k}`,
      };
      k++;
    }

    while (i < left.length) {
      array[k] = left[i];
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Placing remaining ${array[k]} at position ${k}`,
      };
      i++;
      k++;
    }

    while (j < right.length) {
      array[k] = right[j];
      swaps++;
      yield {
        array: [...array],
        comparing: [],
        swapping: [k],
        sorted: [...sorted],
        message: `Placing remaining ${array[k]} at position ${k}`,
      };
      j++;
      k++;
    }
  }

  yield* mergeSortHelper(0, n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Sorting complete! Comparisons: ${comparisons}, Swaps: ${swaps}`,
  };
}

// Quick Sort - O(n log n) average, O(n²) worst
export function* quickSort(arr: number[]): Generator<SortStep> {
  const array = [...arr];
  const n = array.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  function* quickSortHelper(low: number, high: number): Generator<SortStep> {
    if (low < high) {
      // Partition
      const pivot = array[high];
      yield {
        array: [...array],
        comparing: [],
        swapping: [],
        sorted: [...sorted],
        pivot: high,
        message: `Selecting pivot: ${pivot} at index ${high}`,
      };

      let i = low - 1;

      for (let j = low; j < high; j++) {
        comparisons++;
        yield {
          array: [...array],
          comparing: [j, high],
          swapping: [],
          sorted: [...sorted],
          pivot: high,
          message: `Comparing ${array[j]} with pivot ${pivot}`,
        };

        if (array[j] < pivot) {
          i++;
          if (i !== j) {
            swaps++;
            [array[i], array[j]] = [array[j], array[i]];
            yield {
              array: [...array],
              comparing: [],
              swapping: [i, j],
              sorted: [...sorted],
              pivot: high,
              message: `Swapping ${array[j]} and ${array[i]}`,
            };
          }
        }
      }

      swaps++;
      [array[i + 1], array[high]] = [array[high], array[i + 1]];
      yield {
        array: [...array],
        comparing: [],
        swapping: [i + 1, high],
        sorted: [...sorted],
        pivot: i + 1,
        message: `Placing pivot ${pivot} at its correct position ${i + 1}`,
      };

      const pivotIdx = i + 1;
      sorted.push(pivotIdx);

      yield* quickSortHelper(low, pivotIdx - 1);
      yield* quickSortHelper(pivotIdx + 1, high);
    } else if (low === high && !sorted.includes(low)) {
      sorted.push(low);
    }
  }

  yield* quickSortHelper(0, n - 1);

  yield {
    array: [...array],
    comparing: [],
    swapping: [],
    sorted: Array.from({ length: n }, (_, i) => i),
    message: `Sorting complete! Comparisons: ${comparisons}, Swaps: ${swaps}`,
  };
}

export type AlgorithmName = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick';

export const algorithms: Record<AlgorithmName, {
  name: string;
  fn: (arr: number[]) => Generator<SortStep>;
  color: string;
  gradient: string;
}> = {
  bubble: {
    name: 'Bubble Sort',
    fn: bubbleSort,
    color: 'hsl(340, 85%, 60%)',
    gradient: 'var(--gradient-bubble)',
  },
  selection: {
    name: 'Selection Sort',
    fn: selectionSort,
    color: 'hsl(280, 75%, 55%)',
    gradient: 'var(--gradient-selection)',
  },
  insertion: {
    name: 'Insertion Sort',
    fn: insertionSort,
    color: 'hsl(200, 85%, 50%)',
    gradient: 'var(--gradient-insertion)',
  },
  merge: {
    name: 'Merge Sort',
    fn: mergeSort,
    color: 'hsl(160, 75%, 45%)',
    gradient: 'var(--gradient-merge)',
  },
  quick: {
    name: 'Quick Sort',
    fn: quickSort,
    color: 'hsl(30, 90%, 55%)',
    gradient: 'var(--gradient-quick)',
  },
};

export const algorithmInfo: Record<AlgorithmName, {
  principle: string;
  bestTime: string;
  avgTime: string;
  worstTime: string;
  space: string;
  bestFor: string;
  notSuitableFor: string;
}> = {
  bubble: {
    principle: 'Repeatedly compares adjacent elements and swaps them if they are in the wrong order. Like bubbles rising to the surface, larger elements "bubble up" to the end.',
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    bestFor: 'Small datasets, nearly sorted data, educational purposes',
    notSuitableFor: 'Large datasets due to quadratic time complexity',
  },
  selection: {
    principle: 'Finds the minimum element from the unsorted portion and places it at the beginning. Divides array into sorted and unsorted regions.',
    bestTime: 'O(n²)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    bestFor: 'Small datasets, when memory writes are expensive',
    notSuitableFor: 'Large datasets, no performance benefit from partially sorted data',
  },
  insertion: {
    principle: 'Builds the sorted array one element at a time by inserting each element into its correct position among previously sorted elements.',
    bestTime: 'O(n)',
    avgTime: 'O(n²)',
    worstTime: 'O(n²)',
    space: 'O(1)',
    bestFor: 'Small datasets, nearly sorted data, online sorting (streaming data)',
    notSuitableFor: 'Large unsorted datasets',
  },
  merge: {
    principle: 'Divides the array into halves, recursively sorts them, then merges the sorted halves. Uses the "divide and conquer" strategy.',
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n log n)',
    space: 'O(n)',
    bestFor: 'Large datasets, linked lists, stable sorting required, external sorting',
    notSuitableFor: 'Memory-constrained environments due to O(n) space requirement',
  },
  quick: {
    principle: 'Selects a "pivot" element, partitions the array around it (smaller elements left, larger right), then recursively sorts the partitions.',
    bestTime: 'O(n log n)',
    avgTime: 'O(n log n)',
    worstTime: 'O(n²)',
    space: 'O(log n)',
    bestFor: 'Large datasets, in-place sorting, cache-efficient operations',
    notSuitableFor: 'Already sorted data (without randomization), stable sorting requirements',
  },
};
