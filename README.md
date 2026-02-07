# Top Interview Questions - JavaScript & Node.js

A comprehensive collection of JavaScript and Node.js interview questions with practical code examples covering all essential concepts.

---

## Table of Contents

1. [Variable Hoisting](#1-variable-hoisting)
2. [Temporal Dead Zone](#2-temporal-dead-zone)
3. [Hoisting with Functions](#3-hoisting-with-functions)
4. [Closures](#4-closures)
5. [This Keyword](#5-this-keyword)
6. [Callbacks, Promises & Async/Await](#6-callbacks-promises--asyncawait)
7. [Event Loop](#7-event-loop)
8. [Prototypal Inheritance](#8-prototypal-inheritance)
9. [Node.js Modules & Require](#9-nodejs-modules--require)
10. [Array Methods](#10-array-methods)
11. [Object Methods](#11-object-methods)
12. [Destructuring](#12-destructuring)
13. [Map, Set, WeakMap, WeakSet](#13-map-set-weakmap-weakset)
14. [Spread & Rest Operators](#14-spread--rest-operators)
15. [String Methods](#15-string-methods)
16. [Regular Expressions](#16-regular-expressions)

---

## File Details & Key Points

### 1. Variable Hoisting
**File:** [01_hoisting.js](01_hoisting.js)

**Key Concepts:**
- `var` declarations are hoisted to the top of their scope
- Only declaration is hoisted, not initialization
- Hoisted `var` variables are initialized as `undefined`

**Error in Code:**
- Line 1 outputs `undefined` because `age` is hoisted but not initialized yet

```javascript
console.log("my age is : ", age);  // undefined
var age = 20;
console.log("my age is : ", age);  // 20
```

---

### 2. Temporal Dead Zone
**File:** [02_temporaldeadjone.js](02_temporaldeadjone.js)

**Key Concepts:**
- `let` and `const` variables exist in Temporal Dead Zone (TDZ) before declaration
- Accessing before declaration throws `ReferenceError`
- Different from `var` - not initialized to `undefined`

**Error in Code:**
- Line 1 throws `ReferenceError: Cannot access 'age' before initialization`

```javascript
age = 100;  // ReferenceError!
console.log("my age is : ", age);
let age = 20;
```

---

### 3. Hoisting with Functions
**File:** [03_hoiisting_fun.js](03_hoiisting_fun.js)

**Key Concepts:**
- Function declarations are fully hoisted (can be called before declaration)
- Function expressions are NOT hoisted
- Variable reassignment overwrites hoisted function

**Output Explanation:**
- First call: `second` (function declaration hoisted)
- Second call: `first` (function expression overwrites)
- Third call: `first` (variable function)

---

### 4. Closures
**File:** [04_closure.js](04_closure.js)

**What is a Closure?**
A closure is a function that has access to variables from its outer function's scope, even after that function has finished executing.

**Key Points:**
- Inner functions can access outer function variables
- Closures create private variables
- Common issue: Loop closures with `var` (solution: use `let` or IIFE)

**Use Cases:**
- Data privacy
- Function factories
- Callbacks
- Event handlers

---

### 5. This Keyword
**File:** [05_this_keyword.js](05_this_keyword.js)

**What is `this`?**
`this` refers to the object that is executing the code. Its value depends on how a function is called.

**Contexts:**
- Global: `this` = `window` (browser) or `global` (Node.js)
- Object method: `this` = the object
- Function: `this` = `undefined` (strict mode) or global (non-strict)
- Arrow function: inherits `this` from parent scope
- Constructor: `this` = new instance

**Methods to Set `this`:**
- `call()`: calls function immediately with specified `this`
- `apply()`: same as `call()` but arguments as array
- `bind()`: returns new function with bound `this`

---

### 6. Callbacks, Promises & Async/Await
**File:** [06_callback_promise_async.js](06_callback_promise_async.js)

**Evolution of Async Programming:**

**Callbacks:**
- Simple but leads to "callback hell"
- Hard to read and maintain

**Promises:**
- Better than callbacks
- Three states: pending, fulfilled, rejected
- Methods: `.then()`, `.catch()`, `.finally()`
- `Promise.all()`: wait for all promises
- `Promise.race()`: first completed promise wins

**Async/Await:**
- Cleanest and most readable
- Syntactic sugar over promises
- Use `try/catch` for error handling
- Makes asynchronous code look synchronous

---

### 7. Event Loop
**File:** [07_event_loop.js](07_event_loop.js)

**How JavaScript Handles Asynchronous Code:**

**Execution Order:**
1. Synchronous code (call stack)
2. Microtasks (promises, `process.nextTick`)
3. Macrotasks (setTimeout, setInterval)

**Key Points:**
- Call stack executes synchronous code
- Microtasks have higher priority than macrotasks
- Each macrotask can queue microtasks
- Browser renders between macrotasks

---

### 8. Prototypal Inheritance
**File:** [08_prototypal_inheritance.js](08_prototypal_inheritance.js)

**Key Concepts:**
- Objects inherit from other objects via prototype chain
- Every object has a prototype
- Constructor functions create new instances
- `Object.create()` sets up inheritance

**ES6 Classes:**
- Syntactic sugar over constructor functions
- `extends` keyword for inheritance
- `super()` calls parent constructor
- Cleaner and more familiar syntax

**Methods to Check Inheritance:**
- `instanceof`: check if object is instance
- `isPrototypeOf()`: check prototype chain
- `hasOwnProperty()`: check own properties

---

### 9. Node.js Modules & Require
**File:** [09_node_modules_require.js](09_node_modules_require.js)

**CommonJS Module System:**

**Exporting:**
```javascript
module.exports = { ... }
```

**Importing:**
```javascript
const module = require('./path');
```

**Key Points:**
- `require()` is synchronous
- Each module has its own scope
- `module.exports` vs `exports` - always use `module.exports`
- Built-in modules: `fs`, `path`, `http`, `os`, etc.

**ES6 Modules:**
- Use `import/export` syntax
- Asynchronous
- Set `"type": "module"` in package.json

**Package.json:**
- Defines project metadata
- Lists dependencies and devDependencies
- Scripts for npm commands
- Version, license, keywords, etc.

**npm Commands:**
- `npm install`: install dependencies
- `npm start`: run start script
- `npm test`: run tests
- `npm publish`: publish to npm registry

---

### 10. Array Methods
**File:** [10_array_methods.js](10_array_methods.js)

**Transformation Methods:**
- `map()`: transform each element
- `filter()`: select matching elements
- `reduce()`: combine into single value
- `flat()`: flatten nested arrays
- `flatMap()`: map and flatten

**Search Methods:**
- `find()`: first element matching condition
- `findIndex()`: index of first match
- `includes()`: check if element exists
- `indexOf()`: index of element

**Boolean Methods:**
- `some()`: check if ANY element matches
- `every()`: check if ALL elements match

**Manipulation Methods:**
- `sort()`: sort array (modifies original)
- `reverse()`: reverse array (modifies original)
- `splice()`: add/remove elements (modifies original)
- `slice()`: get portion (doesn't modify)

**Joining Methods:**
- `join()`: convert to string
- `concat()`: merge arrays

---

### 11. Object Methods
**File:** [11_object_methods.js](11_object_methods.js)

**Key Methods:**
- `Object.keys()`: get all keys
- `Object.values()`: get all values
- `Object.entries()`: get key-value pairs
- `Object.assign()`: merge objects
- `Object.create()`: create object with prototype
- `Object.freeze()`: prevent modifications
- `Object.seal()`: prevent add/delete properties

**Property Descriptors:**
- `Object.defineProperty()`: define property with options
- `Object.getOwnPropertyDescriptor()`: get property info
- Options: `value`, `writable`, `enumerable`, `configurable`

**Checking Properties:**
- `hasOwnProperty()`: check own properties
- `in` operator: check including inherited
- `Object.getOwnPropertyNames()`: get all properties

---

### 12. Destructuring
**File:** [12_destructuring.js](12_destructuring.js)

**Array Destructuring:**
```javascript
const [first, second, third] = array;
const [head, ...tail] = array;
const [a = 10, b = 20] = array;  // default values
```

**Object Destructuring:**
```javascript
const { name, age } = obj;
const { name: firstName } = obj;  // rename
const { email = "default@email.com" } = obj;
```

**Use Cases:**
- Function parameters
- Swapping variables
- Extracting specific values
- Providing defaults

---

### 13. Map, Set, WeakMap, WeakSet
**File:** [13_map_set_weakmap_weakset.js](13_map_set_weakmap_weakset.js)

**Map:**
- Key-value pairs (any type as key)
- Methods: `set()`, `get()`, `has()`, `delete()`, `clear()`
- Better for frequent additions/deletions than objects

**Set:**
- Unique values only
- Methods: `add()`, `has()`, `delete()`, `clear()`
- Useful for removing duplicates from arrays

**WeakMap & WeakSet:**
- Keys/values are weakly referenced
- Automatically garbage collected
- Not enumerable
- Keys must be objects

**Performance:**
- Map/Set better than Object for lookups
- WeakMap/WeakSet for objects where cleanup is automatic

---

### 14. Spread & Rest Operators
**File:** [14_spread_rest_operators.js](14_spread_rest_operators.js)

**Spread Operator (...):**
- Expands array/object into individual elements
- Used in arrays, objects, and function calls
- Syntax: `[...array]`, `{...object}`, `func(...args)`

**Rest Parameters (...):**
- Collects arguments into array
- Used in function parameters
- Last parameter only

**Use Cases:**
- Copy arrays/objects
- Merge arrays/objects
- Pass array as arguments
- Function parameters
- Destructuring with rest

**Examples:**
```javascript
const merged = [...arr1, ...arr2];
const copy = {...obj};
const [first, ...rest] = array;
function fn(...args) { }
```

---

### 15. String Methods
**File:** [15_string_methods.js](15_string_methods.js)

**Search Methods:**
- `indexOf()`, `lastIndexOf()`: find position
- `includes()`: check if contains
- `startsWith()`, `endsWith()`: check position
- `search()`: find pattern match
- `match()`: find all matches

**Extract Methods:**
- `charAt()`, `charCodeAt()`: get character
- `slice()`, `substring()`, `substr()`: extract portion
- `split()`: convert to array

**Transform Methods:**
- `toUpperCase()`, `toLowerCase()`: change case
- `trim()`: remove whitespace
- `replace()`, `replaceAll()`: replace text
- `repeat()`: repeat string
- `concat()`: combine strings
- `padStart()`, `padEnd()`: add padding

**Template Literals:**
- Use backticks instead of quotes
- Interpolate with `${expression}`
- Support multiline strings

---

### 16. Regular Expressions
**File:** [16_regular_expressions.js](16_regular_expressions.js)

**Creating Regex:**
```javascript
const regex1 = /pattern/flags;           // literal
const regex2 = new RegExp('pattern', 'flags');  // constructor
```

**Regex Methods:**
- `test()`: boolean check
- `exec()`: find match with groups
- `match()`: find all matches (with `g` flag)
- `replace()`: replace matches
- `split()`: split by pattern

**String Methods for Regex:**
- `search()`: find index
- `match()`: find matches
- `replace()`: replace matches
- `split()`: split by pattern

**Common Patterns:**
- Email: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
- Phone: `/^\d{3}-\d{3}-\d{4}$/`
- URL: `/^https?:\/\/[\w.-]+\.[\w.-]+/`
- Numbers: `/^\d+$/`
- Alphanumeric: `/^[a-zA-Z0-9]+$/`

**Flags:**
- `i`: case insensitive
- `g`: global (find all)
- `m`: multiline
- `s`: dot matches newlines
- `u`: unicode
- `y`: sticky

**Special Characters:**
- `\d`, `\D`: digit, non-digit
- `\w`, `\W`: word, non-word
- `\s`, `\S`: whitespace, non-whitespace
- `.`: any character
- `^`, `$`: start, end
- `*`, `+`, `?`: quantifiers
- `[]`: character class
- `()`: group
- `|`: or

---

## Quick Reference Table

| Concept | File | Key Methods/Features |
|---------|------|---------------------|
| Hoisting | 01, 02, 03 | `var` hoisting, TDZ, function hoisting |
| Closures | 04 | Inner functions, private variables, factories |
| This | 05 | `call()`, `apply()`, `bind()`, arrow functions |
| Async | 06, 07 | Callbacks, Promises, async/await, event loop |
| Inheritance | 08 | Prototypes, constructors, classes, extends |
| Modules | 09 | `require()`, `module.exports`, npm, package.json |
| Arrays | 10 | `map()`, `filter()`, `reduce()`, `find()`, etc. |
| Objects | 11 | `keys()`, `values()`, `entries()`, `assign()` |
| Destructuring | 12 | Arrays, objects, parameters, defaults |
| Collections | 13 | Map, Set, WeakMap, WeakSet |
| Operators | 14 | Spread, rest, copying, merging |
| Strings | 15 | Search, extract, transform, templates |
| Regex | 16 | Pattern matching, validation, replacement |

---

## How to Use This Repository

1. **Read the code examples** in each file
2. **Run the files** with Node.js: `node filename.js`
3. **Understand the output** and comments
4. **Modify examples** to test your understanding
5. **Use as interview prep** - cover each concept thoroughly

---

## Interview Tips

✅ **Do's:**
- Understand concepts deeply, not just syntax
- Practice writing code by hand
- Explain your thinking process
- Ask clarifying questions
- Provide real-world examples

❌ **Don'ts:**
- Memorize without understanding
- Ignore edge cases
- Assume the interviewer knows what you mean
- Rush through explanations
- Copy code without understanding

---

## Additional Resources

- MDN Web Docs: JavaScript reference
- JavaScript.info: In-depth guides
- You Don't Know JS (book series)
- Eloquent JavaScript (book)
- Front-end Masters courses

---

## Contributing

Feel free to fork and add more examples or improvements!

---

**Happy Learning! 🚀**
