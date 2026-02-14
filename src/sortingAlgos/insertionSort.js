function InsertionSort(arr) {
  const steps = [];
  const nums = [...arr];
  const n = nums.length;

  function pushStep(active = [], swapping = [], sorted = []) {
    const colors = new Array(n).fill("aqua");
    active.forEach(i => colors[i] = "red");
    swapping.forEach(i => colors[i] = "yellow");
    sorted.forEach(i => colors[i] = "green");

    steps.push({
      array: [...nums],
      colors: [...colors]
    });
  }

  const sorted = [];

  for (let i = 1; i < n; i++) {
    let key = nums[i];
    let j = i - 1;

    pushStep([i], [], sorted); // selecting key (red)

    while (j >= 0 && nums[j] > key) {
      pushStep([j, j + 1], [j, j + 1], sorted); // comparing/swapping
      nums[j + 1] = nums[j];
      pushStep([j, j + 1], [j, j + 1], sorted); // after shift
      j--;
    }

    nums[j + 1] = key;
    pushStep([j + 1], [], [...sorted, i]); // inserting key

    sorted.push(i); // mark current as sorted
  }

  // Final full green step
  pushStep([], [], Array.from({ length: n }, (_, i) => i));

  return steps;
}

export default InsertionSort;
