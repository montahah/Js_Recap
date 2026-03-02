const min = Math.min(3, 4, 5, 243, 245, 2451);
const max = Math.max(3, 4, 5, 243, 245, 2451);
// console.log(min, max);
const numbers = [3, 4, 5, 243, 245, 2451];
const max2 = Math.max(...numbers);
// console.log(max2);

const arr1 = [1, 2, 3];
const arr2 = arr1;
const arr3 = [...arr1, 45];
arr2.push(5);
arr3.push(55);
console.log(arr1, arr2, arr3);
