import React, { useState, useEffect } from "react";
import "./app.css";
import MergeSort from "./sortingAlgos/mergeSort";
import SelectionSort from "./sortingAlgos/selectionSort";
import BubbleSort from "./sortingAlgos/bubbleSort";
import InsertionSort from "./sortingAlgos/insertionSort";
import QuickSort from "./sortingAlgos/quickSort";
import HeapSort from "./sortingAlgos/heapSort";

function getRandomInRange(min, max) {//for each value of array
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function SortingVisualizer() {
  const [val, setVal] = useState([]);//holds array
  const [value, setValue] = useState(150);//size of array
  const [colorState, setColorState] = useState([]);//array of same length as val and it stores color of each element
  const [isSorting, setIsSorting] = useState(false);
  const [complexity, setComplexity] = useState("O()");

  useEffect(() => {
    generateNewArray();
  }, [value]);

  function generateNewArray() {
    const newArr = Array.from({ length: value }, () =>
      getRandomInRange(1, 1000)
    );
    setVal(newArr);
    setColorState(new Array(value).fill("aqua"));
  }

  function getAnimationSpeed(value) {
    if (value < 40) return 100;//smaller size larger delay
    else if (value < 80) return 30;
    else return 10;//larger size smaller delay
  }

  function animateSort(sorted) {
    const speed = getAnimationSpeed(value);
    setIsSorting(true);
    sorted.forEach((step, i) => {
      setTimeout(() => {
        setVal(step.array);
        setColorState(step.colors);
        if (i === sorted.length - 1) {//need to check last element bcz we need to open 
          setIsSorting(false);
        }
      }, i * speed);//increasing delay between state updates creates animation effect
    });
  }
//aminateSort returns step array and each element of step array contains image frames 
          
  return (
    <div className="app-wrapper">
      <div id="parent">
        <div id="allBtns">
          <h1 className="title">SORTING VISUALIZER</h1>

          <label
            htmlFor="rSize"
            style={{ color: "#fff", fontWeight: "bold", fontSize: "30px" }}
          >
            Array Size & Speed:
          </label>

          <input
            id="rSize"
            className="child"
            type="range"
            min={10}
            max={200}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            disabled={isSorting}
          />

          <span style={{ color: "#fff", marginTop: "5px" }}>
            {value} Elements
          </span>

          <button className="child" onClick={generateNewArray} disabled={isSorting}>
            Generate New Array
          </button>
          

          <button className="child" onClick={() => {animateSort(BubbleSort(val));setComplexity("O(N^2)");}} disabled={isSorting}>   Bubble Sort
          
          </button>

          <button className="child" onClick={() => {animateSort(SelectionSort(val));setComplexity("O(N^2)");}} disabled={isSorting}>
            Selection Sort
          </button>

          <button className="child" onClick={() => {animateSort(InsertionSort(val));setComplexity("O(N^2)");}} disabled={isSorting}>
            Insertion Sort
          </button>

          <button className="child" onClick={() => {animateSort(HeapSort(val));setComplexity("O(N*LogN)");}} disabled={isSorting}>
            Heap Sort
          </button>

          <button className="child" onClick={() => {animateSort(QuickSort(val));setComplexity("O(N*LogN)");}} disabled={isSorting}>
            Quick Sort
          </button>

          <button className="child" onClick={() => {animateSort(MergeSort(val));setComplexity("O(N*LogN)");}} disabled={isSorting}>
            Merge Sort
          </button>

          <div   style={{
    height: "50px",
    width: "180px",
    fontWeight:"bold",
    textAlign: "center",
    borderRadius: "10px",
    border: "3px solid black",
   // backgroundColor:"white"
  }}>Time<br/>Complexity:{complexity}</div>
        </div>

        <div id="main">
          {val.map((ele, index) => (
            <div
              className="divs"
              key={index}
              style={{
                height: `${ele}px`,
                width: `${100 / value}%`,//more the array size lesser the width
                backgroundColor: colorState[index] || "aqua",
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SortingVisualizer;
