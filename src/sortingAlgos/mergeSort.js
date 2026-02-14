function merge(arr, low, mid, high, steps) {
  const temp = [];
  let left = low;
  let right = mid + 1;

  while (left <= mid && right <= high) {
    const colors = new Array(arr.length).fill("aqua");
    colors[left] = "red";
    colors[right] = "red";
    steps.push({ array: [...arr], colors });

    if (arr[left] <= arr[right]) {
      temp.push(arr[left++]);
    } else {
      temp.push(arr[right++]);
    }
  }

  while (left <= mid) {
    const colors = new Array(arr.length).fill("aqua");
    colors[left] = "red";
    steps.push({ array: [...arr], colors });

    temp.push(arr[left++]);
  }

  while (right <= high) {
    const colors = new Array(arr.length).fill("aqua");
    colors[right] = "red";
    steps.push({ array: [...arr], colors });

    temp.push(arr[right++]);
  }

  for (let i = 0; i < temp.length; i++) {
    arr[low + i] = temp[i];

    const colors = new Array(arr.length).fill("aqua");
    colors[low + i] = "yellow"; // writing to position
    steps.push({ array: [...arr], colors });
  }

  const sortedColors = new Array(arr.length).fill("aqua");
  for (let i = low; i <= high; i++) {
    sortedColors[i] = "green";
  }
  steps.push({ array: [...arr], colors: sortedColors });
}

function mergeSortHelper(arr, low, high, steps) {
  if (low >= high) return;

  const mid = Math.floor((low + high) / 2);
  mergeSortHelper(arr, low, mid, steps);
  mergeSortHelper(arr, mid + 1, high, steps);
  merge(arr, low, mid, high, steps);
}

function MergeSort(inputArr) {
  const arr = [...inputArr];
  const steps = [];
  mergeSortHelper(arr, 0, arr.length - 1, steps);

  // Final: all green
  const finalColors = new Array(arr.length).fill("green");
  steps.push({ array: [...arr], colors: finalColors });

  return steps;
}

export default MergeSort;
