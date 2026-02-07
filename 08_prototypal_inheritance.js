// PROTOTYPAL INHERITANCE - Objects inherit from other objects

console.log("===== PROTOTYPE CHAIN =====");

function Animal(name) {
    this.name = name;
}

Animal.prototype.speak = function() {
    console.log(this.name + " makes a sound");
};

function Dog(name, breed) {
    Animal.call(this, name);  // Call parent constructor
    this.breed = breed;
}

// Set up inheritance
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

Dog.prototype.bark = function() {
    console.log(this.name + " barks");
};

const dog = new Dog("Buddy", "Golden Retriever");
dog.speak();  // Buddy makes a sound
dog.bark();   // Buddy barks


console.log("\n===== OBJECT.CREATE - Another way to create inheritance =====");

const parent = {
    greet: function() {
        console.log("Hello from " + this.name);
    }
};

const child = Object.create(parent);
child.name = "Child";
child.greet();  // Hello from Child


console.log("\n===== CHECKING PROTOTYPE CHAIN =====");

console.log("dog instanceof Dog:", dog instanceof Dog);  // true
console.log("dog instanceof Animal:", dog instanceof Animal);  // true

console.log("Dog.prototype.isPrototypeOf(dog):", Dog.prototype.isPrototypeOf(dog));  // true
console.log("Animal.prototype.isPrototypeOf(dog):", Animal.prototype.isPrototypeOf(dog));  // true

console.log("dog.hasOwnProperty('name'):", dog.hasOwnProperty('name'));  // true
console.log("dog.hasOwnProperty('speak'):", dog.hasOwnProperty('speak'));  // false (inherited)


console.log("\n===== CLASS SYNTAX (ES6) =====");

class Shape {
    constructor(name) {
        this.name = name;
    }
    
    describe() {
        console.log("This is a " + this.name);
    }
}

class Circle extends Shape {
    constructor(name, radius) {
        super(name);
        this.radius = radius;
    }
    
    area() {
        console.log("Area: " + (Math.PI * this.radius * this.radius));
    }
}

const circle = new Circle("Circle", 5);
circle.describe();  // This is a Circle
circle.area();      // Area: 78.53981633974483
