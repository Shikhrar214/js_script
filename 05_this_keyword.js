// THIS KEYWORD - Reference to the object that is executing the code

console.log("===== THIS in Global Context =====");
console.log("Global this:", this);  // In browser: window, In Node: global


console.log("\n===== THIS in Object Method =====");
const person = {
    name: "John",
    age: 30,
    greet: function() {
        console.log("Hello, I'm " + this.name);
    }
};

person.greet();  // Hello, I'm John


console.log("\n===== THIS in Function (Strict vs Non-strict) =====");
function sayHello() {
    console.log(this);
}

sayHello();  // In non-strict: window/global, In strict: undefined


console.log("\n===== THIS with bind() =====");
const user = {
    firstName: "Alice",
    lastName: "Smith",
    fullName: function() {
        console.log(this.firstName + " " + this.lastName);
    }
};

const anotherPerson = {
    firstName: "Bob",
    lastName: "Jones"
};

// bind() creates a new function with 'this' bound to anotherPerson
const boundFunction = user.fullName.bind(anotherPerson);
boundFunction();  // Bob Jones


console.log("\n===== THIS with call() =====");
function introduce(city, country) {
    console.log(this.name + " lives in " + city + ", " + country);
}

const student = {
    name: "Emma"
};

introduce.call(student, "New York", "USA");  // Emma lives in New York, USA


console.log("\n===== THIS with apply() =====");
function introduce2(city, country) {
    console.log(this.name + " lives in " + city + ", " + country);
}

const student2 = {
    name: "Charlie"
};

introduce2.apply(student2, ["London", "UK"]);  // Charlie lives in London, UK


console.log("\n===== THIS in Arrow Function =====");
const company = {
    name: "TechCorp",
    employees: ["John", "Jane"],
    printEmployees: function() {
        this.employees.forEach((emp) => {
            console.log(this.name + ": " + emp);
        });
    }
};

company.printEmployees();  // Arrow function inherits 'this' from parent scope


console.log("\n===== THIS in Constructor Function =====");
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
    this.display = function() {
        console.log(this.brand + " " + this.model);
    };
}

const myCar = new Car("Toyota", "Camry");
myCar.display();  // Toyota Camry
