// Parent class
class Animal {
  // Class properties with explicit types
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  eat(): string {
    return `${this.name} is eating...`;
  }

  sleep(): string {
    return `${this.name} is sleeping...`;
  }
}

// Child class inheriting from Animal
class Dog extends Animal {
  // Additional property specific to Dog
  breed: string;

  constructor(name: string, age: number, breed: string) {
    super(name, age); // Call parent constructor
    this.breed = breed;
  }

  // Additional method specific to Dog
  bark(): string {
    return `${this.name} says: Woof Woof!`;
  }

  // Override parent method
  eat(): string {
    return `${this.name} the ${this.breed} is eating dog food...`;
  }
}

class Cat extends Animal {
  // Additional property specific to Cat
  color: string;

  constructor(name: string, age: number, color: string) {
    super(name, age);
    this.color = color;
  }

  meow(): string {
    return `${this.name} says: Meow!`;
  }
}

// Usage
const myDog = new Dog("Buddy", 3, "Golden Retriever");
const myCat = new Cat("Whiskers", 2, "Gray");

console.log(myDog.eat()); // "Buddy the Golden Retriever is eating dog food..."
console.log(myDog.bark()); // "Buddy says: Woof Woof!"
console.log(myCat.sleep()); // "Whiskers is sleeping..."
console.log(myCat.meow()); // "Whiskers says: Meow!"
