function HeapSort(arr) {
  const steps = [];
  const nums = [...arr];
  const n = nums.length;

  function pushStep(active = [], swapping = [], sorted = []) {
    const colors = new Array(n).fill("aqua");

    active.forEach(i => colors[i] = "red");      // comparing elements
    swapping.forEach(i => colors[i] = "yellow"); // swapping elements
    sorted.forEach(i => colors[i] = "green");    // sorted elements

    steps.push({
      array: [...nums],
      colors: [...colors],
    });
  }

  function heapify(size, i, sortedIndices) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    const comparisons = [];
    if (left < size) comparisons.push(i, left);
    if (right < size) comparisons.push(i, right);

    // Always push step showing comparisons (even if no swap)
    pushStep(comparisons, [], sortedIndices);

    if (left < size && nums[left] > nums[largest]) largest = left;
    if (right < size && nums[right] > nums[largest]) largest = right;

    if (largest !== i) {
      pushStep([], [i, largest], sortedIndices); // before swap
      [nums[i], nums[largest]] = [nums[largest], nums[i]];
      pushStep([], [i, largest], sortedIndices); // after swap
      heapify(size, largest, sortedIndices);
    }
  }

  // Step 1: Build Max Heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(n, i, []);
  }

  // Step 2: Extract elements from heap
  const sortedIndices = [];
  for (let i = n - 1; i > 0; i--) {
    pushStep([0, i], [0, i], sortedIndices); // before swap
    [nums[0], nums[i]] = [nums[i], nums[0]];
    sortedIndices.push(i);
    pushStep([0, i], [0, i], sortedIndices); // after swap
    heapify(i, 0, sortedIndices);
  }

  sortedIndices.push(0); // Mark root as sorted finally
  pushStep([], [], sortedIndices);

  return steps;
}

export default HeapSort;
