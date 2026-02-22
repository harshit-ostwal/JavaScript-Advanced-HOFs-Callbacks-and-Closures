// Task 1
function delayFunction(callback) {
  console.log("Task - 1");
  console.log("Delay Started - 3 Secs");
  setTimeout(() => {
    callback;
  }, 3000);
}

// Run - Task 1

// delayFunction(function () {
//   console.log("Task - 1");
//   console.log("Hello, World!");
// });

// Task 2
function task2Func(callback, interval) {
  console.log("Task - 2");
  setInterval(() => {
    callback();
  }, interval * 1000);
}

// Run - Task 2

// task2Func(function () {
//   console.log("Hello, World! Repeating");
// }, 1);

// Task 3

function task3Func() {
  let counter = 0;
  return function () {
    return counter++;
  };
}

// Run - Task 3

// const ans = task3Func();
// console.log(ans());
// console.log(ans());
// console.log(ans());

// Task 4

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function task4Func(arr, callback) {
  let newArr = [];
  for (let i = 0; i < arr.length; i++) {
    newArr.push(callback(arr[i], i, arr));
  }
  return newArr;
}

// Run - Task 4

// const ans = task4Func(arr, (val) => val * val);
// console.log(ans);

// Task 5

function task5Func(callback, limit) {
  let totalCount = 0;
  return function () {
    if (totalCount < limit) {
      totalCount++;
      callback();
    }
  };
}

// Run - Task 5

// const ans = task5Func(() => console.log("Hello, User"), 3);
// ans();
// ans();
// ans();
// ans();
// ans();
// ans();

// Task 6
function task6Func(callback) {
  let totalCount = 0;

  return function () {
    if (totalCount < 1) {
      totalCount++;
      callback();
    }
  };
}

// Run - Task 7

// const ans = task6Func(() => console.log("Heloooo"));
// ans();
// ans();
// ans();
// ans();

// Task 8
function task8Func(callback, delay) {
  let lastCall = 0;

  return function (...args) {
    let now = Date.now();

    if (now - lastCall >= delay) {
      lastCall = now;
      callback();
    }
  };
}

// Run Task 8

// const ans = task8Func(() => console.log("Helloooooo"), 3000);
// setInterval(() => {
//   ans();
// }, 500);
