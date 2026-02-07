// OBJECT METHODS - Important methods for objects

console.log("===== OBJECT.KEYS - Get all keys =====");

const person = {
    name: "John",
    age: 30,
    city: "New York"
};

const keys = Object.keys(person);
console.log("Keys:", keys);  // ["name", "age", "city"]


console.log("\n===== OBJECT.VALUES - Get all values =====");

const values = Object.values(person);
console.log("Values:", values);  // ["John", 30, "New York"]


console.log("\n===== OBJECT.ENTRIES - Get key-value pairs =====");

const entries = Object.entries(person);
console.log("Entries:", entries);
// [["name", "John"], ["age", 30], ["city", "New York"]]


console.log("\n===== OBJECT.ASSIGN - Merge objects =====");

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = Object.assign({}, obj1, obj2);
console.log("Merged:", merged);  // { a: 1, b: 3, c: 4 }


console.log("\n===== SPREAD OPERATOR (...) - Clone and merge =====");

const original = { x: 1, y: 2 };
const copy = { ...original };
console.log("Copy:", copy);  // { x: 1, y: 2 }

const merged2 = { ...obj1, ...obj2 };
console.log("Merged with spread:", merged2);  // { a: 1, b: 3, c: 4 }


console.log("\n===== OBJECT.FREEZE - Make immutable =====");

const config = { host: "localhost", port: 3000 };
Object.freeze(config);

config.port = 5000;  // This will fail silently in non-strict mode
console.log("Config:", config);  // Still { host: "localhost", port: 3000 }


console.log("\n===== OBJECT.SEAL - Prevent adding/deleting properties =====");

const user = { id: 1, name: "Alice" };
Object.seal(user);

user.name = "Bob";     // OK - can modify existing
user.age = 25;         // Fails silently - can't add new property

console.log("Sealed user:", user);  // { id: 1, name: "Bob" }


console.log("\n===== OBJECT.CREATE - Create object with specific prototype =====");

const parent = {
    greet: function() {
        console.log("Hello, " + this.name);
    }
};

const child = Object.create(parent);
child.name = "Child";
child.greet();  // Hello, Child


console.log("\n===== OBJECT.DEFINEPROPERTY - Define property with descriptor =====");

const obj = {};

Object.defineProperty(obj, 'name', {
    value: 'John',
    writable: false,    // Can't change
    enumerable: true,   // Shows in Object.keys()
    configurable: false // Can't delete or reconfigure
});

console.log("Name:", obj.name);  // John
// obj.name = 'Jane';  // Fails silently


console.log("\n===== OBJECT.HASOWNPROPERTY - Check own properties =====");

const student = {
    id: 1,
    name: "Emma"
};

console.log("Has name?", student.hasOwnProperty('name'));  // true
console.log("Has toString?", student.hasOwnProperty('toString'));  // false (inherited)


console.log("\n===== IN OPERATOR - Check property existence (including inherited) =====");

console.log("'name' in student:", 'name' in student);  // true
console.log("'toString' in student:", 'toString' in student);  // true (inherited)


console.log("\n===== DELETE OPERATOR - Delete property =====");

const obj3 = { a: 1, b: 2, c: 3 };
delete obj3.b;
console.log("After delete:", obj3);  // { a: 1, c: 3 }


console.log("\n===== OBJECT.FROMENTRIES - Create object from entries =====");

const entries2 = [["name", "John"], ["age", 30], ["city", "NYC"]];
const newObj = Object.fromEntries(entries2);
console.log("From entries:", newObj);  // { name: "John", age: 30, city: "NYC" }
