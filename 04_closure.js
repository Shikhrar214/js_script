// CLOSURE - Function that has access to its outer function's scope

// Question: What is a Closure?
// Answer: A closure is a function that has access to variables from another function's scope, 
// even after that function has finished executing.

console.log("===== CLOSURE EXAMPLE 1: Basic Closure =====");
function outer() {
    let count = 0;  // Variable in outer scope
    
    function inner() {
        count++;
        console.log("Count:", count);
    }
    
    return inner;
}

const counter = outer();
counter();  // Count: 1
counter();  // Count: 2
counter();  // Count: 3


console.log("\n===== CLOSURE EXAMPLE 2: Creating Private Variables =====");
function createBankAccount(initialBalance) {
    let balance = initialBalance;  // Private variable
    
    return {
        deposit: function(amount) {
            balance += amount;
            return balance;
        },
        withdraw: function(amount) {
            balance -= amount;
            return balance;
        },
        getBalance: function() {
            return balance;
        }
    };
}

const account = createBankAccount(1000);
console.log("Initial Balance:", account.getBalance());  // 1000
console.log("After deposit 500:", account.deposit(500));  // 1500
console.log("After withdraw 200:", account.withdraw(200));  // 1300


console.log("\n===== CLOSURE EXAMPLE 3: Loop Closure Problem =====");
// Problem: var in loops
console.log("Problem with var:");
for (var i = 0; i < 3; i++) {
    setTimeout(function() {
        console.log("var i:", i);  // Prints 3, 3, 3
    }, 100);
}

// Solution 1: Using let (block scope)
console.log("Solution with let:");
for (let j = 0; j < 3; j++) {
    setTimeout(function() {
        console.log("let j:", j);  // Prints 0, 1, 2
    }, 200);
}

// Solution 2: Using IIFE (Immediately Invoked Function Expression)
console.log("Solution with IIFE:");
for (var k = 0; k < 3; k++) {
    (function(index) {
        setTimeout(function() {
            console.log("IIFE k:", index);  // Prints 0, 1, 2
        }, 300);
    })(k);
}
