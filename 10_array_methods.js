// ARRAY METHODS - Important methods for arrays

console.log("===== MAP - Transform array elements =====");

const numbers = [1, 2, 3, 4, 5];
const squared = numbers.map(num => num * num);
console.log("Squared:", squared);  // [1, 4, 9, 16, 25]


console.log("\n===== FILTER - Select elements that match condition =====");

const ages = [5, 12, 16, 18, 25, 60];
const adults = ages.filter(age => age >= 18);
console.log("Adults:", adults);  // [18, 25, 60]


console.log("\n===== REDUCE - Combine array into single value =====");

const prices = [10, 20, 30, 40];
const total = prices.reduce((sum, price) => sum + price, 0);
console.log("Total:", total);  // 100

// Calculate average
const average = prices.reduce((sum, price) => sum + price, 0) / prices.length;
console.log("Average:", average);  // 25


console.log("\n===== FIND - Get first element matching condition =====");

const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Bob" }
];

const foundUser = users.find(user => user.id === 2);
console.log("Found user:", foundUser);  // { id: 2, name: "Jane" }


console.log("\n===== FINDINDEX - Get index of first matching element =====");

const index = users.findIndex(user => user.name === "Bob");
console.log("Index:", index);  // 2


console.log("\n===== INCLUDES - Check if element exists =====");

const colors = ["red", "green", "blue"];
console.log("Has red?", colors.includes("red"));    // true
console.log("Has yellow?", colors.includes("yellow"));  // false


console.log("\n===== SOME - Check if ANY element matches =====");

const hasAdult = ages.some(age => age >= 18);
console.log("Has adult?", hasAdult);  // true


console.log("\n===== EVERY - Check if ALL elements match =====");

const allPositive = numbers.every(num => num > 0);
console.log("All positive?", allPositive);  // true


console.log("\n===== SORT - Sort array =====");

const unsorted = [3, 1, 4, 1, 5, 9, 2, 6];
unsorted.sort((a, b) => a - b);
console.log("Sorted:", unsorted);  // [1, 1, 2, 3, 4, 5, 6, 9]

// Sort strings alphabetically
const words = ["banana", "apple", "cherry"];
words.sort();
console.log("Sorted words:", words);  // ["apple", "banana", "cherry"]


console.log("\n===== REVERSE - Reverse array =====");

const arr = [1, 2, 3, 4, 5];
arr.reverse();
console.log("Reversed:", arr);  // [5, 4, 3, 2, 1]


console.log("\n===== JOIN - Convert array to string =====");

const fruits = ["apple", "banana", "orange"];
console.log("Joined:", fruits.join(", "));  // apple, banana, orange


console.log("\n===== SLICE - Get portion of array =====");

const sliced = numbers.slice(1, 3);
console.log("Sliced (1-3):", sliced);  // [2, 3]


console.log("\n===== SPLICE - Modify array in place =====");

const items = [1, 2, 3, 4, 5];
const removed = items.splice(1, 2, 99);  // Remove 2 items at index 1, insert 99
console.log("Items after splice:", items);     // [1, 99, 4, 5]
console.log("Removed items:", removed);        // [2, 3]


console.log("\n===== CONCAT - Merge arrays =====");

const arr1 = [1, 2];
const arr2 = [3, 4];
const merged = arr1.concat(arr2);
console.log("Merged:", merged);  // [1, 2, 3, 4]


console.log("\n===== FLAT - Flatten nested arrays =====");

const nested = [1, [2, 3], [4, [5, 6]]];
const flattened = nested.flat(2);
console.log("Flattened:", flattened);  // [1, 2, 3, 4, 5, 6]
