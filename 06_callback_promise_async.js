// ASYNCHRONOUS JAVASCRIPT - Callbacks, Promises, Async/Await

console.log("===== CALLBACK HELL (Pyramid of Doom) =====");
function fetchData(id, callback) {
    setTimeout(() => {
        callback("User: " + id);
    }, 1000);
}

// Nested callbacks - hard to read
fetchData(1, function(user) {
    console.log(user);
    fetchData(2, function(user2) {
        console.log(user2);
        fetchData(3, function(user3) {
            console.log(user3);
        });
    });
});


console.log("\n===== PROMISE - Better than Callbacks =====");
function fetchUserPromise(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0) {
                resolve("User: " + id);
            } else {
                reject("Invalid ID");
            }
        }, 500);
    });
}

// Promise chaining
fetchUserPromise(1)
    .then(result => {
        console.log(result);
        return fetchUserPromise(2);
    })
    .then(result => {
        console.log(result);
        return fetchUserPromise(3);
    })
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log("Error:", error);
    });


console.log("\n===== ASYNC/AWAIT - Cleanest Syntax =====");
async function fetchMultipleUsers() {
    try {
        const user1 = await fetchUserPromise(1);
        console.log(user1);
        
        const user2 = await fetchUserPromise(2);
        console.log(user2);
        
        const user3 = await fetchUserPromise(3);
        console.log(user3);
    } catch (error) {
        console.log("Error:", error);
    }
}

fetchMultipleUsers();


console.log("\n===== PROMISE.ALL - Wait for all promises =====");
const promise1 = Promise.resolve(3);
const promise2 = new Promise(resolve => setTimeout(() => resolve('foo'), 500));
const promise3 = fetchUserPromise(1);

Promise.all([promise1, promise2, promise3])
    .then(values => {
        console.log("Promise.all results:", values);
    });


console.log("\n===== PROMISE.RACE - Returns first completed promise =====");
const racePromise1 = new Promise(resolve => setTimeout(() => resolve('First'), 100));
const racePromise2 = new Promise(resolve => setTimeout(() => resolve('Second'), 200));

Promise.race([racePromise1, racePromise2])
    .then(value => {
        console.log("Promise.race winner:", value);
    });
