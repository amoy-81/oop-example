class Shape {
  calculateArea(): number {
    throw new Error("Area calculation not defined for generic shape");
  }
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  // Override parent method
  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  // Override parent method with different implementation
  calculateArea(): number {
    return this.width * this.height;
  }
}

class Triangle extends Shape {
  base: number;
  height: number;

  constructor(base: number, height: number) {
    super();
    this.base = base;
    this.height = height;
  }

  // Another different implementation
  calculateArea(): number {
    return 0.5 * this.base * this.height;
  }
}

// Polymorphism in action
const shapes: Shape[] = [
  new Circle(5),
  new Rectangle(4, 6),
  new Triangle(3, 8),
];

// Same method name, different behaviors
shapes.forEach((shape) => {
  const area = shape.calculateArea();

  if (typeof area === "number") {
    console.log(`Area: ${area.toFixed(2)}`);
  } else {
    console.log(area);
  }

  // Output:
  // Area: 78.54  (Circle)
  // Area: 24.00  (Rectangle)
  // Area: 12.00  (Triangle)
});
