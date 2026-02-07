// SPREAD (...) AND REST (...) OPERATORS

console.log("===== SPREAD OPERATOR WITH ARRAYS =====");

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Merge arrays
const merged = [...arr1, ...arr2];
console.log("Merged:", merged);  // [1, 2, 3, 4, 5, 6]

// Insert elements
const withExtra = [0, ...arr1, 3.5, ...arr2, 7];
console.log("With extra:", withExtra);  // [0, 1, 2, 3, 3.5, 4, 5, 6, 7]

// Copy array
const copy = [...arr1];
console.log("Copy:", copy);  // [1, 2, 3]


console.log("\n===== SPREAD OPERATOR WITH OBJECTS =====");

const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

// Merge objects
const mergedObj = { ...obj1, ...obj2 };
console.log("Merged object:", mergedObj);  // { a: 1, b: 2, c: 3, d: 4 }

// Override properties
const overridden = { ...obj1, b: 99 };
console.log("Overridden:", overridden);  // { a: 1, b: 99 }

// Copy object
const objCopy = { ...obj1 };
console.log("Object copy:", objCopy);  // { a: 1, b: 2 }


console.log("\n===== SPREAD IN FUNCTION CALLS =====");

function sum(a, b, c) {
    return a + b + c;
}

const numbers = [1, 2, 3];
const result = sum(...numbers);
console.log("Sum:", result);  // 6

// Math functions
const values = [10, 20, 5, 15];
console.log("Max:", Math.max(...values));  // 20
console.log("Min:", Math.min(...values));  // 5


console.log("\n===== REST PARAMETERS IN FUNCTIONS =====");

function multiply(multiplier, ...numbers) {
    return numbers.map(n => n * multiplier);
}

const multiplyResults = multiply(2, 1, 2, 3, 4);
console.log("Multiply results:", multiplyResults);  // [2, 4, 6, 8]


console.log("\n===== DIFFERENCE: SPREAD vs REST =====");

// SPREAD: Expands array/object into individual elements
const spreadExample = [...arr1];

// REST: Collects elements into an array
function restExample(...args) {
    console.log("Rest args:", args);
}

restExample(1, 2, 3);  // Rest args: [1, 2, 3]


console.log("\n===== REST IN DESTRUCTURING =====");

const [first, ...rest] = [1, 2, 3, 4];
console.log("First:", first);   // 1
console.log("Rest:", rest);     // [2, 3, 4]

const { a, ...remaining } = { a: 1, b: 2, c: 3 };
console.log("a:", a);           // 1
console.log("Remaining:", remaining);  // { b: 2, c: 3 }


console.log("\n===== PRACTICAL EXAMPLES =====");

// Remove first element
const removeFirst = (arr) => {
    const [, ...rest] = arr;
    return rest;
};

console.log("Remove first:", removeFirst([1, 2, 3, 4]));  // [2, 3, 4]

// Merge multiple objects
const mergeObjects = (...objects) => {
    return Object.assign({}, ...objects);
};

console.log("Merged multiple:", mergeObjects({ a: 1 }, { b: 2 }, { c: 3 }));
// { a: 1, b: 2, c: 3 }

// Clone with modifications
const user = { name: 'John', age: 30 };
const updatedUser = { ...user, age: 31 };
console.log("Updated user:", updatedUser);  // { name: 'John', age: 31 }
