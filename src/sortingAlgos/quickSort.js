function pushStep(arr, red = [], yellow = [], green = [], steps) {
  const colors = new Array(arr.length).fill("aqua");

  red.forEach((i) => (colors[i] = "red"));       // comparing
  yellow.forEach((i) => (colors[i] = "yellow")); // swapping
  green.forEach((i) => (colors[i] = "green"));   // sorted

  steps.push({ array: [...arr], colors });
}

function partition(arr, low, high, steps, sortedIndices) {
  const pivot = arr[low];
  let i = low + 1;
  let j = high;

  pushStep(arr, [low], [], sortedIndices, steps); // show pivot in red

  while (i <= j) {
    while (i <= high && arr[i] <= pivot) {
      pushStep(arr, [i], [], sortedIndices, steps);
      i++;
    }

    while (j >= low && arr[j] > pivot) {
      pushStep(arr, [j], [], sortedIndices, steps);
      j--;
    }

    if (i < j) {
      pushStep(arr, [], [i, j], sortedIndices, steps); // highlight swap
      [arr[i], arr[j]] = [arr[j], arr[i]];
      pushStep(arr, [], [i, j], sortedIndices, steps); // post-swap
    }
  }

  // Final pivot swap
  pushStep(arr, [], [low, j], sortedIndices, steps);
  [arr[low], arr[j]] = [arr[j], arr[low]];
  sortedIndices.push(j);
  pushStep(arr, [], [], sortedIndices, steps); // mark pivot as sorted

  return j;
}

function quickSortHelper(arr, low, high, steps, sortedIndices) {
  if (low < high) {
    const pIndex = partition(arr, low, high, steps, sortedIndices);
    quickSortHelper(arr, low, pIndex - 1, steps, sortedIndices);
    quickSortHelper(arr, pIndex + 1, high, steps, sortedIndices);
  } else if (low === high) {
    sortedIndices.push(low); // single element is sorted
    pushStep(arr, [], [], sortedIndices, steps);
  }
}

function QuickSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  const sortedIndices = [];

  quickSortHelper(arr, 0, arr.length - 1, steps, sortedIndices);

  // Mark all as sorted at end
  pushStep(arr, [], [], [...Array(arr.length).keys()], steps);

  return steps;
}

export default QuickSort;
