function pushStep(arr, red = [], yellow = [], green = [], steps) {
  const colors = new Array(arr.length).fill("aqua");

  red.forEach((i) => (colors[i] = "red"));       // currently comparing
  yellow.forEach((i) => (colors[i] = "yellow")); // swapping
  green.forEach((i) => (colors[i] = "green"));   // sorted

  steps.push({ array: [...arr], colors });
}

function SelectionSort(arr) {
  let nums = [...arr];
  const steps = [];
  const n = nums.length;
  const sortedIndices = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    pushStep(nums, [i], [], sortedIndices, steps); // mark current index being selected

    for (let j = i + 1; j < n; j++) {
      pushStep(nums, [minIdx, j], [], sortedIndices, steps); // compare current min with j

      if (nums[j] < nums[minIdx]) {
        minIdx = j;
        pushStep(nums, [minIdx], [], sortedIndices, steps); // new min found
      }
    }

    if (minIdx !== i) {
      pushStep(nums, [], [i, minIdx], sortedIndices, steps); // before swap
      [nums[i], nums[minIdx]] = [nums[minIdx], nums[i]];
      pushStep(nums, [], [i, minIdx], sortedIndices, steps); // after swap
    }

    sortedIndices.push(i);
    pushStep(nums, [], [], sortedIndices, steps); // mark as sorted
  }

  sortedIndices.push(n - 1); // Last element also sorted
  pushStep(nums, [], [], sortedIndices, steps); // final sorted state

  return steps;
}

export default SelectionSort;
