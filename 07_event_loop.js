// EVENT LOOP - How JavaScript handles asynchronous operations

console.log("===== EVENT LOOP EXECUTION ORDER =====");

console.log("1. Start");

setTimeout(() => {
    console.log("3. setTimeout (Macrotask)");
}, 0);

Promise.resolve()
    .then(() => {
        console.log("2. Promise (Microtask)");
    });

console.log("4. End");

// Output Order:
// 1. Start
// 4. End
// 2. Promise (Microtask)
// 3. setTimeout (Macrotask)

// Explanation:
// - Synchronous code runs first
// - Microtasks (Promise, process.nextTick) run before Macrotasks
// - Macrotasks (setTimeout, setInterval) run last


console.log("\n===== CALL STACK vs CALLBACK QUEUE =====");

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");

// Output:
// A
// D
// C
// B


console.log("\n===== MICROTASK vs MACROTASK =====");

console.log("Start");

// Macrotask
setTimeout(() => {
    console.log("setTimeout 1");
    Promise.resolve().then(() => {
        console.log("Promise inside setTimeout");
    });
}, 0);

// Microtasks
Promise.resolve()
    .then(() => {
        console.log("Promise 1");
        setTimeout(() => {
            console.log("setTimeout inside Promise");
        }, 0);
    })
    .then(() => {
        console.log("Promise 2");
    });

console.log("End");

// Output Order:
// Start
// End
// Promise 1
// Promise 2
// setTimeout 1
// Promise inside setTimeout
// setTimeout inside Promise
