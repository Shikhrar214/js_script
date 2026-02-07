// DESTRUCTURING - Extract values from objects and arrays

console.log("===== ARRAY DESTRUCTURING =====");

const colors = ["red", "green", "blue"];
const [first, second, third] = colors;

console.log("First:", first);    // red
console.log("Second:", second);  // green
console.log("Third:", third);    // blue


console.log("\n===== SKIP ELEMENTS =====");

const [color1, , color3] = ["red", "green", "blue"];
console.log("Color 1:", color1);  // red
console.log("Color 3:", color3);  // blue


console.log("\n===== REST OPERATOR WITH ARRAY =====");

const [head, ...tail] = [1, 2, 3, 4, 5];
console.log("Head:", head);   // 1
console.log("Tail:", tail);   // [2, 3, 4, 5]


console.log("\n===== DEFAULT VALUES IN ARRAY =====");

const [a = 10, b = 20] = [5];
console.log("a:", a);  // 5
console.log("b:", b);  // 20 (default)


console.log("\n===== OBJECT DESTRUCTURING =====");

const user = {
    firstName: "John",
    lastName: "Doe",
    age: 30
};

const { firstName, lastName, age } = user;
console.log("Name:", firstName + " " + lastName);  // John Doe
console.log("Age:", age);  // 30


console.log("\n===== RENAME PROPERTIES =====");

const { firstName: fname, lastName: lname } = user;
console.log("First name:", fname);  // John


console.log("\n===== DEFAULT VALUES IN OBJECT =====");

const { firstName: f, lastName: l, email = "no-email@example.com" } = user;
console.log("Email:", email);  // no-email@example.com


console.log("\n===== REST OPERATOR WITH OBJECT =====");

const { firstName: fn, ...rest } = user;
console.log("First name:", fn);
console.log("Rest:", rest);  // { lastName: "Doe", age: 30 }


console.log("\n===== NESTED DESTRUCTURING =====");

const profile = {
    id: 1,
    personal: {
        name: "Alice",
        emailAddress: "alice@example.com"
    },
    address: {
        city: "NYC",
        zip: "10001"
    }
};

const { personal: { name: pName, emailAddress }, address: { city } } = profile;
console.log("Name:", pName);    // Alice
console.log("Email:", emailAddress);  // alice@example.com
console.log("City:", city);    // NYC


console.log("\n===== DESTRUCTURING IN FUNCTION PARAMETERS =====");

function displayUser({ firstName, lastName, age }) {
    console.log(firstName + " " + lastName + " is " + age + " years old");
}

displayUser(user);  // John Doe is 30 years old


console.log("\n===== DESTRUCTURING WITH ARRAY OF OBJECTS =====");

const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Jane" },
    { id: 3, name: "Bob" }
];

const [{ id, name }, , { id: id3, name: name3 }] = users;
console.log("First user:", id, name);      // 1, John
console.log("Third user:", id3, name3);    // 3, Bob


console.log("\n===== SWAPPING VARIABLES =====");

let x = 5;
let y = 10;

[x, y] = [y, x];

console.log("x:", x);  // 10
console.log("y:", y);  // 5
