// Abstract concept - we don't know HOW it works internally
abstract class CoffeeMachine {
  // Abstract methods (implementation hidden)
  abstract grindBeans(): void;
  abstract heatWater(): void;
  abstract brewCoffee(): void;

  // Public interface - users only see this
  makeCoffee(): string {
    this.grindBeans();
    this.heatWater();
    this.brewCoffee();
    return "Your coffee is ready! ☕";
  }
}

// Concrete implementation
class EspressoMachine extends CoffeeMachine {
  grindBeans(): void {
    console.log("Grinding beans finely for espresso...");
  }

  heatWater(): void {
    console.log("Heating water to 93°C for espresso...");
  }

  brewCoffee(): void {
    console.log("Brewing under high pressure for 25 seconds...");
  }
}

class FrenchPress extends CoffeeMachine {
  grindBeans(): void {
    console.log("Grinding beans coarsely for French press...");
  }

  heatWater(): void {
    console.log("Heating water to 96°C for French press...");
  }

  brewCoffee(): void {
    console.log("Steeping for 4 minutes then pressing...");
  }
}

// Usage - Users don't know the internal details
const espresso = new EspressoMachine();
const frenchPress = new FrenchPress();

console.log(espresso.makeCoffee());
console.log("\n---\n");
console.log(frenchPress.makeCoffee());

// Another example: Database connection
abstract class DatabaseConnection {
  abstract connect(): void;
  abstract query(sql: string): unknown;
  abstract disconnect(): void;

  // User only cares about this
  executeQuery(sql: string): unknown {
    this.connect();
    const result = this.query(sql);
    this.disconnect();
    return result;
  }
}

// User doesn't need to know if it's MySQL, MongoDB, or PostgreSQL
