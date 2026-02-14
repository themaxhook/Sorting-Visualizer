//  vector<int> bubbleSort(vector<int>& ans) {
//         vector<int> nums=ans;
//         int n = nums.size();
//         for(int i=0;i<=n-2;i++){
            
//             for(int j=0;j<=n-2-i;j++){
//                 if(nums[j]>nums[j+1]){
//                     swap(nums[j],nums[j+1]);}
                    
                
//             }

//         }
//         return nums;
//     }
function BubbleSort(arr) {
  const steps = [];
  const array = [...arr];//clone array && Without cloning, visualizer would instantly show the final sorted array and no animation would appear.All are pointing to same refernce
  const n = array.length;

  // Track color state at each step
  const defaultColor = "aqua";
  const colors = new Array(n).fill(defaultColor);

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Mark comparison
      const tempColors = [...colors];
      tempColors[j] = "red";
      tempColors[j + 1] = "red";
      steps.push({ array: [...array], colors: tempColors });

      if (array[j] > array[j + 1]) {
        // Swap
        [array[j], array[j + 1]] = [array[j + 1], array[j]];

        // Mark swap
        const swapColors = [...colors];
        swapColors[j] = "yellow";
        swapColors[j + 1] = "yellow";
        steps.push({ array: [...array], colors: swapColors });
      }
    }
    // Mark the last sorted element
    colors[n - 1 - i] = "green";
    steps.push({ array: [...array], colors: [...colors] });
  }

  // Mark the first element as sorted at the end
  colors[0] = "green";
  steps.push({ array: [...array], colors: [...colors] });

  return steps;
}

export default BubbleSort;
