// MAP, SET, WEAKMAP, WEAKSET - Advanced data structures

console.log("===== MAP - Key-value pairs (any type as key) =====");

const map = new Map();

// Add items
map.set('name', 'John');
map.set('age', 30);
map.set(1, 'one');
map.set({ id: 1 }, 'object key');

// Get items
console.log("Name:", map.get('name'));       // John
console.log("Age:", map.get('age'));         // 30

// Check existence
console.log("Has age?", map.has('age'));     // true

// Size
console.log("Size:", map.size);              // 4

// Iterate
map.forEach((value, key) => {
    console.log(key + " => " + value);
});

// Delete
map.delete('name');
console.log("Size after delete:", map.size); // 3

// Clear
// map.clear();


console.log("\n===== SET - Unique values =====");

const set = new Set();

// Add items
set.add('apple');
set.add('banana');
set.add('apple');  // Duplicate, ignored

console.log("Size:", set.size);  // 2

// Check existence
console.log("Has apple?", set.has('apple'));   // true
console.log("Has orange?", set.has('orange')); // false

// Iterate
set.forEach(value => {
    console.log("Item:", value);
});

// Remove duplicates from array
const numbers = [1, 2, 2, 3, 3, 4];
const uniqueNumbers = [...new Set(numbers)];
console.log("Unique numbers:", uniqueNumbers);  // [1, 2, 3, 4]


console.log("\n===== WEAKMAP - Weakly-referenced key-value pairs =====");

const weakMap = new WeakMap();

const obj1 = { id: 1 };
const obj2 = { id: 2 };

weakMap.set(obj1, 'Value 1');
weakMap.set(obj2, 'Value 2');

console.log("Get obj1:", weakMap.get(obj1));  // Value 1

// Keys must be objects
// weakMap.set('string', 'value');  // TypeError


console.log("\n===== WEAKSET - Weakly-referenced unique values =====");

const weakSet = new WeakSet();

const object1 = { name: 'John' };
const object2 = { name: 'Jane' };

weakSet.add(object1);
weakSet.add(object2);

console.log("Has object1?", weakSet.has(object1));  // true


console.log("\n===== DIFFERENCE: MAP vs OBJECT =====");

// Object
const obj = {};
obj['key'] = 'value';
console.log("Object keys are strings");

// Map
const m = new Map();
m.set('key', 'value');
m.set(1, 'numeric key');
m.set({ id: 1 }, 'object key');
console.log("Map keys can be any type");

// Performance
console.log("Map has better performance for frequent addition/deletion");


console.log("\n===== DIFFERENCE: SET vs ARRAY =====");

// Array allows duplicates
const arr = [1, 2, 2, 3, 3];
console.log("Array with duplicates:", arr);

// Set doesn't allow duplicates
const s = new Set(arr);
console.log("Set (no duplicates):", [...s]);

console.log("Set has better performance for checking existence");
